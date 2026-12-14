const player = document.querySelector('.demo')
const modeButtons = [...document.querySelectorAll('.viewer-modes button')]
const views = {
  comparison: {
    asset: 'assets/demo-comparison',
    codec: 'av01.1.08M.08',
    height: 960,
    description: 'Daytime and nighttime scenes with six camera views, HiGFT-Occ prediction, and SurroundOcc ground truth',
  },
  multiview: {
    asset: 'assets/demo-multiview',
    codec: 'av01.1.05M.08',
    height: 600,
    description: 'Six camera views and their corresponding occupancy predictions above three views of the predicted scene',
  },
}
let currentMode
let startPending
let stopPlayback

function showMode(mode, { retry = false, immediate = false } = {}) {
  if (mode === currentMode && !retry) {
    if (immediate) startPending?.()
    return
  }
  stopPlayback?.()
  currentMode = mode
  const { asset, codec, height, description } = views[mode]
  for (const button of modeButtons) {
    button.setAttribute('aria-pressed', String(button.dataset.view === mode))
  }

  const video = document.createElement('video')
  video.width = 1280
  video.height = height
  video.muted = true
  video.defaultMuted = true
  video.playsInline = true
  video.loop = true
  video.setAttribute('aria-label', description)
  player.replaceChildren(video)

  let observer
  let animation
  stopPlayback = () => {
    observer?.disconnect()
    startPending = null
    if (video.hasAttribute('src')) {
      video.pause()
      video.removeAttribute('src')
      video.load()
    }
    animation?.removeAttribute('src')
  }

  function offerAction(label, action) {
    player.querySelector('.demo-action')?.remove()
    const button = document.createElement('button')
    button.type = 'button'
    button.className = 'demo-action'
    button.textContent = label
    button.setAttribute('aria-label', label + ' animation')
    button.addEventListener('click', () => {
      button.remove()
      modeButtons.find(item => item.dataset.view === mode).focus({ preventScroll: true })
      action()
    }, { once: true })
    player.append(button)
  }

  function useAnimation() {
    if (video.parentNode !== player) return
    const poster = new Image(1280, height)
    poster.alt = description
    poster.src = video.poster
    player.replaceChildren(poster)
    animation = new Image(1280, height)
    animation.alt = ''
    animation.className = 'demo-fallback'
    animation.onload = () => {
      if (poster.parentNode !== player) return
      animation.alt = description
      animation.classList.remove('demo-fallback')
      player.replaceChildren(animation)
    }
    animation.onerror = () => {
      if (poster.parentNode !== player) return
      if (animation.src.endsWith('.avif')) {
        animation.src = asset + '.gif'
        return
      }
      animation.remove()
      offerAction('Retry', () => showMode(mode, { retry: true, immediate: true }))
    }
    player.append(animation)
    animation.src = 'assets/preview-' + mode + '.avif'
  }

  function playVideo() {
    const source = video.src
    video.play().catch(error => {
      if (video.parentNode !== player || video.src !== source) return
      if (error.name === 'NotAllowedError') offerAction('Play', playVideo)
      else playNextSource()
    })
  }

  const sources = []
  if (video.canPlayType(`video/webm; codecs="${codec}"`)) sources.push(asset + '.webm')
  if (video.canPlayType('video/mp4')) sources.push(asset + '.mp4?v=2')

  function playNextSource() {
    if (video.parentNode !== player) return
    if (!sources.length) return useAnimation()
    video.src = sources.shift()
    playVideo()
  }

  function start() {
    if (startPending !== start || video.parentNode !== player) return
    observer?.disconnect()
    startPending = null
    video.poster = asset + '-start.webp'
    video.onerror = playNextSource
    playNextSource()
  }
  startPending = start
  if (!immediate && 'IntersectionObserver' in window) {
    observer = new IntersectionObserver(entries => {
      if (entries.some(entry => entry.isIntersecting)) start()
    }, { rootMargin: '64px 0px' })
    observer.observe(player)
  } else {
    start()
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
    showMode(mode, { immediate: true })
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
