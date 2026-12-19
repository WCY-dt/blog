import { icon, row, apart, stack, sub, title, list, button, field, screening } from './elements.js'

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
  const chart = `<svg viewBox="0 0 238 38" width="100%" aria-hidden="true">
    <path d="M0 10H238 M0 28H238" stroke="var(--rule)" stroke-dasharray="4 3"/>
    <path d="M0 29 39 23 79 27 119 11 158 19 198 15 238 4V38H0Z" fill="var(--tint)"/>
    <path d="M0 29 39 23 79 27 119 11 158 19 198 15 238 4" stroke="var(--accent)" stroke-width="2" fill="none"/>
  </svg>`
  const stats = list([['已观看', '28'], ['想看', '16'], ['待评价', '3']], ([label,n]) =>
    stack(sub(label) + `<b>${n}</b>`, 'grow center tight'))
  show(root, row(stack(icon('grid', 18) + icon('calendar', 18) + icon('clock', 18), 'rail') +
    stack(field(icon('search') + '搜索电影') + row(stats, 'stats') +
      stack(apart('<b>观影趋势</b>', sub('近 7 天')) + chart, 'tight') +
      apart(`<b>${film}</b>` + sub(`2 号厅 · ${time}`), button('去选座', 'seats', 'solid'), 'rule'), 'grow overview'), 'dashboard'))
  actions(root, map)
}

function stripe(good, root) {
  function draw(attached, focus) {
    const status = attached
      ? apart(row(icon('clip') + '最终版_v18.pdf'), button('移除', 'remove', 'quiet small'), 'attachment')
      : apart(row(icon('warning') + '尚未添加附件'), button('补上附件', 'add', 'small'), 'problem')
    show(root, stack(title('新邮件') +
      stack(row(sub('收件人') + '项目组', 'recipient') +
        row(sub('主题') + '最后一次改稿', 'subject'), 'addresses') +
      '<div class="letter">各位好，定稿见附件。</div>' + status, 'compose'), focus ? 'button' : null)
  }
  draw(false, false)
  actions(root, action => draw(action === 'add', true))
}

function danger(good, root) {
  const file = '千万别删.txt'
  const initial = stack(title('删除文件？') + `${file} 将移入回收站。` +
    row(button('取消', 'cancel', good ? '' : 'cancel') + button(good ? '删除文件' : '确定', 'delete', 'remove'), 'end'))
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
  return stack(row(link('布局', '布局与空间关系') + link('配色', '配色') + link('交互', '交互与操作'), 'loose') +
    `<div class="rule">按钮配色还得看${link('操作优先级', '缺少操作优先级')}。</div>`)
}

function priority(good, root) {
  let revision = 364
  const choices = [
    ['取消', 'close', () => '已取消发布。明天再说。'],
    ['存草稿', 'save', () => `已保存第 ${++revision} 版草稿`],
    ['发布', 'send', () => '已发布！连续更新 1 天']
  ]
  const editor = () => stack(title('我的日更计划') + sub(`草稿 · 3 年前创建 · 第 ${revision} 版`) +
    row(list(choices, ([label, symbol], i) =>
      button((good ? '' : icon(symbol)) + label, i, good ? ['quiet', '', 'solid'][i] : 'solid')), 'end wrap'))
  show(root, editor())
  actions(root, action => {
    if (action === 'back') return show(root, editor(), 'button')
    show(root, apart(`<span role="status">${choices[action][2]()}</span>`, button('返回编辑', 'back', 'quiet')), 'button')
  })
}

function affordance(good, root) {
  show(root, stack(apart('<b>GPS 定位器</b>', '<span class="status">运输中</span>') +
    button('查看配送详情' + icon('down'), 'details', good ? 'quiet' : '') +
    '<div class="route sub" hidden>今天 09:12　暂时无法获取包裹位置。</div>', 'parcel'))
  const toggle = root.querySelector('button')
  toggle.setAttribute('aria-expanded', false)
  actions(root, () => {
    const route = root.querySelector('.route')
    route.hidden = !route.hidden
    toggle.setAttribute('aria-expanded', !route.hidden)
    toggle.innerHTML = (route.hidden ? '查看配送详情' : '收起配送详情') + icon('down')
  })
}

