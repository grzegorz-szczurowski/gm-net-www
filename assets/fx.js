/* File: assets/fx.js
   Description: Efekty strony GM-NET: cien naglowka po przewinieciu i pojawianie sie blokow przy przewijaniu.
   Created: 2026-12-11
   Version: 1.00
   Change log: 1.00 - pierwsza wersja.
   Author: Grzegorz Szczurowski */
(function () {
  var header = document.querySelector("header");
  if (header) {
    var onScroll = function () { header.classList.toggle("scrolled", window.scrollY > 8); };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
  }
  if (!("IntersectionObserver" in window) || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  var sel = ".sec-head, .card, .ex, .step, .fact, .panel, .art, .faq details, .pr-ceny > div, .cmp-wrap, .tl, .about .portrait, .contact .vcard, ul.zasady, .cta-box, .strip, .doc main h2";
  var items = Array.prototype.slice.call(document.querySelectorAll(sel)).filter(function (el) { return !el.closest(".hero, header, footer"); });
  if (!items.length) return;
  document.documentElement.classList.add("fx");
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (!e.isIntersecting) return;
      var t = e.target;
      t.classList.add("in");
      io.unobserve(t);
      setTimeout(function () { t.classList.remove("rv", "in"); t.style.removeProperty("--d"); }, 1200);
    });
  }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
  items.forEach(function (el) {
    var sib = el.parentNode ? Array.prototype.indexOf.call(el.parentNode.children, el) : 0;
    el.style.setProperty("--d", Math.min(sib, 5) * 0.07 + "s");
    el.classList.add("rv");
    io.observe(el);
  });
})();
