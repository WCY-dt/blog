import { icon, row, apart, stack, sub, title, list, photo, key, field, fileMark, screening, book } from './elements.js'

export const color = {
  scale: good => {
    const colors = good ? ['hsl(217 95% 95%)','hsl(217 88% 84%)','hsl(217 85% 66%)','hsl(217 76% 46%)','hsl(217 72% 35%)','hsl(217 62% 23%)']
      : ['#d5f5ff','#b9bbee','#6081f4','#316db2','#6548c5','#153c52']
    return stack(row(list(colors, hue => `<div class="grow" style="background:${hue}"></div>`), 'swatches') +
      row(list(['默认', '悬停', '按下'], (name, i) => stack(
        `<span class="key" style="background:${colors[3+i]}">保存</span>` + sub(name), 'center grow tight'))))
  },

  theme: () => row(photo('bouquet', '粉色鲜花和深绿色叶片') +
    stack(title('四季花房') + sub('每周五，送一束时令鲜花') + row(key('预订本周花束', 'solid'))), 'florist'),

  accent: () => stack(apart(title('本月预算'), sub('支出 / 预算')) +
    list([['我的伙食', 240, 400], ['猫的伙食', 650, 900], ['猫不玩的玩具', 380, 300]], ([name, value, budget], i) =>
      stack(apart(name + (i === 2 ? '<b class="red">　超出 ¥80</b>' : ''), `¥${value} / ${budget}`) +
        `<div class="track"><div style="width:${Math.min(100, 100*value/budget)}%"></div></div>`, 'tight category'))),

  gradient: () => {
    const cover = `<div class="album">${photo('penguin', '雪地里迎面走来的企鹅')}<b aria-hidden="true">PENGUIN<br>RADIO</b></div>`
    return row(cover + stack(title('企鹅电台') + sub('海军') +
      row(key(icon('play', 15) + '播放全部', 'solid'))), 'record')
  }
}

const excerpt = '狗在同一棵树下闻了二十分钟。我正想催它走，手腕忽然震了一下。运动手表问我，要不要记录这次午睡。'
const filenames = ['给客户_v7.pdf', '内部吐槽_v7.pdf']
const orders = [
  ['hydrangea', '绣球花', '蓝紫色', '5 枝', '含花瓶', '128.00'],
  ['lisianthus', '洋桔梗', '奶油白', '10 枝', '含花瓶', '86.50'],
  ['gypsophila', '满天星', '自然色', '1 束', '不含花瓶', '9.00']
]

export const text = {
  fonts: () => stack(title(book.title) + apart('周详　著', '上册目录', 'sub credit') +
    list(book.chapters, ([name, page]) => row(name + '<span class="grow"></span>' +
      `<span class="page">${page}</span>`, 'chapter')), 'book-index'),

  titles: good => stack((good ? '' : row(icon('file', 14) + '精选文章', 'label')) +
    title('城市徒步指南') + photo('harbor', '旧码头边的石墙和小船') +
    '<b>第一站　旧码头</b><span>建议坐两站地铁过去，走路有点远。</span>', 'city-guide'),

  leading: () => stack(apart('遛狗日记', '6 月 8 日', 'byline') +
    '<div class="headline">午饭过后<br>我带狗下楼散步</div>' +
    `<div class="prose">${excerpt}</div>`, 'diary'),

  paragraph: () => stack(
    apart(row(icon('book', 19) + title('失物招领')), sub('市图书馆'), 'notice-head') +
    stack('<div>昨晚闭馆时，工作人员在三楼捡到一本《如何提高记忆力》。请失主到前台领取。</div>' +
      '<div>书里还夹着一张便签，提醒您<span>走的时候别忘了拿书。</span></div>', 'lost-book'), 'bulletin'),

  small: () => stack(row(photo('dawn', '晨雾中的山谷') +
    stack(title('周末早起训练营') + sub('6 月 20 日　05:30 – 07:00'), 'grow tight'), 'course') +
    apart('单人票', '<span><b>¥128</b> / 人</span>', 'price') +
    row(icon('shield') + '<span>开课前可退款。睡过头不退费。</span>', 'policy'), 'booking'),

  filename: good => stack(apart(title('选择附件'), sub('2 个文件')) +
    stack(list(filenames, suffix => {
      const prefix = '夏季新品发布会_现场签到区_主背景板设计方案_'
      return row(fileMark('PDF') + `<span class="filename" title="${prefix + suffix}"><span>${prefix}${good ? '' : suffix}</span>${good ? suffix : ''}</span>`)
    }), 'attachments'), 'picker'),

  table: good => `<table><thead><tr><th scope="col">商品</th><th scope="col">小计（元）</th></tr></thead><tbody>${
    list(orders, ([picture, name, color, count, vase, cost]) => {
      const detail = `${color} <span class="sep">·</span> ${count} <span class="sep">·</span> ${vase}`
      const product = good ? row(photo(picture) + stack(`<b>${name}</b>` + sub(detail), 'description'))
        : photo(picture) + name + '　' + detail
      return `<tr><td>${product}</td><td>${cost}</td></tr>`
    })
  }</tbody></table>`
}

