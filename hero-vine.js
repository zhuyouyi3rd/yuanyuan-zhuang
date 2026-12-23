/* 首页 hero 背景：用欢迎页（sylva）的树藤场景替换原来的等高线。
 * 欢迎页里同一个 sylva/index.html 通过 ?mode=hero 进入“仅场景”模式：
 * 只保留 GL 树藤 + 孢子粒子，隐藏文字、卡片和导航。
 * 启动页还在时不挂载，等点“进入”后再挂——这样树藤的生长动画正好从头开始。 */
(function () {
  'use strict';

  var mounted = false;

  function mount() {
    if (mounted) return;
    var hero = document.querySelector('header.hero');
    if (!hero) return;
    var bg = hero.querySelector('.hero-bg');
    if (!bg) return;
    if (document.querySelector('.gate')) return;

    mounted = true;
    var frame = document.createElement('iframe');
    frame.className = 'hero-vine-frame';
    frame.title = '';
    frame.setAttribute('aria-hidden', 'true');
    frame.setAttribute('tabindex', '-1');
    frame.setAttribute('scrolling', 'no');
    frame.src = 'sylva/index.html?mode=hero&blades=25000&dpr=0.9';
    bg.appendChild(frame);
  }

  var mo = new MutationObserver(mount);
  mo.observe(document.documentElement, { childList: true, subtree: true });

  var tries = 0;
  var timer = setInterval(function () {
    mount();
    if (mounted || ++tries > 600) clearInterval(timer);
  }, 50);

  mount();
})();
