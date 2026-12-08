// The silent loops load when they come near the screen and play only while they are on it.
(function () {
  if (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches) return;   // the posters stay
  var vids = [].slice.call(document.querySelectorAll('video[data-src]'));
  function start(v) {
    if (!v.getAttribute('src')) v.setAttribute('src', v.getAttribute('data-src'));
    var p = v.play();
    if (p && p.catch) p.catch(function () { /* the poster stays */ });
  }
  if (!('IntersectionObserver' in window)) { vids.forEach(start); return; }
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (e.isIntersecting) start(e.target);
      else if (e.target.getAttribute('src')) e.target.pause();
    });
  }, { rootMargin: '300px 0px' });
  vids.forEach(function (v) { io.observe(v); });
})();

// The tutorial's chapter list seeks its video.
(function () {
  var v = document.getElementById('tutorial');
  if (!v) return;
  [].slice.call(document.querySelectorAll('[data-seek]')).forEach(function (b) {
    b.addEventListener('click', function () {
      v.currentTime = parseFloat(b.getAttribute('data-seek'));
      var p = v.play();
      if (p && p.catch) p.catch(function () { /* the user starts it */ });
      v.scrollIntoView({ behavior: 'smooth', block: 'center' });
    });
  });
})();
