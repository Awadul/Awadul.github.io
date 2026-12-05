const token = import.meta.env.VITE_CLOUDFLARE_ANALYTICS_TOKEN?.trim()

// Cloudflare Web Analytics is cookieless and only needs a public site token.
// It stays disabled locally and for visitors who send Do Not Track.
if (token && import.meta.env.PROD && navigator.doNotTrack !== '1') {
  const script = document.createElement('script')
  script.defer = true
  script.src = 'https://static.cloudflareinsights.com/beacon.min.js'
  script.setAttribute('data-cf-beacon', JSON.stringify({ token }))
  script.dataset.portfolioAnalytics = 'true'
  document.head.appendChild(script)
}
