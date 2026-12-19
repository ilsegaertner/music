// The theme chosen with the switch, set before the page is drawn so it
// doesn't flash the other one. Loaded from partials/head.html, ahead of the
// stylesheets; the switch itself is src/ui/theme.js.
try {
  var t = localStorage.getItem("theme");
  if (t === "light" || t === "dark") document.documentElement.dataset.theme = t;
} catch (e) {}

