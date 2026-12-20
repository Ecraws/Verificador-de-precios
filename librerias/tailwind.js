/* Reemplazo local de Tailwind: carga el CSS ya compilado y deja el objeto `tailwind` que usa index.html */
window.tailwind = window.tailwind || { config: {} };
(function () {
  var base = document.currentScript.src.replace(/tailwind\.js(\?.*)?$/, "");
  document.write('<link rel="stylesheet" href="' + base + 'tailwind.css">');
})();
