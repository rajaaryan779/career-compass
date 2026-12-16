/* Runs in <head> before the page draws: on a first visit, keep the page hidden behind the maroon splash colour
   until onboard.js shows the splash, so the home page never flashes first. Safety: unhide after 8 seconds whatever happens. */
(function () {
  try { if (localStorage.getItem('cc_seen_splash') === '1') return; } catch (e) { return; }
  var h = document.documentElement;
  h.classList.add('ccf-pending');
  setTimeout(function () { h.classList.remove('ccf-pending'); }, 8000);
})();
