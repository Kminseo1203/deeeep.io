// ==UserScript==
// @name         Deeeep.io 근접 음성
// @version      1.0
// @match        *://deeeep.io/*
// @match        *://*.deeeep.io/*
// @run-at       document-start
// @grant        none
// @inject-into  page
// ==/UserScript==
(() => {
  const s = document.createElement('script');
  s.src = 'https://kminseo1203.github.io/deeeep.io/v.js';
  (document.head || document.documentElement).append(s);
})();
