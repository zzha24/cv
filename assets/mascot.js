// 米菲贴纸：由 JS 注入，避免在多个页面重复写 img 路径。
// 纯装饰：aria-hidden，动画在 CSS 里，prefers-reduced-motion 下自动停止。
(function () {
  const script = document.currentScript;
  const base = new URL('.', script.src).href; // .../assets/
  const MAP = { balloon: 'miffy-balloon', teddy: 'miffy-teddy', flowers: 'miffy-flowers' };

  document.querySelectorAll('[data-miffy]').forEach(function (el) {
    const name = MAP[el.dataset.miffy] || MAP.balloon;
    const img = document.createElement('img');
    img.src = base + 'miffy/' + name + '.png';
    img.alt = '';
    img.width = 256;
    img.height = 256;
    img.loading = 'lazy';
    img.decoding = 'async';
    el.appendChild(img);
    el.setAttribute('aria-hidden', 'true');
  });
})();
