import { icon, row, apart, stack, sub, title, avatar, list, photo, key, field, fileMark, toggle } from './elements.js'

// Keep the native select and its keyboard behavior. Use inline flags where the
// browser can render option markup, including on systems without flag glyphs.
function languageOptions() {
  const rich = CSS.supports('appearance', 'base-select') && 'HTMLSelectedContentElement' in window
  const us = `<svg aria-hidden="true" width="24" height="13" viewBox="0 0 50 26">
    <path fill="#b22234" d="M0 0h50v26H0z"/>
    <path stroke="white" stroke-width="2" d="M0 3h50M0 7h50M0 11h50M0 15h50M0 19h50M0 23h50"/>
    <path fill="#3c3b6e" d="M0 0h20v14H0z"/>
    <path stroke="white" stroke-dasharray="1 2.33" d="M1 1h18M1 4h18M1 7h18M1 10h18M1 13h18M2.7 2.5h16M2.7 5.5h16M2.7 8.5h16M2.7 11.5h16"/>
  </svg>`
  const gb = `<svg aria-hidden="true" width="24" height="13" viewBox="0 0 60 30">
    <path fill="#012169" d="M0 0h60v30H0z"/>
    <path stroke="white" stroke-width="6" d="m0 0 60 30M0 30 60 0"/>
    <path fill="#c8102e" d="M0 0l30 15h-4.47L0 2.24ZM60 0 30 15v-2.24L55.53 0ZM60 30 30 15h4.47L60 27.76ZM0 30l30-15v2.24L4.47 30Z"/>
    <path stroke="white" stroke-width="10" d="M0 15h60M30 0v30"/>
    <path stroke="#c8102e" stroke-width="6" d="M0 15h60M30 0v30"/>
  </svg>`
  return (rich ? '<button type="button"><selectedcontent></selectedcontent></button>' : '') +
    `<option value="us">${rich ? us : '🇺🇸'} Englished(Simplified)</option>
     <option value="gb">${rich ? gb : '🇬🇧'} Englished(Traditional)</option>`
}

export const content = {
  agenda: good => {
    const welcome = stack(photo('dawn') + title('早上好，Alex！') + sub('在这里轻松管理您的所有会议'), 'welcome')
    const meetings = [
      ['09:30', '10:00', '讨论中午吃什么', 'pin', '3 楼会议室'],
      ['14:00', '15:00', '午饭复盘会', 'video', '线上会议']
    ]
    const schedule = stack(apart(row(title('今天') + sub('6 月 8 日　周一')), sub('2 场会议'), 'day') +
      list(meetings, ([start, end, name, type, place]) =>
        row(stack(`<b>${start}</b>` + sub(end), 'hours') +
          stack(`<b>${name}</b>` + row(icon(type, 15) + place, 'sub'), 'subject'), 'meeting')), 'schedule')
    return stack((good ? '' : welcome) + schedule, 'agenda')
  },

  signature: good => {
    const toolbar = row('<b>B</b><i>I</i><u>U</u>' + icon('chain', 16), 'format')
    const signature = stack('<b>阿杜</b><span>发自车底</span>', 'signoff')
    const editor = stack(`<div class="editor">${toolbar}${signature}</div>` + row(key('保存', 'solid'), 'end'), 'grow')
    const sidebar = stack(
      stack('<b>使用技巧</b>试试上传头像', 'tight') +
      stack('<b>最近活动</b>昨天修改签名', 'tight') +
      row('<span></span>运行正常', 'online'), 'extras sub')
    return stack(title('邮件签名') + row(editor + (good ? '' : sidebar), 'settings'), 'signature')
  },

  shipping: good => stack(apart(title('待发货 24 单'), sub('16:00 揽收')) +
    (good ? row(icon('clock', 18) + '<b>3 单将在 30 分钟内超时</b>', 'urgent')
      : `<div class="metrics">${list([['用户数','812'],['浏览量','3,504'],['累计订单','912']],
        ([label, n]) => stack(sub(label) + `<b>${n}</b>`, 'tight'))}</div>`) +
    apart(sub(good ? '最早截止时间 15:40' : '共 358 件商品'), key(good ? '处理这 3 单' : '查看全部订单', 'solid'), 'rule')),

  trend: good => stack(sub('本周平均候诊时间') +
    row(`<b class="big">12 分钟</b><b class="green">${good ? '比上周少 3 分钟' : '↓ 20%'}</b>`, 'reading') +
    row(list([['开放窗口', '8 个', '↑ 14%'], ['科室', '24 个', '↑ 4%']],
      ([label, value, change]) => stack(sub(label) + row(`<b>${value}</b>` +
        (good ? '' : `<span class="green">${change}</span>`)), 'grow tight')), 'rule')),

  gallery: good => {
    const posts = [
      ['spectrum', '五彩斑斓的黑', '黑底上的彩色光谱'],
      ['writer', '打字机写周报', '一台老式打字机'],
      ['studio', '椅子全勤奖', '一把空椅子']
    ]
    return row(list(posts, ([file, name, alt]) => stack(
      (good ? photo(file, alt) : `<div class="placeholder">${icon('file', 28)}</div>`) +
      `<b>${name}</b>`, 'grow')))
  },

  tokens: () => stack(title('邀请协作者') +
    stack(sub('邮箱地址') + field(icon('mail', 18) + 'lin@example.com'), 'tight') +
    apart(row(icon('edit') + '可编辑' + icon('down', 14), 'field role'), row(key('取消') + key('邀请', 'solid'))), 'invite'),

  spacing: () => stack(stack(title('默认下载目录') + sub('文件将保存到此位置')) +
    field(icon('folder', 19) + '桌面 / 新建文件夹 (47)') +
    row(key('更改目录') + key('保存设置', 'solid'), 'end'), 'download'),

  form: good => stack(`<label>显示名称<input class="field" maxlength="20" value="匿名用户张伟"></label>
    <label>界面语言<select${good ? ' class="field"' : ''}>${languageOptions()}</select></label>
    <label class="row"><input type="checkbox" checked>接收更新提醒</label>`)
}