function modal(good, root) {
  let name = '春游'
  const folder = row(icon('folder') + '<b class="folder-name"></b>')
  const editor = `<form class="row"><input class="field grow" maxlength="20" required pattern=".*\\S.*" aria-label="文件夹名称">
    <button class="key solid" type="submit">保存</button>${button('取消', 'cancel', 'quiet')}</form>`

  function draw(view, focus) {
    const folders = stack(title('我的相册') +
      (good && view === 'edit' ? editor : apart(folder, button(good ? '改名' : '详情', 'open', 'quiet'))) +
      row(icon('folder') + '春游路上的猫', 'rule') + row(icon('folder') + '还是那只猫', 'rule'))
    const layer = content => `<div class="shade"><div class="window">${content}</div></div>`
    const details = stack(apart('<b>文件夹详情</b>', button('关闭', 'close', 'quiet')) +
      apart(folder, button('改名', 'edit', 'small')) + sub('32 张照片'))
    const overlay = !good && view !== 'list'
    show(root, `<div ${overlay ? 'inert' : ''}>${folders}</div>` +
      (overlay ? layer(`<div ${view === 'edit' ? 'inert' : ''}>${details}</div>`) : '') +
      (overlay && view === 'edit' ? layer(stack('<b>修改名称</b>' + editor)) : ''))
    root.querySelectorAll('.folder-name').forEach(node => { node.textContent = name })
    const input = root.querySelector('input')
    if (input) {
      input.value = name
      if (focus) {
        input.focus({ preventScroll: true })
        input.select()
      }
    } else if (focus) {
      root.querySelector(overlay ? '[data-action=edit]' : '[data-action=open]').focus({ preventScroll: true })
    }
  }
  draw(good ? 'list' : 'details')
  actions(root, action => {
    if (action === 'close') draw('list', true)
    else if (action === 'cancel') draw(good ? 'list' : 'details', true)
    else draw(good || action === 'edit' ? 'edit' : 'details', true)
  })
  root.addEventListener('submit', event => {
    event.preventDefault()
    name = root.querySelector('input').value.trim()
    draw(good ? 'list' : 'details', true)
  })
  root.addEventListener('keydown', event => {
    if (event.key === 'Escape') draw(!good && root.querySelector('input') ? 'details' : 'list', true)
  })
}

function steps(good, root) {
  const check = (text, checked) =>
    `<label class="row"><input type="checkbox" ${checked ? 'checked' : ''}><span>${text}</span></label>`
  const tasks = ['写一份待办清单', '勾掉第一项', '奖励自己完成了两项任务']
  if (good) {
    show(root, stack(title('今日待办') + list(tasks, text => check(text, false))))
    return
  }
  let selected
  function drawList(focus) {
    show(root, stack(title('今日待办') + list(tasks, (text, i) => apart(
      row((tasksDone[i] ? icon('check') : '') + text), button('详情', i, 'quiet small')))),
      focus ? `[data-action="${selected}"]` : null)
  }
  const tasksDone = tasks.map(() => false)
  const details = () => show(root, stack(title(tasks[selected]) + sub(tasksDone[selected] ? '已完成' : '未完成') +
    apart(button('返回列表', 'back', 'quiet'), button('编辑', 'edit'))), '[data-action=edit]')
  drawList()
  actions(root, action => {
    if (action === 'back') return drawList(true)
    if (action === 'edit') {
      show(root, stack(title(tasks[selected]) + check('标记为已完成', tasksDone[selected]) +
        row(button('取消', 'cancel') + button('保存', 'save', 'solid'), 'end')), 'input')
      return
    }
    if (action === 'save') tasksDone[selected] = root.querySelector('input').checked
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
    search: ['search', '没有找到与「早睡」相关的收藏', '清空搜索'],
    first: ['folder', '还没有收藏夹', '新建收藏夹'],
    cleared: ['trash', '收藏已清空', '恢复上次删除']
  }
  function draw() {
    const [symbol, description, next] = states[select.value]
    if (good) {
      show(results, stack(icon(symbol, 32) + `<b>${description}</b>` + button(next, 'restore', 'solid'), 'center'))
    } else {
      show(results, stack(apart(row(icon('search') + (select.value === 'search' ? '早睡' : '搜索')), '全部分类 ⌄', 'sub') +
        apart('名称', '收藏时间', 'panel sub') + '<div class="center">暂无数据</div>' +
        apart('共 0 项', '‹　1　›', 'sub rule')))
    }
  }
  select.addEventListener('change', draw)
  actions(root, action => {
    if (action === 'again') {
      draw()
      results.querySelector('button').focus({ preventScroll: true })
    } else {
      const first = select.value === 'first'
      show(results, stack(row(icon('folder') + (first ? '新建收藏夹' : '凌晨两点还在营业的店')) +
        sub(first ? '已创建，可开始收藏文章' : '共 128 篇 · 全部已读') +
        row(button('再试一次', 'again', 'quiet'))), 'button')
    }
  })
  draw()
}

export const interactive = { cinema, stripe, danger, iconBox, links, priority, affordance, modal, steps, toast, empty }
