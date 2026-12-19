import { icon, row, apart, stack, sub, title, list, photo, button, field, fileMark, screening, book } from './elements.js'

// Focus the next useful control only after a reader has initiated an action.
function show(root, html, focus) {
  root.innerHTML = html
  if (focus) root.querySelector(focus)?.focus({ preventScroll: true })
}

function actions(root, handle) {
  root.addEventListener('click', event => {
    const target = event.target.closest('button[data-action]')
    if (target) handle(target.dataset.action, target)
  })
}

function cinema(good, root) {
  const { film, time, seat, initial } = screening
  const name = good ? 'cinema-seat' : 'overview-seat'
  const sold = [2, 3, 10, 11, 14, 17, 20, 21, 27, 28]
  const seats = list(Array.from({length: 32}), (_, i) =>
    (i % 8 === 0 ? `<span aria-hidden="true">${i / 8 + 1}</span>` : '') +
    `<input type="radio" name="${name}" aria-label="${seat(i)}" title="${seat(i)}" value="${i}"
       ${sold.includes(i) ? 'disabled' : ''} ${i === initial ? 'checked' : ''}>`)
  function map() {
    show(root, stack(
      apart(title(film), `<span>2 号厅　${time}</span>`) +
      '<div class="screen">银幕</div>' +
      `<div class="seats" role="radiogroup" aria-label="选择座位">${seats}</div>` +
      row('<span>可选</span><span>已售</span><span>已选</span>', 'legend center') +
      apart(`<output>${seat(initial)}</output>`, '<b>¥38.00</b>', 'selection'), 'theater'),
      good ? null : 'input:checked')
  }
  function updateTicket(i) {
    const side = good ? '.after' : '.before'
    const ticket = document.querySelector(`.ui-pair[data-example="decoration"] ${side} .ticket-seat`)
    if (ticket) ticket.textContent = seat(i)
  }
  updateTicket(initial)
  root.addEventListener('change', event => {
    const i = Number(event.target.value)
    root.querySelector('output').textContent = seat(i)
    updateTicket(i)
  })
  if (good) return map()
  const minutes = [14, 32, 45, 24, 95, 74, 96]
  const chart = `<div class="activity" aria-label="本周每日观影时长">${list(minutes, (value, day) =>
    `<span title="周${'一二三四五六日'[day]} · ${value} 分钟" style="height:${value}%"></span>`)}</div>`
  const days = row(list([...'一二三四五六日'], day => `<span>${day}</span>`), 'weekdays')
  const stats = list([['已观看', '28'], ['想看', '16'], ['待评价', '3']], ([label,n]) =>
    stack(sub(label) + `<b>${n}</b>`, 'grow tight'))
  const nav = stack(icon('film', 20) + icon('grid', 18) + icon('calendar', 18) + icon('clock', 18), 'rail')
  show(root, row(nav +
    stack(field(icon('search') + '搜索电影') + row(stats, 'stats') +
      stack(apart('<b>本周观影时长</b>', sub('6 小时 20 分钟')) + chart + days, 'tight') +
      apart(`<b>${film}</b>` + sub(`2 号厅 · ${time}`), button('去选座', 'seats', 'solid'), 'rule'), 'grow overview'), 'dashboard'))
  actions(root, map)
}

function translate(good, root) {
  const chinese = '我能吞下玻璃而不伤害身体'
  const english = '<span lang="en">I can eat glass.</span> <span lang="en">It does not hurt me.</span>'
  let reversed = false
  function translator(focus) {
    const source = reversed ? ['英语', english] : ['简体中文', chinese]
    const target = reversed ? ['简体中文', chinese] : ['英语', english]
    const swap = `<button type="button" aria-label="交换语言" data-action="swap">${icon('swap', 19)}</button>`
    show(root, `<div class="copy" aria-live="polite">
      <div>${sub(source[0])}${source[1]}</div>
      ${swap}
      <div class="translation">${sub(target[0])}${target[1]}</div>
    </div>`, focus ? 'button' : null)
  }
  if (good) translator(false)
  else show(root, stack(
    '<div class="glyphs" aria-hidden="true"><span>文</span><span>A</span></div>' +
    '<div class="pitch">让世界，没有语言的距离</div>' +
    sub('随时随地，轻松翻译每一句话') +
    button('立即体验' + icon('arrow'), 'start', 'solid'), 'center landing'))
  actions(root, action => {
    if (action === 'swap') reversed = !reversed
    translator(true)
  })
}

