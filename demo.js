function loadAnimation(frame) {
  const poster = frame.querySelector('img')
  const asset = frame.dataset.animation
  const feedback = document.createElement('div')
  feedback.className = 'demo-feedback'
  const message = document.createElement('span')
  message.setAttribute('role', 'status')
  feedback.append(message)
  frame.append(feedback)

  function start() {
    message.textContent = 'Loading animation...'
    const animation = new Image(Number(poster.getAttribute('width')), Number(poster.getAttribute('height')))
    animation.alt = poster.alt
    animation.onload = () => {
      poster.replaceWith(animation)
      feedback.remove()
    }
    animation.onerror = () => {
      if (animation.src.endsWith('.webp')) {
        animation.src = asset + '.gif'
        return
      }
      message.textContent = 'The animation could not be loaded.'
      const retry = document.createElement('button')
      retry.type = 'button'
      retry.textContent = 'Retry'
      retry.addEventListener('click', () => {
        retry.remove()
        start()
      })
      feedback.append(retry)
    }
    animation.src = asset + '.webp'
  }
  start()
}

const url = new URL(window.location.href)
const legacyHashView = new URLSearchParams(url.hash.slice(1)).get('view')
const view = legacyHashView || url.searchParams.get('view')
if ((!url.hash || url.hash === '#demo' || legacyHashView) && (view === 'comparison' || view === 'multiview')) {
  window.history.replaceState(window.history.state, '', '#' + view)
  document.getElementById(view).scrollIntoView()
}

const frames = document.querySelectorAll('.demo[data-animation]')
if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (entry.intersectionRatio >= 0.1) {
        observer.unobserve(entry.target)
        loadAnimation(entry.target)
      }
    }
  }, { threshold: 0.1 })
  frames.forEach(frame => observer.observe(frame))
} else {
  frames.forEach(loadAnimation)
}
