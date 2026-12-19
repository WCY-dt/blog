import { icon } from './elements.js'
import { content, hierarchy, layout } from './examples.js'
import { color, text, surfaces, imagery } from './visuals.js'
import { interactive } from './interactions.js'

const examples = { ...content, ...hierarchy, ...layout, ...color, ...text, ...surfaces, ...imagery, ...interactive }

for (const pair of document.querySelectorAll('.ui-pair')) {
  const render = examples[pair.dataset.example]
  const caption = pair.querySelector('figcaption')
  const stages = pair.querySelectorAll('.stage')
  function reset() {
    stages.forEach(stage => {
      const improved = stage.parentElement.classList.contains('after')
      const sample = document.createElement('div')
      sample.className = 'sample'
      stage.replaceChildren(sample)
      // A fresh sample discards the previous controls and their event handlers.
      const markup = render(improved, sample)
      if (markup) sample.innerHTML = markup
    })
  }

  pair.querySelector('.before b').insertAdjacentHTML('afterbegin', icon('close', 15))
  pair.querySelector('.after b').insertAdjacentHTML('afterbegin', icon('check', 15))
  reset()
  if (render === layout.workspace) {
    // The two viewports show the same folder, including filters and sort order.
    pair.addEventListener('change', event => {
      const type = event.target.value
      for (const select of pair.querySelectorAll('select')) select.value = type
      for (const entry of pair.querySelectorAll('.entry')) {
        entry.hidden = !!type && entry.querySelector('.file-mark').textContent !== type
      }
    })
    pair.addEventListener('click', event => {
      if (!event.target.closest('.tools button')) return
      for (const drive of pair.querySelectorAll('.drive')) {
        const ascending = drive.classList.toggle('ascending')
        drive.querySelector('button').setAttribute('aria-label', ascending ? '按修改时间降序排列' : '按修改时间升序排列')
        const rows = drive.querySelector('.entries')
        rows.replaceChildren(...Array.from(rows.children).reverse())
      }
    })
  }
  if (render === hierarchy.numbers) {
    // Keep the choice identical so only the numbering differs.
    pair.addEventListener('change', event => {
      for (const input of pair.querySelectorAll('input[type=radio]')) {
        if (input.value === event.target.value) input.checked = true
      }
    })
  }
  if (!caption) continue
  caption.hidden = false
  if (caption.querySelector('input') || render === interactive.links) continue

  if (render === interactive.empty) {
    // Select the same scenario on both sides before comparing the two outcomes.
    pair.addEventListener('change', event => {
      const other = [...pair.querySelectorAll('select')].find(select => select !== event.target)
      other.value = event.target.value
      other.dispatchEvent(new Event('change', { bubbles: false }))
    })
  }

  const resetButton = document.createElement('button')
  resetButton.type = 'button'
  resetButton.className = 'key quiet'
  resetButton.innerHTML = icon('reset', 14) + '重置'
  resetButton.addEventListener('click', reset)
  caption.append(resetButton)
}
