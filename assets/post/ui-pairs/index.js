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