function waitTime(good, root) {
  const rate = '近半小时，小桌平均 3 分钟一桌。'
  const help = `<span class="wait-help">
    <button type="button" aria-label="等位时间怎么算" aria-describedby="wait-calculation">${icon('info', 16)}</button>
    <span role="tooltip" id="wait-calculation" hidden>${rate}<br>前面还有 8 桌，约需 24 分钟。</span>
  </span>`
  const note = '预计等位时间指从取号到叫号所需的大致时间。' + rate +
    '受顾客用餐时长、过号等因素影响，实际等位时间请以现场叫号为准。'
  const ticket = `<div class="queue-slip">
    ${apart(row(icon('pot', 22) + '<b>再等五分钟火锅</b>'), sub('小桌 · 2 人'), 'shop')}
    <div class="queue-data">
      <div>${sub('排队号')}<b>A038</b></div>
      <div>${sub('前方还有')}<b>8</b> 桌</div>
      <div>${sub('预计等位' + (good ? help : ''))}<b>24</b> 分钟</div>
    </div>
    ${good ? '' : sub(note)}
  </div>`
  if (!good) return ticket

  show(root, ticket)
  const hint = root.querySelector('.wait-help')
  const trigger = hint.querySelector('button')
  const tip = hint.querySelector('[role=tooltip]')
  function dismiss(event) {
    if (event.key === 'Escape') hide()
  }
  function reveal() {
    tip.hidden = false
    document.addEventListener('keydown', dismiss)
  }
  function hide() {
    tip.hidden = true
    document.removeEventListener('keydown', dismiss)
  }
  hint.addEventListener('pointerenter', event => {
    if (event.pointerType !== 'touch') reveal()
  })
  hint.addEventListener('pointerleave', event => {
    if (event.pointerType !== 'touch' && !trigger.matches(':focus-visible')) hide()
  })
  trigger.addEventListener('focus', reveal)
  trigger.addEventListener('blur', hide)
}

function stripe(good, root) {
  function draw(attached, focus) {
    const status = attached
      ? apart(row(icon('clip') + '最终版_v18.pdf'), button('移除', 'remove', 'quiet small'), 'attachment')
      : apart(row(icon('warning') + '尚未添加附件'), button('补上附件', 'add', 'small'), 'problem')
    const address = row(sub('收件人') + '<span class="recipient">项目组</span>') +
      row(sub('主题') + '<b>最后一次改稿</b>')
    show(root, stack(apart(title('新邮件'), sub('草稿已保存'), 'heading') +
      stack(address, 'addresses') +
      '<div class="letter">各位好，定稿见附件。</div>' + status, 'compose'), focus ? 'button' : null)
  }
  draw(false, false)
  actions(root, action => draw(action === 'add', true))
}

function shadow(good, root) {
  const files = [['DOC', '辞职信'], ['PDF', '房贷账单'], ['XLS', '存款余额']]
  const draw = byName => {
    const sorted = byName ? [...files].sort((a, b) => a[1].localeCompare(b[1], 'zh-CN')) : files
    return list(sorted, ([type, name]) => row(fileMark(type) + name, 'recent-file'))
  }
  const options = list(['修改时间', '文件名称'], (name, i) =>
    `<button type="button" class="row" aria-pressed="${i === 0}">${icon('check', 15)}${name}</button>`)
  const popover = `<div class="sorter"><button type="button" class="key" aria-expanded="true">排序${icon('down', 14)}</button>
    <div class="menu">${options}</div></div>`
  show(root, stack(apart(title('最近打开'), popover) + `<div class="recent-list">${draw(false)}</div>`, 'recent'))
  const trigger = root.querySelector('.sorter > button')
  const menu = root.querySelector('.menu')
  function open(value) {
    menu.hidden = !value
    trigger.setAttribute('aria-expanded', value)
  }
  trigger.addEventListener('click', () => open(menu.hidden))
  menu.querySelectorAll('button').forEach((item, i) => item.addEventListener('click', () => {
    menu.querySelector('[aria-pressed=true]').setAttribute('aria-pressed', false)
    item.setAttribute('aria-pressed', true)
    root.querySelector('.recent-list').innerHTML = draw(i === 1)
    open(false)
    trigger.focus({ preventScroll: true })
  }))
  root.addEventListener('keydown', event => {
    if (event.key === 'Escape' && !menu.hidden) {
      open(false)
      trigger.focus({ preventScroll: true })
    }
  })
}

