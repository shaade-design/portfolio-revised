// Blinking favicon: swaps between two static icons every few seconds.
// Skipped for visitors who prefer reduced motion; the static icons in <head> stay as the fallback.
(function () {
  try {
    if (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    // Resolve the icons next to this script, so pages in subfolders (lab/, lab/colony/) find them too.
    var base = (document.currentScript && document.currentScript.src) ? document.currentScript.src.replace(/[^\/]*$/, '') : '';
    var files = { open: base + 'favicon-blink-open.png', closed: base + 'favicon-blink-closed.png' };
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
      setTimeout(function () { show('open'); done && done(); }, 260);
    }
    // Obnoxious mode: a blink every 1 to 2 seconds, and most of them come in twos or threes.
    function loop() {
      setTimeout(function () {
        if (document.hidden) return loop();
        blink(function () {
          var r = Math.random();
          if (r < 0.6) {
            setTimeout(function () {
              blink(function () {
                if (r < 0.2) setTimeout(blink, 260);
              });
            }, 260);
          }
          loop();
        });
      }, 1000 + Math.random() * 1000);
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
