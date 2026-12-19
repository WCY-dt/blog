import { icon, row, apart, stack, sub, title, list, art, key, field, screening } from './elements.js'

const flower = `<svg viewBox="0 0 100 120" width="90" aria-hidden="true">
  <path d="M48 112Q56 56 40 33" fill="none" stroke="#2e5a45" stroke-width="3"/>
  <path d="M50 86Q48 62 12 60Q19 88 50 86M52 74Q50 42 89 37Q80 66 52 74" fill="#417857"/>
  <g fill="#e78a7b">${list([0,60,120,180,240,300], a => `<ellipse cx="40" cy="17" rx="10" ry="17" transform="rotate(${a} 40 33)"/>`)}</g>
  <circle cx="40" cy="33" r="10" fill="#883c2e"/><circle cx="40" cy="33" r="5" fill="#f2c064"/>
</svg>`

export const color = {
  scale: good => {
    const colors = good ? ['hsl(217 95% 95%)','hsl(217 88% 84%)','hsl(217 85% 66%)','hsl(217 76% 46%)','hsl(217 72% 35%)','hsl(217 62% 23%)']
      : ['#d5f5ff','#b9bbee','#6081f4','#316db2','#6548c5','#153c52']
    return stack(row(list(colors, hue => `<div class="grow" style="background:${hue}"></div>`), 'swatches') +
      row(list(['默认', '悬停', '按下'], (name, i) => stack(
        `<span class="key" style="background:${colors[3+i]}">保存</span>` + sub(name), 'center grow tight'))))
  },

  theme: () => row(flower + stack(title('四季花房') + sub('每周五，送一束时令鲜花') + row(key('预订本周花束', 'solid'))), 'loose'),

  accent: good => stack(apart(title('本月预算'), sub('支出 / 预算')) +
    list([['我的伙食', 240, 400], ['猫的伙食', 650, 900], ['猫不玩的玩具', 380, 300]], ([name, value, budget], i) =>
      stack(apart(name + (good && i === 2 ? '<b class="red">　超出 ¥80</b>' : ''), `¥${value} / ${budget}`) +
        `<div class="track"><div style="width:${Math.min(100, 100*value/budget)}%"></div></div>`, 'tight category'))),

  gradient: () => row('<div class="album"></div>' + stack(title('企鹅电台') + sub('海军') +
    row(key(icon('play') + '播放全部', 'solid'))), 'loose')
}

const excerpt = '狗在同一棵树下闻了二十分钟。我正想催它走，手腕忽然震了一下。运动手表问我，要不要记录这次午睡。'
const filenames = ['给客户_v7.pdf', '内部吐槽_v7.pdf']
const orders = [['绣球花', '蓝紫色 · 5 枝装', '128.00'], ['洋桔梗', '奶油白色 · 10 枝装', '86.50'], ['满天星', '自然色 · 1 束装', '9.00']]

export const text = {
  fonts: () => stack(title('如何长话短说') + sub('周详　著 · 上册目录') +
    list(['序', '写在前面', '开始之前'], (name, i) => row(name + '<span class="grow"></span>' +
      `<span class="page">${[1, 86, 243][i]}</span>`))),

  titles: good => stack((good ? '' : row(icon('file') + '精选文章', 'label')) +
    title('城市徒步指南') + '<b>第一站　旧码头</b>' + '建议坐两站地铁过去，走路有点远。'),

  leading: () => stack('<div class="headline">午饭过后<br>我带狗下楼散步</div>' +
    `<div class="prose">${excerpt}</div>`),

  paragraph: () => stack(title('失物招领') +
    '昨晚闭馆时，工作人员在三楼捡到一本《如何提高记忆力》。请失主到前台领取。书里还夹着一张便签，提醒您走的时候别忘了拿书。'),

  small: () => stack(apart(title('周末早起训练营'), '<b>¥128 / 人</b>') +
    '6 月 20 日　05:30 – 07:00<div class="policy">开课前可退款。睡过头不退费。</div>'),

  filename: good => stack(list(filenames, suffix => {
    const prefix = '夏季新品发布会_现场签到区_主背景板设计方案_'
    return row(icon('file', 18) + `<span class="filename" title="${prefix + suffix}"><span>${prefix}${good ? '' : suffix}</span>${good ? suffix : ''}</span>`)
  })),

  table: good => `<table><thead><tr><th>商品</th><th>小计（元）</th></tr></thead><tbody>${
    list(orders, ([name, detail, cost]) => `<tr><td>${good ? '<b>' + name + '</b>' + sub(detail) : name + '　' + detail}</td><td>${cost}</td></tr>`)
  }</tbody></table>`
}