export const hierarchy = {
  focus: () => stack(apart('优惠券', '已抵扣 ¥20', 'discount') +
    apart('会员积分', '本单可得 48 分', 'points') +
    apart('应付金额', '<b>¥48.00</b>', 'pay') +
    key('确认付款', 'solid')),

  hierarchy: () => stack('<div class="storage">存储空间</div><div class="capacity"><b>68</b> GB 已用</div>' +
    '<div class="meter"></div>' + sub('总容量 100 GB · 其中猫的照片占 67.9 GB'), 'tight'),

  emphasis: good => {
    const place = '松林会议室'
    return row(stack('6 月<b>17</b>', 'date center') +
      stack(title('如何把例会缩短到 15 分钟') + sub('周三　14:00 – 17:00') +
        (good
          ? `<div class="sub">地点改为 <b>${place}</b></div>`
          : row(icon('pin', 18) + `地点改为 <b>${place}</b>`, 'highlight')),
      'grow'), 'appointment')
  },

  tone: () => row(avatar('陶', 'cool') +
    stack(apart('<b>陶然</b>', '<span>昨天 16:20</span>', 'sender') +
      '<div>需求我精简了一下。</div>' +
      row('<span class="pdf">PDF</span>' +
        stack('<b>极简版.pdf</b><span>842 页 · 36.8 MB</span>', 'grow') + icon('download', 18), 'attachment'), 'grow message')),

  ticket: good => {
    const line = (label, value) => (good ? '' : `<span class="sub">${label}：</span>`) + value
    const stop = (from, name, time) => stack(
      `<div>${line(from ? '出发站' : '到达站', `<b>${name}</b>`)}</div>` +
      `<div>${line(from ? '出发时间' : '到达时间', `<b class="time">${time}</b>`)}</div>`, 'tight')
    return stack(apart(row(icon('train', 18) + line('车次', '<b>G7508</b>')), line('日期', '6 月 8 日'), 'service') +
      row(stop(true, '杭州东', '09:12') + (good ? '<div class="journey grow"></div>' : '') +
        stop(false, '上海虹桥', '10:05'), 'stations') +
      apart(line('车厢', good ? '05 车' : '05'), line('座位', good ? '12A 座' : '12A'), 'place'), 'itinerary')
  },

  badges: () => stack(
    apart(title('关于取消审批流程的申请'), '<span class="pending">待审核</span>') +
    row('<span>林可</span><span>行政</span><span>6 月 8 日</span>' +
      `<span>${icon('comment', 14)}3 条评论</span>`, 'meta'), 'approval'),

  numbers: good => {
    const formats = [['PDF', '适合打印'], ['PNG', '保留透明背景'], ['JPG', '文件较小']]
    return stack(title('导出格式') + list(formats, ([name, use], i) =>
      `<label class="row">${good ? '' : `<span class="number">0${i + 1}</span>`}
        <b>${name}</b><span class="grow sub">${use}</span>
        <input type="radio" name="format-${good}" value="${name}" ${i === 0 ? 'checked' : ''}></label>`), 'formats')
  }
}

