// 언어 전환 (일본어 · 한국어 · 영어, 기본 한국어). HTML에는 한국어 문구가 들어 있고, 다른 언어는 messages.js에서 바꿔 끼운다.
(function () {
  'use strict';
  var KEY = 'showcase-portfolio-lang', ORDER = ['ja', 'ko', 'en'], DEFAULT = 'ko';
  function pick() {
    var q = (location.search.match(/[?&]lang=(ja|ko|en)\b/) || [])[1];
    if (q) return q;
    try { var s = localStorage.getItem(KEY); if (ORDER.indexOf(s) >= 0) return s; } catch (e) {}
    return DEFAULT;
  }
  function apply(lang) {
    var dict = (window.MESSAGES || {})[lang] || {};
    document.documentElement.lang = lang;
    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      var k = el.getAttribute('data-i18n');
      if (!el.hasAttribute('data-ko')) el.setAttribute('data-ko', el.innerHTML);
      el.innerHTML = lang === 'ko' || dict[k] == null ? el.getAttribute('data-ko') : dict[k];
    });
    var t = document.documentElement.getAttribute('data-title-key');
    if (t && dict[t]) document.title = dict[t]; else if (lang === 'ko' && document.documentElement.getAttribute('data-title-ko')) document.title = document.documentElement.getAttribute('data-title-ko');
    document.querySelectorAll('.lang-btn').forEach(function (b) { b.classList.toggle('active', b.getAttribute('data-lang') === lang); });
    try { localStorage.setItem(KEY, lang); } catch (e) {}
  }
  document.addEventListener('DOMContentLoaded', function () {
    document.querySelectorAll('.lang-btn').forEach(function (b) {
      b.addEventListener('click', function () { apply(b.getAttribute('data-lang')); });
    });
    apply(pick());
  });
})();