function danger(good, root) {
  const file = '千万别删.txt'
  const initial = stack(title('删除文件？') +
    row(icon('file', 18) + `<span><b>${file}</b> 将移入回收站。</span>`, 'file-info') +
    row(button('取消', 'cancel') + button('删除文件', 'delete', 'remove'), 'end'))
  show(root, initial)
  actions(root, action => {
    if (action === 'delete') {
      show(root, apart('<span role="status">文件已移入回收站</span>', button('撤销', 'cancel', 'quiet')), 'button')
    } else if (action === 'cancel') {
      show(root, apart(row(icon('file') + file), button('删除', 'ask')), 'button')
    } else {
      show(root, initial, 'button')
    }
  })
}

function iconBox(good, root) {
  const tools = { left: '左对齐', middle: '居中', right: '右对齐', justify: '两端对齐' }
  show(root, stack(row(list(Object.keys(tools), name =>
    `<button class="key" data-action="${name}" title="${tools[name]}" aria-label="${tools[name]}" aria-pressed="${name === 'left'}">${icon(name, 20)}</button>`), 'center') +
    '<div class="typeset">设计师让我往左挪一点，产品经理让我往右挪一点。我按了两下方向键，大家都满意了。</div>'))
  actions(root, (action, target) => {
    root.querySelector('[aria-pressed=true]').setAttribute('aria-pressed', false)
    target.setAttribute('aria-pressed', true)
    root.querySelector('.typeset').style.textAlign = action === 'middle' ? 'center' : action
  })
}

function links(good) {
  const link = (label, id) => `<a href="#${id}">${label}${good ? '' : icon('external', 13)}</a>`
  const nav = row(link('布局', '布局与空间关系') + link('配色', '配色') + link('交互', '交互与操作'), 'nav')
  const colors = row(list(['主要操作', '次要操作', '危险操作'], name => `<span>${name}</span>`), 'swatches')
  return stack(apart(row(icon('book', 18) + '<b>设计手册</b>'), nav, 'handbook') +
    stack(title('按钮配色') +
      `<div>根据${link('操作优先级', '缺少操作优先级')}选择按钮的颜色。</div>` + colors, 'article'))
}

function priority(good, root) {
  let revision = 364
  const choices = [
    ['取消', 'close', () => '已取消发布。明天再说。'],
    ['存草稿', 'save', () => `已保存第 ${++revision} 版草稿`],
    ['发布', 'send', () => '已发布！连续更新 1 天']
  ]
  const controls = () => row(list(choices, ([label, symbol], i) =>
    button((!good || i === 2 ? icon(symbol, 15) : '') + label, i,
      good ? ['quiet', '', 'solid'][i] : 'solid')), 'controls')
  function draw(action) {
    const editing = action == null
    const footer = editing ? controls() :
      apart(`<span role="status">${choices[action][2]()}</span>`, button('返回编辑', 'back', 'quiet'), 'feedback')
    const state = action === '2' ? '已发布' : '草稿'
    const post = row(photo('writer', '老式打字机') +
      stack(title('我的日更计划') + sub(`${state} · 3 年前创建 · 第 ${revision} 版`), 'grow'), 'post-draft')
    show(root, stack(post + footer, 'publish'), editing ? null : 'button')
  }
  let lastAction
  draw()
  actions(root, action => {
    if (action === 'back') {
      draw()
      root.querySelector(`[data-action="${lastAction}"]`).focus({ preventScroll: true })
    } else {
      lastAction = action
      draw(action)
    }
  })
}

