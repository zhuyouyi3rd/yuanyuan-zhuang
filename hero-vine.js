/* 整页固定树藤背景：用欢迎页（sylva）的 GL 场景替换原来的等高线。
 * 欢迎页里同一个 sylva/index.html 通过 ?mode=hero 进入“仅场景”模式：
 * 只保留 GL 树藤 + 孢子粒子，并额外补两株（总共 4 株），隐藏文字、卡片和导航。
 * 启动页还在时不挂载，等点“进入”后再挂——这样树藤的生长动画正好从头开始。
 * 内容盖在固定背景之上，指针位置由本脚本转发给 iframe，让鼠标粒子/视差继续生效。 */
(function () {
  'use strict';

  var mounted = false;

  function mount() {
    if (mounted) return;
    var gate = document.querySelector('.gate');
    /* 点“进入”后 gate 会先挂上 leaving 再淡出，提前挂载背景，淡出结束树藤已经在长了 */
    if (gate && !gate.classList.contains('leaving')) return;
    if (!document.body) return;
    mounted = true;

    var wrap = document.createElement('div');
    wrap.id = 'vine-bg';
    wrap.setAttribute('aria-hidden', 'true');

    var frame = document.createElement('iframe');
    frame.className = 'hero-vine-frame';
    frame.title = '';
    frame.setAttribute('aria-hidden', 'true');
    frame.setAttribute('tabindex', '-1');
    frame.setAttribute('scrolling', 'no');
    frame.src = 'sylva/index.html?mode=hero&blades=25000&dpr=0.9';

    var scrim = document.createElement('div');
    scrim.className = 'vine-scrim';

    wrap.appendChild(frame);
    wrap.appendChild(scrim);
    document.body.insertBefore(wrap, document.body.firstChild);

    /* 内容在 iframe 上面，指针事件到不了 iframe；这里把视口坐标转发进去 */
    function send(msg) {
      var w = frame.contentWindow;
      if (w) w.postMessage(msg, '*');
    }
    var last = { type: 'vine:pointer', x: 0, y: 0, w: 1, h: 1, has: false };
    window.addEventListener('pointermove', function (e) {
      last = {
        type: 'vine:pointer',
        x: e.clientX,
        y: e.clientY,
        w: window.innerWidth,
        h: window.innerHeight,
        has: true
      };
      send(last);
    }, { passive: true });
    window.addEventListener('blur', function () {
      send({ type: 'vine:pointerout' });
    });
    document.documentElement.addEventListener('mouseleave', function () {
      send({ type: 'vine:pointerout' });
    });
    frame.addEventListener('load', function () {
      if (last.has) send(last);
    });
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