export const surfaces = {
  borders: () => stack(
    apart(title('自律轻食'), sub('外卖单 #026'), 'shop') +
    stack(list([['鸡胸肉沙拉', '1', '22'], ['鹅腿阿姨鹅腿', '2', '18']], ([name, qty, price]) =>
      row(`<span class="grow">${name}</span><span class="qty">× ${qty}</span><span class="money">¥${price}.00</span>`, 'dish')), 'items') +
    apart('实付', '<b>¥40.00</b>', 'total'), 'receipt'),

  radius: () => stack(photo('studio', '阳光照进只摆了一把椅子的房间') +
    stack(title('极简生活周刊') + sub('订阅即送 38 份整理收纳指南') +
      row(field('lin@example.com') + key('订阅', 'solid')), 'signup'), 'weekly'),

  nested: () => {
    const songs = [
      ['screen', '在我电脑上能跑', '03:12'],
      ['street', '再改最后一行', '04:09'],
      ['vinyl', '回滚到昨天', '02:56']
    ]
    const tracks = list(songs, ([cover, song, duration], index) =>
      row(photo(cover) + `<span class="grow">${song}</span>` + (index === 1 ? icon('audio', 18) : '') +
        `<span class="duration sub">${duration}</span>`, 'track'))
    const heading = apart(title('深夜调试'), sub('3 首 · 10:17'))
    return stack(row('我的音乐' + icon('next', 12) + '歌单', 'sub trail') +
      stack(heading + stack(tracks, 'songs'), 'playlist'), 'library')
  }
}

// The small icon and the detailed version use the same visual footprint.
const envelope = `<svg width="112" height="96" viewBox="0 0 112 96" aria-hidden="true"
    stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
  <path d="M14 40 52 10q4-3 8 0l38 30v41a4 4 0 0 1-4 4H18a4 4 0 0 1-4-4Z" fill="var(--tint)"/>
  <rect x="25" y="19" width="62" height="53" rx="3" fill="var(--sheet)"/>
  <path d="M36 32h26m-26 8h39m-39 8h19" opacity=".65"/>
  <path d="M14 41 56 66l42-25v40q0 4-4 4H18q-4 0-4-4Z" fill="var(--tint)"/>
  <path d="M16 83 51 59q5-3 10 0l35 24q-1 2-4 2H20q-3 0-4-2Z" fill="var(--sheet)"/>
  <circle cx="84" cy="22" r="13" stroke="var(--sheet)" stroke-width="3" fill="var(--fill)"/>
  <path d="m78.5 22 4 4 7-8" stroke="white" stroke-width="2.5"/>
</svg>`

// Thin printed lines for the skyline on the perforated ticket.
const skyline = `<svg class="skyline" viewBox="0 0 118 96" fill="none" stroke="currentColor" stroke-width="1.15" aria-hidden="true">
  <circle cx="61" cy="42" r="27" fill="currentColor" stroke="none" opacity=".12"/>
  <path d="M1 89h116M8 89V73h9V55h6v34m4 0V65h8v24m6 0 8-18m11 18-8-18m-3-10V42m3 19V42m-1.5-9V8"/>
  <circle cx="50.5" cy="66" r="6"/><circle cx="50.5" cy="37" r="4.5"/>
  <path d="M47 65h7m-7-28h7M64 89V44l8-9 4 54m-12-40 8-8m8 48V18l11 5-2 66M80 25l10 4m5 60V55h11v34m-11-27h11m-11 6h11m3 21V73h6"/>
</svg>`

export const imagery = {
  iconSize: good => stack((good ? envelope : icon('mail', 96)) +
    title('邀请已发出') + sub('正在等待爱泼斯坦加入家庭群'), 'invite-sent center'),

  edges: () => row(list([['headset', '浅色版'], ['headphones', '深色版']], ([file, name]) =>
    stack(`<div class="proof">${photo(file, '头戴式耳机')}</div>` + sub(name), 'grow center')), 'proofs'),

  decoration: good => row(
    stack(title(screening.film) + `<span>6 月 12 日　${screening.time}</span>` +
      `<b>2 号厅　<span class="ticket-seat">${screening.seat(screening.initial)}</span></b>` +
      (good ? skyline : ''), 'grow admission') +
    '<div class="stub"><div class="barcode"></div><span class="mono">NO. 0926</span></div>', 'pass')
}
