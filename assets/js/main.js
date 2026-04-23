// 全站交互脚本：手机端导航、FAQ 折叠、视频播放逻辑
(() => {
  // 手机端导航
  const toggle = document.querySelector('[data-nav-toggle]');
  const menu = document.querySelector('[data-nav-menu]');
  if (toggle && menu) {
    toggle.addEventListener('click', () => {
      const expanded = toggle.getAttribute('aria-expanded') === 'true';
      toggle.setAttribute('aria-expanded', String(!expanded));
      menu.classList.toggle('open');
    });
  }

  // FAQ 折叠
  document.querySelectorAll('.faq-question').forEach((btn) => {
    btn.addEventListener('click', () => {
      btn.parentElement.classList.toggle('open');
    });
  });

  // 视频播放逻辑：优先加载本地视频，未找到时保留封面并提示
  document.querySelectorAll('[data-video-shell]').forEach((shell) => {
    const playBtn = shell.querySelector('[data-video-play]');
    if (!playBtn) return;
    playBtn.addEventListener('click', () => {
      const videoSrc = shell.getAttribute('data-video-src');
      if (!videoSrc) return;
      const video = document.createElement('video');
      video.controls = true;
      video.autoplay = true;
      video.playsInline = true;
      video.preload = 'metadata';
      video.src = videoSrc;
      video.style.width = '100%';
      video.style.display = 'block';
      video.style.borderRadius = '16px';
      shell.innerHTML = '';
      shell.appendChild(video);
      video.addEventListener('error', () => {
        shell.innerHTML = '<p style="padding:20px">Video placeholder ready. Please replace with your local MP4 file.</p>';
      });
    });
  });
})();
