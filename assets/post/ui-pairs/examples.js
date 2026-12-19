import { icon, row, apart, stack, sub, title, avatar, list, art, key, field, toggle } from './elements.js'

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
  translate: good => {
    const original = '我能吞下玻璃而不伤害身体'
    return good
      ? stack(row('<span>简体中文</span>' + icon('swap') + '<span>英语</span>', 'heading') +
          stack(`<div>${original}</div><div lang="en" class="rule accent">I can eat glass. <span>It does not hurt me.</span></div>`, 'loose copy'))
      : stack(`<div class="pitch">让世界，没有语言的距离</div>随时随地，轻松翻译每一句话` +
          key('立即体验', 'solid') + field(original), 'center')
  },

  agenda: good => stack((good ? '' : title('早上好，Alex！') + sub('在这里轻松管理您的所有会议')) +
    apart('<b>今天 · 6 月 8 日</b>', sub('2 场会议')) +
    list(['讨论中午吃什么', '午饭复盘会'], (name, i) =>
      row(`<b class="mono">${i ? '14:00' : '09:30'}</b><span class="grow">${name}</span>` + sub(i ? '线上' : '3 楼'), i || !good ? 'rule' : 'panel accent'))),

  signature: good => {
    const editor = stack(title('邮件签名') + stack('<b>阿杜</b><span>发自车底</span>', 'field') + row(key('保存', 'solid')))
    return good ? editor : row(editor + stack('<b>使用技巧</b>试试上传头像<b>最近活动</b>昨天修改签名<b>服务状态</b>运行正常', 'panel sub'))
  },

  shipping: good => good
    ? stack(apart(title('待发货 24 单'), sub('16:00 揽收')) +
        row(icon('clock', 20) + '<b>3 单将在 30 分钟内超时</b>', 'urgent') +
        apart(sub('最早截止时间 15:40'), key('处理这 3 单', 'solid')))
    : `<div class="metrics">${list([['用户数','812'],['浏览量','3,504'],['待发货','24'],['商品数','358'],['将超时','3'],['累计订单','912']],
        ([label, n]) => stack(label + `<b>${n}</b>`,'tight panel'))}</div>`,

  trend: good => good
    ? stack(sub('本周平均候诊时间') + row('<b class="big">12 分钟</b><b class="green">少等 3 分钟</b>') +
        stack(list(['上周', '本周'], (week, i) => row(week + `<div class="grow"><div class="bar" style="width:${i ? 64 : 80}%"></div></div>${i ? 12 : 15} 分钟`, 'sub')), 'tight'))
    : stack(list([['平均候诊', '12 分钟', '↓ 20%'], ['开放窗口', '8 个', '↑ 14%'], ['科室', '24 个', '↑ 4%']],
        ([label, value, change], i) => apart(label, row(`<b>${value}</b><span class="${i ? 'green' : 'red'}">${change}</span>`), 'panel'))),

  gallery: good => {
    const posts = [
      ['2025-03-03-现代css', '五彩斑斓的黑', '展开的扇形色卡'],
      ['2025-07-12-IO模型', '打字机写周报', '一台老式打字机'],
      ['2025-06-13-AI时代的爱情', '椅子全勤奖', '一把空椅子']
    ]
    return good
      ? row(list(posts, ([file, name, alt]) => stack(art(file, alt) + `<b>${name}</b>`, 'grow')))
      : stack(list(posts, ([, name]) => row(icon('file', 20) + `<b class="grow">${name}</b>` + icon('next'), 'panel')))
  },

  tokens: () => stack(title('邀请协作者') + field(icon('mail') + 'lin@example.com') +
    apart(row(icon('edit') + '可编辑' + icon('down')), row(key('取消') + key('邀请', 'solid')))),

  spacing: () => stack(stack('<b>默认下载目录</b>' + sub('文件将保存到此位置'), 'tight') +
    field(icon('folder') + '桌面 / 新建文件夹 (47)') + row(key('更改目录') + key('保存设置', 'solid'))),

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
    stack(apart('<b>陶然</b>', '<span>昨天 16:20</span>') + '需求我精简了一下。' +
      row(icon('file') + '极简版.pdf<span>842 页</span>'), 'grow tight')),

  ticket: good => good
    ? stack(`<div class="route">
        ${stack('<b>杭州东</b><b class="big">09:12</b>', 'tight')}
        <span class="train mono accent">G7508</span>
        ${stack('<b>上海虹桥</b><b class="big">10:05</b>', 'tight')}
      </div>` + apart('6 月 8 日', '05 车　12A 座', 'rule'))
    : `<div class="ticket-data">${list([['日期', '6 月 8 日'], ['车次', 'G7508'], ['出发站','杭州东'], ['到达站','上海虹桥'],
        ['出发时间','09:12'], ['到达时间','10:05'], ['车厢','05 车'], ['座位','12A']],
        ([name,value]) => `<div>${name}：${value}</div>`)}</div>`,

  badges: () => stack(title('关于取消审批流程的申请') +
    row(list(['待审核', '行政', '林可', '6 月 8 日', '3 条评论'], s => `<span>${s}</span>`), 'wrap')),

  numbers: good => stack(title('导出格式') +
    list([['PDF', '适合打印'], ['PNG', '保留透明背景'], ['JPG', '文件较小']], ([name, use], i) =>
      row((good ? '' : `<b class="number">0${i + 1}</b>`) + `<b class="grow">${name}</b>` + sub(use) + icon('next'), 'rule')))
}