const files = [
  ['关于禁止猫进机房的通知', 'PDF'], ['断网事故复盘', 'DOC'], ['网线采购单', 'XLS'],
  ['机房养猫申请表', 'DOC'], ['鼠患情况说明', 'PDF']
]
const timeline = () => stack(row(list(['09', '10', '11', '12'], n => `<span>${n}</span>`), 'scale') +
  list(['一', '二', '三'], (day, i) =>
  row(`<span>周${day}</span><div class="grow axis"><div class="event" style="margin-left:${i * 25}%">${['评审', '讨论', '录音'][i]}</div></div>`)))
export const layout = {
  group: () => stack(list([['10:00','断舍离讲座','一楼报告厅'], ['11:00','限量纪念品抢购','出口处礼品店']],
    ([time, name, place]) => stack(row(`<span class="mono">${time}</span><b>${name}</b>`) + sub(place), 'tight'))),

  density: () => stack(apart(stack('<b>登录提醒</b>' + sub('有新设备登录时通知我'), 'tight'), toggle(true), 'setting') +
    stack('<b>登录记录</b>' + list(['本机 · Chrome', '手机 · Safari', '车底 · 邮件客户端'], (s, i) =>
      apart(s, ['刚刚', '昨天 17:21', '周一 12:04'][i], 'sub')), 'records')),

  columns: () => `<div class="prefs">${stack(title('周报') + sub('设置发送时间'), 'tight')}
    ${stack(field('每周五' + icon('down')) + field('18:00' + icon('clock')))}</div>`,

  align: () => stack(
    apart(title('文件'), row(icon('search', 15) + '搜索文件', 'search sub'), 'tools') +
    list(['项目介绍.pdf', '项目介绍_精简版.pdf'], (name, i) =>
      apart(row(`<span class="checked">${icon('check', 13)}</span>${name}`), sub(i ? '8 MB' : '32 KB'), 'file')) +
    apart(sub('已选 2 项'), key(icon('download', 16) + '下载', 'solid'), 'selection'), 'files'),

  switches: () => stack(list(['邮件提醒', '短信提醒'], (name, i) =>
    `<label class="row"><input type="checkbox" role="switch" ${i ? '' : 'checked'}>${name}</label>`)),

  center: () => row(`<svg class="envelope" width="28" height="28" viewBox="0 0 28 28" fill="none"
      stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" aria-hidden="true">
      <rect x="3" y="10" width="22" height="15" rx="2.5"/><path d="m4 11 10 8 10-8"/></svg>` +
    '<b>收件箱</b><span class="count">12</span>' + key(icon('edit') + '写邮件', 'solid'), 'mailbar'),

  workspace: good => {
    const folder = title('共享文件')
    const cloud = icon('cloud', 22)
    const header = good
      ? apart(row(cloud + folder), sub('5 项 · 12 MB'), 'compact')
      : row(cloud + '<b>云盘工作台</b>', 'brand') +
        row('首页' + icon('next', 12) + '文件' + icon('next', 12) + '共享文件', 'crumbs sub') + folder +
        row(apart(sub('文件数量'), '<b>5 项</b>') + apart(sub('占用空间'), '<b>12 MB</b>'), 'totals')
    const tools = apart(`<select class="field" aria-label="筛选文件类型"><option value="">全部类型</option>
      <option>PDF</option><option>DOC</option><option>XLS</option></select>`,
      `<button type="button" aria-label="按修改时间升序排列">修改时间${icon('arrow', 15)}</button>`, 'tools')
    const rows = list(files, ([name, type], i) =>
      apart(row(fileMark(type) + name), sub('6 月 ' + (8 - i) + ' 日'), 'entry'))
    return stack(header + tools + stack(rows, 'entries'), 'drive')
  },

  width: () => stack(apart(title('本周日程'), sub('6 月 8 日起')) + timeline()),

  profile: () => `<div class="banner"></div>${stack(
    photo('tabby', '仰着头的橘猫头像') + title('雷军') + sub('雅思英语讲师'), 'tight')}`
}