function affordance(good, root) {
  const product = row(photo('tracker', '手持黑色 GPS 定位器') +
    stack('<b>GPS 定位器</b>' + sub('黑色 · 1 件'), 'grow tight') +
    '<span class="status">运输中</span>', 'product')
  const events = [['今天 09:12', '暂时无法获取包裹位置'], ['昨天 18:40', '快递员已揽收']]
  const history = list(events, ([time, text]) => row(sub(time) + `<span>${text}</span>`))
  const summary = apart('预计明天送达', button('查看配送详情' + icon('down', 15), 'details'), 'delivery')
  show(root, stack(product + summary + `<div class="route" hidden>${history}</div>`, 'parcel'))
  const toggle = root.querySelector('button')
  const route = root.querySelector('.route')
  toggle.setAttribute('aria-expanded', false)
  actions(root, () => {
    route.hidden = !route.hidden
    toggle.setAttribute('aria-expanded', !route.hidden)
    toggle.innerHTML = (route.hidden ? '查看配送详情' : '收起配送详情') + icon('down', 15)
  })
}

function modal(good, root) {
  const albums = ['春游', '春游路上的猫', '还是那只猫']
  const counts = [32, 76, 183]
  let selected = 0
  const label = i => i === 0 ? 'open' : String(i)
  const cover = i => photo(['spring', 'tabby', 'nap'][i], ['樱花小径', '草地上仰头的橘猫', '在树下睡觉的橘猫'][i])
  const caption = i => stack(`<b class="folder-name" data-index="${i}"></b>` + sub(counts[i] + ' 张照片'), 'grow')
  const album = i => row(cover(i) + caption(i), 'album')
  const editor = `<form class="row"><input class="field grow" maxlength="20" required pattern=".*\\S.*" aria-label="相册名称">
    <button class="key solid" type="submit">保存</button>${button('取消', 'cancel', 'quiet')}</form>`

  function draw(view, focus = true) {
    const folders = stack(title('我的相册') + list(albums, (_, i) =>
      good && view === 'edit' && i === selected
        ? row(cover(i) + editor, 'album-line')
        : apart(album(i), button(good ? '改名' : '详情', label(i), 'quiet'), 'album-line')), 'albums')
    const layer = (name, content) => `<div class="shade"><div class="window" role="dialog" aria-label="${name}">${content}</div></div>`
    const details = stack(apart('<b>相册详情</b>', button('关闭', 'close', 'quiet small')) +
      cover(selected) + apart(caption(selected), button('改名', 'edit')), 'details')
    const overlay = !good && view !== 'list'
    show(root, `<div ${overlay ? 'inert' : ''}>${folders}</div>` +
      (overlay ? layer('相册详情', `<div ${view === 'edit' ? 'inert' : ''}>${details}</div>`) : '') +
      (overlay && view === 'edit' ? layer('修改名称', stack('<b>修改名称</b>' + editor)) : ''))
    root.querySelectorAll('.folder-name').forEach(node => { node.textContent = albums[node.dataset.index] })
    const input = root.querySelector('input')
    if (input) input.value = albums[selected]
    if (!focus) return
    const control = input || root.querySelector(`[data-action="${overlay ? 'edit' : label(selected)}"]`)
    control.focus({ preventScroll: true })
    input?.select()
  }
  const cancel = () => draw(!good && root.querySelector('input') ? 'details' : 'list')
  draw(good ? 'list' : 'details', false)
  actions(root, action => {
    if (action === 'close' || action === 'cancel') return cancel()
    if (action !== 'edit') selected = action === 'open' ? 0 : Number(action)
    draw(good || action === 'edit' ? 'edit' : 'details')
  })
  root.addEventListener('submit', event => {
    event.preventDefault()
    albums[selected] = root.querySelector('input').value.trim()
    draw(good ? 'list' : 'details')
  })
  root.addEventListener('keydown', event => {
    if (event.key === 'Escape') cancel()
  })
  root.addEventListener('click', event => {
    if (event.target.matches('.shade')) cancel()
  })
}

