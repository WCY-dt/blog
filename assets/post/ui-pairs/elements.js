// Markup shared by the small UI specimens. All strings here are local fixtures.
const paths = {
  search: 'M16 16l5 5 M18 10.5a7.5 7.5 0 1 1-15 0 7.5 7.5 0 1 1 15 0',
  pot: 'M2 11h20M4 11l1 5a4 4 0 0 0 4 3h6a4 4 0 0 0 4-3l1-5M7 21h10M7 8c2-2-2-3 0-5m5 5c2-2-2-4 0-6m5 6c2-2-2-3 0-5',
  train: 'M5 5q0-3 7-3t7 3v10q0 3-3 3H8q-3 0-3-3ZM5 6h14M5 12h14M8.5 15h.1m6.8 0h.1M9 18l-3 4m9-4 3 4M7 21h10',
  audio: 'M3 9v6M7.5 4v16M12 8v8M16.5 6v12M21 10v4',
  video: 'M3 6h12v12H3zM15 10l6-3v10l-6-3',
  comment: 'M6 18H5a2 2 0 0 1-2-2V6q0-2 2-2h14q2 0 2 2v10q0 2-2 2h-8l-5 3Z',
  chain: 'M10 13a5 5 0 0 0 7 .3l3-3a5 5 0 0 0-7-7l-2 2M14 11a5 5 0 0 0-7-.3l-3 3a5 5 0 0 0 7 7l2-2',
  arrow: 'M4 12h16m-6-6 6 6-6 6',
  book: 'M12 6Q8 3 2 5v14q6-2 10 1 4-3 10-1V5q-6-2-10 1v14',
  shield: 'M12 2 4 5v6c0 6 5 9 8 11 3-2 8-5 8-11V5zM8 12l3 3 5-6',
  download: 'M12 3v12m-5-5 5 5 5-5M4 16v4h16v-4',
  cloud: 'M6 19h12a5 5 0 0 0 0-10A7 7 0 0 0 4.5 11 4 4 0 0 0 6 19Z',
  chart: 'M4 3h16v18H4zM8 16v-3m4 3V8m4 8v-5',
  info: 'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M12 11v5m0-9v.2',
  check: 'M4 12l5 5L20 6',
  down: 'M5 9l7 7 7-7',
  next: 'M9 5l7 7-7 7',
  swap: 'M3 8h17l-4-4M21 16H4l4 4',
  reset: 'M3 10a9 9 0 1 1 2 8M3 4v6h6',
  menu: 'M3 6h18M3 12h18M3 18h18',
  contents: 'M4 6h.1M4 12h.1M4 18h.1M9 6h11M9 12h11M9 18h11',
  jump: 'M4 5v7h14m-6-6 6 6-6 6M21 5v14',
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
  film: 'M3 4h18v16H3zM7 4v16m10-16v16M3 8h4m-4 4h18M3 16h4M17 8h4m-4 8h4',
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

// Local UI thumbnails, under https://unsplash.com/license
// hydrangea  mits hak  https://unsplash.com/photos/bN2QXeVeF9M
// lisianthus Evelien Van Den Brink  https://unsplash.com/photos/eL4ZMvCojAo
// gypsophila Nik  https://unsplash.com/photos/py8-g41now8
// harbor     Annie Spratt  https://unsplash.com/photos/RM_FNl3va5M
// writer     Teo Zac  https://unsplash.com/photos/66VZOEtJX6Y
// spectrum   Evie S.  https://unsplash.com/photos/kBzQNk9AgOg
// street     Valentin BEAUVAIS  https://unsplash.com/photos/yVUQlyRlJSw
// screen     Lucas van Oort  https://unsplash.com/photos/S62fpxeMFhg
// headphones Jason Leung  https://unsplash.com/photos/Q2RIZtBTtaI
// headset    Birgith Roosipuu  https://unsplash.com/photos/6jMXHpbpL0M
// vinyl      Veli Batuhan Aytaç  https://unsplash.com/photos/p-8ZW6wy1QM
// bouquet Denis Bayer     https://unsplash.com/photos/rY5goDjMA8Y
// studio  Puscas Adryan   https://unsplash.com/photos/eCeWryPRiB4
// penguin TC Photography  https://unsplash.com/photos/F-jITCTk04k
// dawn    Michael Beier   https://unsplash.com/photos/3oZBgFd5JHA
// spring  Spenser Sembrat https://unsplash.com/photos/18az_0EBtH8
// tabby   Tatyana Rubleva https://unsplash.com/photos/7wg0nBg3De8
// nap     Redicul Pict    https://unsplash.com/photos/Wg1NIACGibc
// tracker Andrey Matveev  https://unsplash.com/photos/s204VT6pNxU
export const photo = (file, alt = '') =>
  `<img class="art" loading="lazy" src="/assets/post/ui-pairs/photos/${file}.webp" alt="${alt}" width="64" height="64">`

// Static controls are part of the illustration. Only actual interactions use buttons.
export const key = (text, cls = '') => `<span class="key ${cls}">${text}</span>`
export const button = (text, action, cls = '') =>
  `<button type="button" class="key ${cls}" data-action="${action}">${text}</button>`
export const field = text => row(text, 'field')
export const fileMark = type => `<span class="file-mark ${type.toLowerCase()}">${type}</span>`
export const toggle = on => `<span class="toggle ${on ? 'on' : ''}"></span>`

export const book = {
  title: '如何长话短说',
  pages: 368,
  chapters: [['序', 1], ['写在前面', 86], ['开始之前', 243]]
}

// The ticket farther down the article is for the screening in the first example.
export const screening = {
  film: '上海堡垒',
  time: '23:50',
  initial: 12,
  seat: i => `${Math.floor(i / 8) + 1} 排 ${i % 8 + 1} 座`
}
