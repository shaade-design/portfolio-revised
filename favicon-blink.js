// Blinking favicon: swaps between two static icons every few seconds.
// Skipped for visitors who prefer reduced motion; the static icons in <head> stay as the fallback.
(function () {
  try {
    if (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    var open = 'favicon-blink-open.png', closed = 'favicon-blink-closed.png';
    var old = document.querySelectorAll('link[rel~="icon"]');
    var link = document.createElement('link');
    link.rel = 'icon'; link.type = 'image/png'; link.sizes = '64x64'; link.href = open;
    old.forEach(function (l) { l.parentNode.removeChild(l); });
    document.head.appendChild(link);
    function set(href) { link.href = href; }
    function blink(done) { set(closed); setTimeout(function () { set(open); done && done(); }, 140); }
    function loop() {
      setTimeout(function () {
        if (document.hidden) return loop();
        blink(function () {
          if (Math.random() < 0.25) setTimeout(blink, 180); // occasional double blink
          loop();
        });
      }, 3000 + Math.random() * 2500);
    }
    loop();
  } catch (e) {}
})();
