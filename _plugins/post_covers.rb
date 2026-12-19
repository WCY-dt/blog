require 'date'
require 'digest'
require 'open3'
require 'yaml'

# Artwork is maintained separately from posts. Resolve it once before Liquid
# rendering so every view uses the same image, including shared series artwork.
module PostCovers
  ROOT = 'assets/post/covers'.freeze

  class Resolver
    def initialize(source, posts, warn: nil, color_cache: {})
      @source = source
      @posts = posts
      @warn = warn || ->(_message) {}
      @color_cache = color_cache
    end

    def apply
      files = cover_files
      entries = @posts.map { |post| [post.basename_without_ext, post.data['series']] }
      entries.concat(unpublished_cover_entries(files, entries.map(&:first)))
      series_covers = resolve_series(files, entries)
      colors = {}

      @posts.each do |post|
        # Clear generated values on rebuild when an artwork file is removed.
        post.data.delete('cover_image')
        post.data.delete('cover_color')
        cover = series_covers[series_key(post.data['series'])] || files[post.basename_without_ext] || files['default']
        next unless cover

        post.data['cover_image'] = cover
        colors[cover] = cover_color(cover) unless colors.key?(cover)
        post.data['cover_color'] = colors[cover] if colors[cover]
      end
    end

    private

    # The outer edge represents the paper behind the illustration much better
    # than an average of the foreground and background. Keep samples in memory.
    def cover_color(cover)
      path = File.join(@source, cover.delete_prefix('/'))
      key = Digest::SHA256.file(path).hexdigest
      return @color_cache[key] if @color_cache.key?(key)
      return if @decoder_missing

      ppm, _, status = Open3.capture3('dwebp', path, '-quiet', '-resize', '16', '16', '-ppm', '-o', '-', binmode: true)
      pixels = ppm.delete_prefix("P6\n16 16\n255\n")
      unless status.success? && pixels.bytesize == 16 * 16 * 3
        @warn.call("Cannot sample #{cover}, using the theme placeholder")
        return
      end

      rows = pixels.bytes.each_slice(3).each_slice(16).to_a
      edge = rows.first + rows.last + rows[1...-1].flat_map { |row| [row.first, row.last] }
      median = edge.transpose.map { |channel| channel.sort[channel.size / 2] }
      @color_cache[key] = format('#%02x%02x%02x', *median)
    rescue Errno::ENOENT
      @decoder_missing = true
      @warn.call('dwebp unavailable, using theme placeholders for uncached covers')
      nil
    end

    def cover_files
      directory = File.join(@source, ROOT)
      return {} unless Dir.exist?(directory)

      Dir.children(directory).sort.each_with_object({}) do |name, files|
        next unless name.end_with?('.webp') && File.file?(File.join(directory, name))

        files[File.basename(name, '.webp')] = "/#{ROOT}/#{name}"
      end
    end

    def series_key(series)
      series.is_a?(String) && !series.strip.empty? ? series : nil
    end

    def resolve_series(files, entries)
      candidates = Hash.new { |hash, key| hash[key] = [] }
      entries.each do |basename, series|
        key = series_key(series)
        candidates[key] << files[basename] if key && files[basename]
      end
      candidates.transform_values do |paths|
        paths = paths.uniq.sort
        if paths.length > 1 && paths.map { |path| Digest::SHA256.file(File.join(@source, path.delete_prefix('/'))).hexdigest }.uniq.length > 1
          @warn.call("Multiple different covers in one series; using #{paths.first}. Candidates: #{paths.join(', ')}")
        end
        paths.first
      end
    end

    # A future or draft post may carry the series' only cover. Read only its
    # front matter; never create a Jekyll document or add it to a public listing.
    def unpublished_cover_entries(files, known_basenames)
      missing = files.keys - known_basenames
      return [] if missing.empty?

      %w[_posts _drafts].flat_map do |folder|
        Dir.glob(File.join(@source, folder, '**', '*')).sort.filter_map do |path|
          next unless File.file?(path)
          basename = File.basename(path, '.*')
          next unless missing.include?(basename)

          [basename, read_series(path)]
        end
      end
    end

    def read_series(path)
      front_matter = []
      closed = false
      File.open(path, 'r:bom|utf-8') do |file|
        return nil unless file.gets&.strip == '---'
        file.each_line do |line|
          if line.strip == '---'
            closed = true
            break
          end
          front_matter << line
        end
      end
      return nil unless closed

      data = YAML.safe_load(front_matter.join, permitted_classes: [Date, Time], aliases: true)
      data.is_a?(Hash) ? data['series'] : nil
    rescue Psych::Exception, ArgumentError => error
      @warn.call("Cannot read cover series from #{path}: #{error.message}")
      nil
    end
  end

  if defined?(Jekyll::Generator)
    class Generator < Jekyll::Generator
      safe true
      priority :high

      def generate(site)
        Resolver.new(site.source, site.posts.docs,
                     color_cache: Jekyll::Cache.new('PostCovers::Colors'),
                     warn: ->(message) { Jekyll.logger.warn('Post covers:', message) }).apply
      end
    end
  end
end
