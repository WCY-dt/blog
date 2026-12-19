// Markup shared by the small UI specimens. All strings here are local fixtures.
const paths = {
  search: 'M16 16l5 5 M18 10.5a7.5 7.5 0 1 1-15 0 7.5 7.5 0 1 1 15 0',
  check: 'M4 12l5 5L20 6',
  down: 'M5 9l7 7 7-7',
  next: 'M9 5l7 7-7 7',
  swap: 'M3 8h17l-4-4M21 16H4l4 4',
  reset: 'M3 10a9 9 0 1 1 2 8M3 4v6h6',
  menu: 'M3 6h18M3 12h18M3 18h18',
  clock: 'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0M12 6v6l4 2',
  folder: 'M2 6a2 2 0 0 1 2-2h5l3 3h8a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2ZM2 10h20',
  file: 'M5 2h9l5 5v15H5ZM14 2v6h5M9 12h6M9 16h4',
  mail: 'M2 5h20v14H2ZM2 6l10 8L22 6',
  warning: 'M2 20 12 3l10 17ZM12 10v4m0 3v.1',
  pin: 'M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Zm-5 0a3 3 0 1 1-6 0 3 3 0 1 1 6 0',
  clip: 'M20 11 11 20a6 6 0 0 1-8-8L13 2a4 4 0 0 1 6 6L9 18a2 2 0 0 1-3-3L15 6',
  plus: 'M12 4v16M4 12h16',
  edit: 'M4 16 17 3l4 4L8 20l-5 1ZM14 6l4 4',
  save: 'M4 3h13l4 4v14H3V3ZM8 3v6h8V3M7 21v-7h10v7',
  send: 'M3 3l19 9-19 9 3-9ZM6 12h15',
  close: 'M5 5l14 14M19 5 5 19',
  external: 'M13 4h7v7M20 4 10 14M9 5H4v15h15v-5',
  calendar: 'M3 5h18v16H3ZM3 10h18M8 3v4M16 3v4M8 15h2',
  grid: 'M3 3h7v7H3ZM14 3h7v7h-7ZM3 14h7v7H3ZM14 14h7v7h-7Z',
  play: 'M7 4v16l13-8Z',
  trash: 'M3 6h18M9 6V3h6v3M6 6l1 15h10l1-15M10 10v7m4-7v7',
  left: 'M3 5h18M3 10h12M3 15h18M3 20h9',
  middle: 'M3 5h18M6 10h12M3 15h18M8 20h8',
  right: 'M3 5h18M9 10h12M3 15h18M12 20h9',
  justify: 'M3 5h18M3 10h18M3 15h18M3 20h18'
}

export const icon = (name, size = 16) =>
  `<svg width="${size}" height="${size}" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="${paths[name]}"/></svg>`

export const row = (content, cls = '') => `<div class="row ${cls}">${content}</div>`
export const apart = (start, end, cls = '') => row(`<div>${start}</div><div>${end}</div>`, 'apart ' + cls)
export const stack = (content, cls = '') => `<div class="stack ${cls}">${content}</div>`
export const sub = text => `<div class="sub">${text}</div>`
export const title = text => `<div class="title">${text}</div>`
export const avatar = (name, tone = '') => `<span class="avatar ${tone}">${name}</span>`
export const list = (items, template) => items.map(template).join('')
export const art = (file, alt) =>
  `<img class="art" loading="lazy" src="/assets/post/covers/${file}.webp" alt="${alt}" width="72" height="72">`

// Static controls are part of the illustration. Only actual interactions use buttons.
export const key = (text, cls = '') => `<span class="key ${cls}">${text}</span>`
export const button = (text, action, cls = '') =>
  `<button type="button" class="key ${cls}" data-action="${action}">${text}</button>`
export const field = text => row(text, 'field')
export const toggle = on => `<span class="toggle ${on ? 'on' : ''}"></span>`

// The ticket farther down the article is for the screening in the first example.
export const screening = {
  film: '上海堡垒',
  time: '23:50',
  initial: 12,
  seat: i => `${Math.floor(i / 8) + 1} 排 ${i % 8 + 1} 座`
}
