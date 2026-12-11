// LIFE GAUGE — メニューと質問の窓
(function () {
  var menu = document.getElementById('menu');
  var openBtn = document.getElementById('menuOpen');
  var closeBtn = document.getElementById('menuClose');
  function setMenu(open) {
    if (!menu) return;
    menu.hidden = !open;
    openBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
    document.body.style.overflow = open ? 'hidden' : '';
    (open ? closeBtn : openBtn).focus();
  }
  if (openBtn) openBtn.addEventListener('click', function () { setMenu(true); });
  if (closeBtn) closeBtn.addEventListener('click', function () { setMenu(false); });

  var chat = document.getElementById('chat');
  var chatOpen = document.getElementById('chatOpen');
  var chatClose = document.getElementById('chatClose');
  var ans = document.getElementById('chatAns');
  function setChat(open) {
    if (!chat) return;
    chat.hidden = !open;
    chatOpen.setAttribute('aria-expanded', open ? 'true' : 'false');
  }
  if (chatOpen) chatOpen.addEventListener('click', function () { setChat(chat.hidden); });
  if (chatClose) chatClose.addEventListener('click', function () { setChat(false); chatOpen.focus(); });
  var qs = document.querySelectorAll('.chat .q');
  Array.prototype.forEach.call(qs, function (q) {
    q.addEventListener('click', function () {
      Array.prototype.forEach.call(qs, function (o) { o.setAttribute('aria-pressed', o === q ? 'true' : 'false'); });
      ans.textContent = q.getAttribute('data-a');
      ans.hidden = false;
      if (window.gtag) gtag('event', 'chat_question', { question: q.textContent.trim() });
    });
  });
  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Escape') return;
    if (menu && !menu.hidden) setMenu(false);
    else if (chat && !chat.hidden) { setChat(false); chatOpen.focus(); }
  });
})();
