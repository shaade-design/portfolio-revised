// Blinking favicon: swaps between two static icons every few seconds.
// Skipped for visitors who prefer reduced motion; the static icons in <head> stay as the fallback.
(function () {
  try {
    if (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    var files = { open: 'favicon-blink-open.png', closed: 'favicon-blink-closed.png' };
    var data = {}, link = null;

    // Turn each PNG into a data URL so the tab never has to fetch a file mid-blink.
    function toData(src, cb) {
      var img = new Image();
      img.onload = function () {
        var c = document.createElement('canvas'); c.width = 64; c.height = 64;
        c.getContext('2d').drawImage(img, 0, 0, 64, 64);
        cb(c.toDataURL('image/png'));
      };
      img.onerror = function () { cb(null); };
      img.src = src;
    }

    // Chrome only repaints the tab icon reliably when the <link> element itself is replaced.
    function show(which) {
      var next = document.createElement('link');
      next.rel = 'icon'; next.type = 'image/png'; next.href = data[which];
      document.querySelectorAll('link[rel~="icon"]').forEach(function (l) { l.parentNode.removeChild(l); });
      document.head.appendChild(next);
      link = next;
    }

    function blink(done) {
      show('closed');
      setTimeout(function () { show('open'); done && done(); }, 220);
    }
    function loop() {
      setTimeout(function () {
        if (document.hidden) return loop();
        blink(function () {
          if (Math.random() < 0.25) setTimeout(blink, 420); // occasional double blink
          loop();
        });
      }, 3000 + Math.random() * 2500);
    }

    toData(files.open, function (o) {
      toData(files.closed, function (c) {
        if (!o || !c) return;
        data.open = o; data.closed = c;
        loop();
      });
    });
  } catch (e) {}
})();
