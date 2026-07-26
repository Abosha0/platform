(function () {
  if (document.querySelector('.bg-ornaments')) return;

  const icons = ['💻', '📚', '🧠', '📝', '📊', '⚡', '🎯', '🧮', '📈', '✨', '⌨️', '🖥️', '🧩', '�'];
  const layer = document.createElement('div');
  layer.className = 'bg-ornaments';
  layer.setAttribute('aria-hidden', 'true');

  icons.forEach((icon, index) => {
    const el = document.createElement('span');
    el.className = 'floating-icon';
    el.textContent = icon;
    const left = 6 + (index % 7) * 12;
    const top = 8 + (index % 5) * 16;
    const duration = 14 + (index % 4) * 2;
    const delay = index * 0.12;
    el.style.left = `${Math.min(left, 90)}%`;
    el.style.top = `${Math.min(top, 88)}%`;
    el.style.setProperty('--float-duration', `${duration}s`);
    el.style.animationDelay = `${delay}s`;
    el.style.fontSize = `${1 + (index % 3) * 0.2}rem`;
    el.style.opacity = `${0.12 + (index % 3) * 0.03}`;
    layer.appendChild(el);
  });

  document.body.insertBefore(layer, document.body.firstChild);
})();