export const surfaces = {
  borders: () => stack(
    apart(title('自律轻食'), sub('外卖单 #026'), 'shop') +
    stack(list([['鸡胸肉沙拉', '1', '22'], ['鹅腿阿姨鹅腿', '2', '18']], ([name, qty, price]) =>
      row(`<span class="grow">${name}</span><span class="qty">× ${qty}</span><span class="money">¥${price}.00</span>`, 'dish')), 'items') +
    apart('实付', '<b>¥40.00</b>', 'total'), 'receipt'),

  radius: () => stack(title('极简生活周刊') + sub('订阅即送 38 份整理收纳指南') +
    field(icon('mail') + 'lin@example.com') + key('订阅', 'solid')),

  nested: () => {
    const songs = [
      ['2025-01-12-一觉醒来全球计算机水平上升1000倍', '在我电脑上能跑', '03:12'],
      ['2025-05-08-低效的正则表达式', '再改最后一行', '04:09'],
      ['2026-09-28-Pi会话状态', '回滚到昨天', '02:56']
    ]
    const tracks = list(songs, ([cover, song, duration]) =>
      row(art(cover, '') + `<span class="grow">${song}</span><span class="mono sub">${duration}</span>`, 'track'))
    return stack(sub('我的音乐 / 歌单') + stack(title('深夜调试') + stack(tracks, 'songs'), 'playlist'), 'library')
  },

  shadow: () => stack(apart(title('最近打开'), key('排序' + icon('down'))) +
    row(icon('file') + '辞职信') + row(icon('file') + '房贷账单') +
    stack(row(icon('check') + '修改时间') + '文件名称', 'menu'))
}

const envelope = `<svg viewBox="0 0 96 80" width="96" aria-hidden="true" stroke="currentColor" stroke-width="2" stroke-linejoin="round">
  <path d="M12 31 48 6l36 25v40H12Z" fill="var(--tint)"/>
  <path d="M23 40V15h50v25L48 58Z" fill="var(--sheet)"/>
  <path d="M32 25h32M32 32h23M32 39h15" stroke-linecap="round"/>
  <path d="M12 31 51 56l33-25v40H12Z" fill="var(--tint)"/>
  <path d="M12 71 48 47l36 24Z" fill="var(--sheet)"/>
  <circle cx="73" cy="16" r="11" fill="var(--fill)" stroke="var(--sheet)"/>
  <path d="m68 16 3 3 6-6" stroke="white" fill="none"/>
</svg>`

const stub = `<div class="stub"><div class="barcode"></div><span class="mono">NO. 0926</span></div>`
export const imagery = {
  iconSize: good => stack((good ? envelope : icon('mail', 96)) +
    title('邀请已发出') + sub('正在等待爱泼斯坦加入家庭群'), 'center tight'),

  edges: () => row(list(['浅色版', '深色版'], name =>
    stack(`<div class="proof"><img class="art" src="/assets/img/logo.svg" alt="博客标识"></div>` + sub(name), 'grow center')), 'loose'),

  decoration: good => row((good ? '' : icon('play', 32)) +
    stack(title(screening.film) + `6 月 12 日　${screening.time}<b>2 号厅　<span class="ticket-seat">${screening.seat(screening.initial)}</span></b>`, 'grow') +
    (good ? stub : ''), 'pass')
}
