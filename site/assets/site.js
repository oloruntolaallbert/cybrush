// Cybrush: progressive enhancements only. Every page reads fine without this file.
(function () {
  'use strict';

  var ICON_COPY = '<svg class="icon-copy" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15V6a2 2 0 0 1 2-2h8"/></svg>';
  var ICON_DONE = '<svg class="icon-done" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>';

  // One polite live region per page, so screen readers hear "Copied".
  var live = document.createElement('p');
  live.className = 'visually-hidden';
  live.setAttribute('role', 'status');
  live.setAttribute('aria-live', 'polite');
  document.body.appendChild(live);

  function announce(text) {
    live.textContent = '';
    window.setTimeout(function () { live.textContent = text; }, 50);
  }

  function selectText(node) {
    var range = document.createRange();
    range.selectNodeContents(node);
    var sel = window.getSelection();
    sel.removeAllRanges();
    sel.addRange(range);
  }

  function legacyCopy(node) {
    selectText(node);
    var ok = false;
    try { ok = document.execCommand('copy'); } catch (e) { ok = false; }
    return ok;
  }

  // Copy buttons: added to the bar above every code block.
  var blocks = document.querySelectorAll('.code');
  Array.prototype.forEach.call(blocks, function (block) {
    var bar = block.querySelector('.code__bar');
    var code = block.querySelector('pre code');
    if (!bar || !code) return;

    var label = (bar.textContent || 'code').trim();
    var btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'copy';
    btn.setAttribute('aria-label', 'Copy the ' + label + ' to the clipboard');
    btn.innerHTML = ICON_COPY + ICON_DONE + '<span class="copy__text">Copy</span>';
    bar.appendChild(btn);

    var text = btn.querySelector('.copy__text');
    var timer = null;

    function show(state, words) {
      btn.setAttribute('data-state', state);
      text.textContent = words;
      window.clearTimeout(timer);
      timer = window.setTimeout(function () {
        btn.removeAttribute('data-state');
        text.textContent = 'Copy';
      }, 2000);
    }

    btn.addEventListener('click', function () {
      var value = code.textContent;
      function done() { show('done', 'Copied'); announce(label + ' copied to the clipboard.'); }
      function fail() {
        if (legacyCopy(code)) { done(); return; }
        selectText(code);
        show('manual', 'Selected');
        announce('Copy was blocked. The ' + label + ' is selected: press Ctrl+C, or Cmd+C on a Mac.');
      }
      if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard.writeText(value).then(done, fail);
      } else {
        fail();
      }
    });

    // Let keyboard users scroll a long line.
    var pre = block.querySelector('pre');
    if (pre && pre.scrollWidth > pre.clientWidth + 1) {
      pre.setAttribute('tabindex', '0');
      pre.setAttribute('aria-label', label + ', scrolls sideways');
    }
  });

  // Tables: when a table is wider than its frame, make the frame focusable and show the hint.
  function markTables() {
    var wraps = document.querySelectorAll('.table-wrap');
    Array.prototype.forEach.call(wraps, function (wrap) {
      var scrollable = wrap.scrollWidth > wrap.clientWidth + 1;
      wrap.classList.toggle('is-scrollable', scrollable);
      if (scrollable) {
        wrap.setAttribute('tabindex', '0');
      } else {
        wrap.removeAttribute('tabindex');
      }
    });
  }
  markTables();
  var resizeTimer = null;
  window.addEventListener('resize', function () {
    window.clearTimeout(resizeTimer);
    resizeTimer = window.setTimeout(markTables, 150);
  });

  // 404: show the address that was asked for.
  var asked = document.querySelector('[data-requested-path]');
  if (asked) {
    asked.textContent = window.location.pathname || '/';
  }
})();
