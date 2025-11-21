// plugins/meta-pixel.client.ts
export default defineNuxtPlugin((nuxtApp) => {
  if (process.server) return

  if ((window as any).fbq) {
    return
  }

  ;(function (f: any, b: any, e: any, v: any, n?: any, t?: any, s?: any) {
    if (f.fbq) return
    n = f.fbq = function () {
      n!.callMethod
        ? n!.callMethod.apply(n, arguments)
        : n!.queue.push(arguments)
    }
    if (!f._fbq) f._fbq = n
    ;(n as any).push = (n as any)
    ;(n as any).loaded = true
    ;(n as any).version = '2.0'
    ;(n as any).queue = []
    t = b.createElement(e)
    t.async = true
    t.src = 'https://connect.facebook.net/en_US/fbevents.js'
    s = b.getElementsByTagName(e)[0]
    s.parentNode.insertBefore(t, s)
  })(window, document, 'script')

  ;(window as any).fbq('init', '2280218575760192')
  ;(window as any).fbq('track', 'PageView')

  nuxtApp.hook('page:finish', () => {
    ;(window as any).fbq && (window as any).fbq('track', 'PageView')
  })
})
