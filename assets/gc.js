/* File: assets/gc.js
   Description: Dodatkowe zdarzenia licznika GoatCounter: rozwiniete pytania FAQ, doczytanie artykulu do konca
                i klikniecie "Porozmawiajmy" w artykule. Bez cookies i bez danych pozwalajacych rozpoznac osobe.
   Created: 2026-12-11
   Version: 1.00
   Change log: 1.00 - pierwsza wersja.
   Author: Grzegorz Szczurowski */
(function () {
  // Licznik laduje sie asynchronicznie, wiec przy braku goatcounter.count probujemy jeszcze przez ok. 10 s.
  // Przy blokadzie reklam licznik sie nie zaladuje i zdarzenie po prostu przepada.
  function send(path, title, tries) {
    var g = window.goatcounter;
    if (g && typeof g.count === "function") { g.count({ path: path, title: title, event: true }); return; }
    if ((tries || 0) < 20) setTimeout(function () { send(path, title, (tries || 0) + 1); }, 500);
  }
  var page = location.pathname.replace(/index\.html$/, "");

  // Rozwiniete pytania FAQ: kazde pytanie liczone raz na wizyte.
  Array.prototype.forEach.call(document.querySelectorAll(".faq details"), function (d) {
    d.addEventListener("toggle", function () {
      if (!d.open || d.getAttribute("data-gc-sent")) return;
      d.setAttribute("data-gc-sent", "1");
      var s = d.querySelector("summary");
      send("faq: " + (s ? s.textContent.trim() : "?"), "Pytanie rozwinięte na " + page);
    });
  });

  // Artykuly: doczytanie do ramki "Porozmawiajmy" i klikniecie w nia.
  var cta = document.querySelector("article .cta-box");
  if (!cta || !/^\/poradniki\/.+/.test(page)) return;
  Array.prototype.forEach.call(cta.querySelectorAll("a"), function (a) {
    a.addEventListener("click", function () { send("porozmawiajmy: " + page, document.title); });
  });
  // Doczytanie: ramka wysunela sie na ekran co najmniej na 40 px (liczone raz na wizyte).
  var check = function () {
    if (cta.getBoundingClientRect().top > window.innerHeight - 40) return;
    window.removeEventListener("scroll", check);
    send("doczytany: " + page, document.title);
  };
  window.addEventListener("scroll", check, { passive: true });
})();