function reader(good, root) {
  let page = 86
  const passages = [
    '出版社请我写一篇短序。我欣然答应，并在两个月后交出了第一卷。',
    '为了节省各位的时间，关于为什么要长话短说，我只讲三点。每一点又可以分成八个部分。',
    '以上就是我想在开始之前说的几句话。正文从下册开始。'
  ]

  function draw(view, focus = true) {
    const chapter = book.chapters.findLastIndex(([, start]) => start <= page)
    const menuOpen = view === 'menu'
    const overlay = view === 'jump' || view === 'contents'
    const tools = `<button type="button" class="key small" data-action="tools" aria-expanded="${menuOpen}">工具 ${icon('down', 14)}</button>`
    const menu = menuOpen ? `<div class="tool-list">
      ${button(icon('contents') + '目录', 'contents')}
      ${button(icon('jump') + '跳转页码', 'jump')}</div>` : ''
    const paper = `<div class="paper" ${overlay ? 'inert' : ''}>
      <div class="toolbar">${apart(sub(book.title), tools)}${menu}</div>
      <div class="chapter">${book.chapters[chapter][0]}</div>
      <div class="excerpt">${passages[chapter]}</div>
      ${apart('周详　著', `第 ${page} 页`, 'sub')}
    </div>`

    let panel = ''
    if (view === 'contents') {
      const chapters = list(book.chapters, ([label, start], index) =>
        `<button type="button" data-action="${start}" ${index === chapter ? 'aria-current="location"' : ''}>
           <span>${label}</span><span class="mono">${start}</span>
         </button>`)
      panel = `<div class="drawer" role="dialog" aria-label="目录">
        ${apart(title('目录'), button('关闭', 'close', 'quiet small'))}${chapters}
      </div>`
    } else if (view === 'jump') {
      const range = good ? `<span class="sub">共 ${book.pages} 页</span>` : ''
      panel = `<form class="jump" role="dialog" aria-label="跳转页码">
        ${title('跳转页码')}
        <label class="row"><input class="field grow" type="number" aria-label="页码" min="1"
          max="${book.pages}" required value="${page}">${range}</label>
        ${row(button('取消', 'close', 'quiet') +
          '<button type="submit" class="key solid">跳转</button>', 'end')}
      </form>`
    }
    show(root, paper + (overlay ? `<div class="veil">${panel}</div>` : ''))
    if (!focus) return
    const control = root.querySelector(overlay ? 'input, [aria-current]' : '[data-action=tools]')
    control.focus({ preventScroll: true })
    if (view === 'jump') control.select()
  }

  draw('menu', false)
  actions(root, (action, target) => {
    if (action === 'tools') draw(target.getAttribute('aria-expanded') === 'true' ? 'page' : 'menu')
    else if (action === 'jump' || action === 'contents') draw(action)
    else {
      if (action !== 'close') page = Number(action)
      draw('page')
    }
  })
  root.addEventListener('submit', event => {
    event.preventDefault()
    page = root.querySelector('input').valueAsNumber
    draw('page')
  })
  root.addEventListener('keydown', event => {
    if (event.key === 'Escape') draw('page')
  })
  root.addEventListener('click', event => {
    if (event.target.matches('.veil') || (root.querySelector('.tool-list') &&
        event.target.closest('.paper') && !event.target.closest('button, .tool-list'))) draw('page')
  })
}