const files = ['关于禁止猫进机房的通知', '断网事故复盘', '网线采购单', '机房养猫申请表', '鼠患情况说明']
const timeline = () => stack(row(list(['09', '10', '11', '12'], n => `<span>${n}</span>`), 'scale') +
  list(['一', '二', '三'], (day, i) =>
  row(`<span>周${day}</span><div class="grow axis"><div class="event" style="margin-left:${i * 25}%">${['评审', '讨论', '录音'][i]}</div></div>`)))
export const layout = {
  group: () => stack(list([['10:00','断舍离讲座','一楼报告厅'], ['11:00','限量纪念品抢购','出口处礼品店']],
    ([time, name, place]) => stack(`<b>${time}　${name}</b>` + sub(place), 'tight'))),

  density: () => stack(apart(stack('<b>登录提醒</b>' + sub('有新设备登录时通知我'), 'tight'), toggle(true), 'setting') +
    stack('<b>登录记录</b>' + list(['本机 · Chrome', '手机 · Safari', '车底 · 邮件客户端'], (s, i) =>
      apart(s, ['刚刚', '昨天 17:21', '周一 12:04'][i], 'sub')), 'records')),

  columns: () => `<div class="prefs">${stack(title('周报') + sub('设置发送时间'), 'tight')}
    ${stack(field('每周五' + icon('down')) + field('18:00' + icon('clock')))}</div>`,

  align: () => stack(apart(title('文件'), row(icon('search') + '搜索文件','panel sub')) +
    list(['项目介绍.pdf', '项目介绍_精简版.pdf'], (name, i) => apart(name, i ? '8 MB' : '32 KB', 'rule')) +
    apart(sub('已选 2 项'), key('下载', 'solid small'), 'rule')),

  switches: () => stack(list(['邮件提醒', '短信提醒'], (name, i) =>
    `<label class="row"><input type="checkbox" role="switch" ${i ? '' : 'checked'}>${name}</label>`)),

  center: () => row(`<svg width="28" height="28" viewBox="0 0 28 28" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true">
      <path d="M5 11h18v13H5z M5 12l9 8 9-8"/></svg><b>收件箱</b>` + key('写邮件', 'solid')),

  workspace: good => stack((good ? '' : stack(row(icon('menu') + '云盘工作台', 'panel') +
      sub('首页　/　文件　/　共享文件') + title('共享文件') + row('共 5 项　　已用 12 MB', 'panel'))) +
    apart(good ? '<b>共享文件</b>' : '全部', row(icon('search') + icon('plus'))) +
    list(files, (name, i) => apart(row(icon('file') + name), sub('6 月 ' + (8 - i) + ' 日'), 'rule'))),

  width: () => stack(apart(title('本周日程'), sub('6 月 8 日起')) + timeline()),

  profile: () => `<div class="banner"></div>${stack(
    art('2025-06-27-go项目组织', '蓝色小动物头像') + title('雷军') + sub('雅思英语讲师'), 'tight')}`
}
