const player = document.querySelector('#player')
const webpSource = document.querySelector('#player-webp')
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
let currentMode = 'comparison'

function updatePlayer() {
  const { asset, height, description } = views[currentMode]
  for (const button of modeButtons) {
    button.setAttribute('aria-pressed', String(button.dataset.view === currentMode))
  }
  player.alt = description
  player.height = height
  if (webpSource.getAttribute('srcset') !== asset + '.webp') {
    webpSource.setAttribute('srcset', asset + '.webp')
  }
  if (player.getAttribute('src') !== asset + '.gif') {
    player.setAttribute('src', asset + '.gif')
  }
}

for (const button of modeButtons) {
  button.addEventListener('click', () => {
    currentMode = button.dataset.view
    updatePlayer()
  })
}
window.addEventListener('pageshow', updatePlayer)