function steps(good, root) {
  const tasks = ['写一份待办清单', '勾掉第一项', '奖励自己完成了两项任务']
  const done = tasks.map(() => false)
  let selected = 0
  const check = (text, checked) =>
    `<label class="row"><input type="checkbox" ${checked ? 'checked' : ''}><span>${text}</span></label>`

  function progress() {
    const count = done.filter(Boolean).length
    root.querySelector('output').textContent = count + ' / ' + tasks.length
    root.querySelector('progress').value = count
  }
  function drawList(focus = false) {
    const header = apart(title('今日待办'), '<output aria-label="已完成"></output>') +
      `<progress aria-label="任务进度" max="${tasks.length}" value="0"></progress>`
    const items = list(tasks, (text, i) => good
      ? check(text, done[i])
      : apart(`<span class="${done[i] ? 'done' : ''}">${text}</span>`, button('详情' + icon('next', 14), i, 'quiet small')))
    show(root, header + stack(items, 'tasks'), focus ? `[data-action="${selected}"]` : null)
    progress()
  }
  drawList()
  if (good) {
    root.addEventListener('change', () => {
      root.querySelectorAll('input').forEach((item, i) => { done[i] = item.checked })
      progress()
    })
    return
  }
  function details() {
    show(root, stack(title(tasks[selected]) + sub(done[selected] ? '已完成' : '未完成') +
      apart(button('返回列表', 'back', 'quiet'), button('编辑', 'edit'))), '[data-action=edit]')
  }
  actions(root, action => {
    if (action === 'back') return drawList(true)
    if (action === 'edit') {
      show(root, stack(title(tasks[selected]) + check('标记为已完成', done[selected]) +
        row(button('取消', 'cancel') + button('保存', 'save', 'solid'), 'end')), 'input')
      return
    }
    if (action === 'save') done[selected] = root.querySelector('input').checked
    else if (action !== 'cancel') selected = Number(action)
    details()
  })
}

function toast(good, root) {
  show(root, stack(title('周报提醒') + `<label class="row">频率<select class="field grow">
      <option>每周一次</option><option>每天一次</option><option>从不提醒</option></select></label>` +
    row(button('保存', 'save', 'solid'), 'end') + '<div class="notice" role="status"></div>'))
  const save = root.querySelector('button')
  const notice = root.querySelector('.notice')
  save.setAttribute('aria-live', 'polite')
  let timer
  function feedback(saved) {
    clearTimeout(timer)
    save.textContent = good && saved ? '已保存' : '保存'
    notice.textContent = good ? '' : (saved ? '设置已保存' : '频率已更改')
    timer = setTimeout(() => {
      save.textContent = '保存'
      notice.textContent = ''
    }, 2000)
  }
  root.querySelector('select').addEventListener('change', () => feedback(false))
  actions(root, () => feedback(true))
}

function empty(good, root) {
  const scenarios = `<select aria-label="空状态场景" class="field">
      <option value="search">搜索无结果</option><option value="first">首次使用</option><option value="cleared">列表已清空</option></select>`
  show(root, stack(apart(title('收藏夹'), scenarios) + '<div class="results" aria-live="polite"></div>'))
  const results = root.querySelector('.results')
  const select = root.querySelector('select')
  const states = {
    search: ['nap', '没有找到与「早睡」相关的收藏', '清空搜索'],
    first: ['studio', '还没有收藏夹', '新建收藏夹'],
    cleared: ['dawn', '收藏已清空', '恢复上次删除']
  }
  function draw() {
    const [cover, description, next] = states[select.value]
    if (good) {
      show(results, stack(`<div class="bookmark">${photo(cover)}</div>` +
        `<b>${description}</b>` + button(next, 'restore', 'solid'), 'center'))
    } else {
      const query = select.value === 'search' ? '早睡' : '搜索收藏'
      show(results, stack(row(field(icon('search') + query) + field('全部分类' + icon('down', 14)), 'filters') +
        stack(apart('名称', '收藏时间', 'head sub') + '<div class="center">暂无数据</div>' +
          apart('共 0 项', row(icon('next', 14) + '<span>1</span>' + icon('next', 14)), 'pager sub'), 'table')))
    }
  }
  select.addEventListener('change', draw)
  actions(root, action => {
    if (action === 'again') {
      draw()
      results.querySelector('button').focus({ preventScroll: true })
    } else {
      const first = select.value === 'first'
      const saved = stack(`<b>${first ? '新建收藏夹' : '凌晨两点还在营业的店'}</b>` +
        sub(first ? '已创建，可开始收藏文章' : '共 128 篇 · 全部已读'), 'tight')
      show(results, stack(row(photo(first ? states.first[0] : 'street') + saved, 'saved') +
        button('再试一次', 'again', 'quiet'), 'center'), 'button')
    }
  })
  draw()
}

export const interactive = { cinema, translate, waitTime, stripe, shadow, danger, iconBox, links, priority, affordance, modal, reader, steps, toast, empty }
