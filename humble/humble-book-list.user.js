// ==UserScript==
// @name         Humble Book List Copy Button
// @namespace    skydive-local
// @version      1.0
// @description  Copy book titles from Humble Bundle book pages
// @homepageURL  https://github.com/SandeepSAulakh/MyRandomScripts
// @updateURL    https://raw.githubusercontent.com/SandeepSAulakh/MyRandomScripts/main/humble/humble-book-list.user.js
// @downloadURL  https://raw.githubusercontent.com/SandeepSAulakh/MyRandomScripts/main/humble/humble-book-list.user.js
// @match        https://www.humblebundle.com/books/*
// @match        https://humblebundle.com/books/*
// @grant        GM_setClipboard
// @run-at       document-idle
// ==/UserScript==

'use strict';
const button = document.createElement('button');
button.id = 'skydive-humble-copy';
button.type = 'button';
button.textContent = 'Copy book list';
button.title = 'Copy the titles on this Humble Bundle book page';
Object.assign(button.style, {position: 'fixed', right: '20px', bottom: '20px', zIndex: '2147483647', background: '#7142d9', color: 'white', border: '1px solid white', borderRadius: '6px', padding: '9px 12px', font: 'bold 14px sans-serif', cursor: 'pointer', boxShadow: '0 2px 8px #0008'});
button.addEventListener('click', () => { const titles = [...new Set(Array.from(document.querySelectorAll('div.line-clamp-2.font-extrabold'), el => el.textContent.trim()).filter(Boolean))]; if (!titles.length) { button.textContent = 'No books found'; } else { try { GM_setClipboard(titles.map((title, i) => `${i + 1}. ${title}`).join('\n'), 'text'); button.textContent = `Copied ${titles.length} books`; } catch (error) { button.textContent = 'Copy failed'; } } setTimeout(() => { button.textContent = 'Copy book list'; }, 3000); });
if (!document.getElementById(button.id)) document.body.appendChild(button);
