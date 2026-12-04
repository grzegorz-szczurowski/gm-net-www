/* Ochrona przed robotami zbierającymi adresy: telefon i e-mail nie występują w kodzie strony
   jawnym tekstem, tylko w postaci zakodowanej, i są składane w przeglądarce. */
(function () {
  var d = function (s) { return decodeURIComponent(escape(atob(s))).split('').reverse().join(''); };
  var K = { tel: 'NTc3MzA0MzY2ODQr', telD: 'NTc3IDMwNCAzNjYgODQr', mail: 'bHAudGVuLW1nQGlrc3dvcnV6Y3pzLnpyb2dlenJn' };
  document.querySelectorAll('[data-c]').forEach(function (a) {
    if (a.getAttribute('data-c') === 'vcf') {
      var vcf = ['BEGIN:VCARD', 'VERSION:3.0', 'N:Szczurowski;Grzegorz;;;', 'FN:Grzegorz Szczurowski', 'ORG:GM-NET',
        'TEL;TYPE=CELL:' + d(K.tel), 'EMAIL:' + d(K.mail), 'URL:https://www.gm-net.pl/', 'END:VCARD'].join('\r\n');
      a.setAttribute('href', 'data:text/vcard;charset=utf-8,' + encodeURIComponent(vcf));
      a.setAttribute('download', 'grzegorz-szczurowski-gm-net.vcf');
      return;
    }
    var isTel = a.getAttribute('data-c') === 'tel';
    var href = isTel ? 'tel:' + d(K.tel) : 'mailto:' + d(K.mail);
    var shown = isTel ? d(K.telD) : d(K.mail);
    a.setAttribute('href', href);
    var v = a.querySelector('.v');
    if (v) { v.textContent = shown; }
    else if (a.getAttribute('data-fixed')) { a.textContent = a.getAttribute('data-fixed'); }
    else { a.textContent = (a.getAttribute('data-pre') || '') + shown; }
  });
})();
