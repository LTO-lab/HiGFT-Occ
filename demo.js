const player = document.querySelector('.demo')
const modeButtons = [...document.querySelectorAll('.viewer-modes button')]
const views = {
  comparison: {
    asset: 'assets/demo-comparison',
    height: 960,
    description: 'Daytime and nighttime scenes with six camera views, HiGFT-Occ prediction, and SurroundOcc ground truth',
  },
  multiview: {
    asset: 'assets/demo-multiview',
    height: 600,
    description: 'Daytime and nighttime scenes with six camera images and camera-aligned predictions above Gaussian ellipsoids and two semantic occupancy views',
  },
}
let currentMode

function showMode(mode, retry = false) {
  if (mode === currentMode && !retry) return
  currentMode = mode
  const { asset, height, description } = views[mode]
  for (const button of modeButtons) {
    button.setAttribute('aria-pressed', String(button.dataset.view === mode))
  }

  const poster = new Image(1280, height)
  poster.alt = description
  poster.src = asset + '-poster.webp'
  const feedback = document.createElement('div')
  feedback.className = 'demo-feedback'
  const message = document.createElement('span')
  message.setAttribute('role', 'status')
  message.textContent = 'Loading animation…'
  feedback.append(message)
  player.replaceChildren(poster, feedback)
  player.id = 'player'

  const animation = new Image(1280, height)
  animation.alt = description
  animation.onload = () => {
    if (poster.parentNode === player) player.replaceChildren(animation)
  }
  animation.onerror = () => {
    if (poster.parentNode !== player) return
    if (animation.src.endsWith('.webp')) {
      animation.src = asset + '.gif'
      return
    }
    message.textContent = 'The animation could not be loaded.'
    const retryButton = document.createElement('button')
    retryButton.type = 'button'
    retryButton.textContent = 'Retry'
    retryButton.addEventListener('click', () => {
      modeButtons.find(button => button.dataset.view === mode).focus({ preventScroll: true })
      showMode(mode, true)
    })
    feedback.append(retryButton)
  }
  animation.src = asset + '.webp'
}

function readLocation() {
  const url = new URL(window.location.href)
  const fragmentView = new URLSearchParams(url.hash.slice(1)).get('view')
  const mode = fragmentView || url.searchParams.get('view')
  showMode(mode === 'multiview' ? 'multiview' : 'comparison')
}

for (const button of modeButtons) {
  button.addEventListener('click', () => {
    const mode = button.dataset.view
    showMode(mode)
    const url = new URL(window.location.href)
    if (url.protocol === 'file:') {
      // File URLs allow same-document fragment changes across browsers.
      url.hash = 'view=' + mode
    } else {
      if (url.hash.startsWith('#view=')) url.hash = ''
      url.searchParams.set('view', mode)
    }
    window.history.replaceState(window.history.state, '', url)
  })
}
readLocation()
window.addEventListener('popstate', readLocation)
window.addEventListener('hashchange', readLocation)
