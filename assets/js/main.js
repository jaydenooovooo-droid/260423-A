// 全站交互脚本：手机端导航、FAQ 折叠、视频播放逻辑
(function () {
  // 手机端导航
  const navToggle = document.querySelector('[data-nav-toggle]');
  const navMenu = document.querySelector('[data-nav-menu]');
  if (navToggle && navMenu) {
    navToggle.addEventListener('click', () => {
      const expanded = navToggle.getAttribute('aria-expanded') === 'true';
      navToggle.setAttribute('aria-expanded', String(!expanded));
      navMenu.classList.toggle('open');
    });
  }

  // FAQ 折叠
  document.querySelectorAll('.faq-item').forEach((item) => {
    const q = item.querySelector('.faq-q');
    if (!q) return;
    q.addEventListener('click', () => item.classList.toggle('open'));
  });

  // 首页视频播放逻辑（占位封面 + 点击后加载本地视频）
  const btn = document.querySelector('[data-video-play]');
  const holder = document.querySelector('[data-video-holder]');
  if (btn && holder) {
    btn.addEventListener('click', () => {
      const src = holder.getAttribute('data-video-src');
      const poster = holder.getAttribute('data-video-poster');
      holder.innerHTML = `<video controls playsinline preload="metadata" poster="${poster}"><source src="${src}" type="video/mp4">Your browser does not support video playback.</video>`;
    });
  }
})();
