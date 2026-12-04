// L'adresse du portfolio est sensible à la casse : /portfolio/... (minuscules) est renvoyé vers /Portfolio/...
(function () {
  var reste = /^\/portfolio(\/.*)?$/i.exec(location.pathname);
  if (reste && location.pathname.indexOf("/Portfolio") !== 0) {
    location.replace("/Portfolio" + (reste[1] || "/") + location.search + location.hash);
  }
})();
