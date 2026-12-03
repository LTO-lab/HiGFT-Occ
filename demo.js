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
    description: 'Six camera views and their corresponding occupancy predictions above three views of the predicted scene',
  },
}
let currentMode
let observer

function showMode(mode, retry = false) {
  if (mode === currentMode && !retry) return
  currentMode = mode
  observer?.disconnect()
  const { asset, height, description } = views[mode]
  for (const button of modeButtons) {
    button.setAttribute('aria-pressed', String(button.dataset.view === mode))
  }

  const poster = new Image(1280, height)
  poster.alt = description
  poster.src = asset + '-poster.webp'
  player.replaceChildren(poster)
  player.id = 'player'

  function loadAnimation() {
    if (poster.parentNode !== player) return
    const feedback = document.createElement('div')
    feedback.className = 'demo-feedback'
    const message = document.createElement('span')
    message.setAttribute('role', 'status')
    message.textContent = 'Loading animation...'
    feedback.append(message)
    player.append(feedback)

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

  if ('IntersectionObserver' in window) {
    observer = new IntersectionObserver(([entry], activeObserver) => {
      if (entry.isIntersecting) {
        activeObserver.disconnect()
        loadAnimation()
      }
    }, { rootMargin: '80px 0px' })
    observer.observe(player)
  } else {
    loadAnimation()
  }
}

function readLocation() {
  const url = new URL(window.location.href)
  const hash = url.hash.slice(1)
  const hashMode = hash === 'comparison' || hash === 'multiview'
    ? hash
    : new URLSearchParams(hash).get('view')
  const mode = hashMode || url.searchParams.get('view')
  showMode(mode === 'multiview' ? 'multiview' : 'comparison')
  if (hash === 'demo' || hashMode || (!hash && (mode === 'comparison' || mode === 'multiview'))) {
    document.getElementById('demo').scrollIntoView()
  }
}

for (const button of modeButtons) {
  button.addEventListener('click', () => {
    const mode = button.dataset.view
    showMode(mode)
    const url = new URL(window.location.href)
    if (url.protocol === 'file:') {
      url.hash = 'view=' + mode
    } else {
      url.searchParams.set('view', mode)
      url.hash = 'demo'
    }
    window.history.replaceState(window.history.state, '', url)
  })
}
readLocation()
window.addEventListener('popstate', readLocation)
window.addEventListener('hashchange', readLocation)
