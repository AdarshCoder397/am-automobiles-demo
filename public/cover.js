if (location.pathname === '/') {
  const preload = document.createElement('link')
  preload.rel = 'preload'
  preload.as = 'image'
  preload.fetchPriority = 'high'
  preload.imageSrcset = [480, 768, 960, 1600, 2400]
    .map((w) => '/bus-' + w + '.webp ' + w + 'w')
    .join(', ')
  preload.imageSizes = '(max-width:900px) 100vw, 56vw'
  document.head.append(preload)
}
