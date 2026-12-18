// 背景写真。pos は鳥が切れないようにするための表示位置
const PHOTOS = [
  { src: 'images/redstart-female.jpg', pos: '26% 30%' },
  { src: 'images/flycatcher.jpg',      pos: '44% 40%' },
  { src: 'images/redstart-male.jpg',   pos: '52% 55%' },
  { src: 'images/pochard.jpg',         pos: '40% 50%' },
  { src: 'images/tit.jpg',             pos: '50% 25%' },
];

const $ = (id) => document.getElementById(id);
const body = document.body;

// 最初の1枚は常にジョウビタキのメス（PHOTOSの先頭）
let index = 0;

/* ---------- スライドショー ---------- */
const FIRST_MS = 15000; // 最初の1枚の表示時間
const NEXT_MS = 30000;  // 2枚目以降の表示時間

let front = $('heroImg');
let back = front.cloneNode();
back.removeAttribute('id');
front.after(back);

function setPhoto(img, i) {
  img.src = PHOTOS[i].src;
  img.style.objectPosition = PHOTOS[i].pos;
}
setPhoto(front, index);
front.classList.add('on');

function nextPhoto() {
  index = (index + 1) % PHOTOS.length;
  setPhoto(back, index);
  // 読み込みが終わってから、ゆっくり重ねて切り替える
  back.decode().catch(() => {}).then(() => {
    back.classList.add('on');
    front.classList.remove('on');
    [front, back] = [back, front];
    setTimeout(nextPhoto, NEXT_MS);
  });
}
setTimeout(nextPhoto, FIRST_MS);

/* ---------- 冒頭の演出 ---------- */
// コピーを1文字ずつに分割
let n = 0;
document.querySelectorAll('.copy > span').forEach((line) => {
  const chars = [...line.textContent];
  line.textContent = '';
  line.setAttribute('aria-hidden', 'true');
  chars.forEach((c) => {
    const el = document.createElement('i');
    el.textContent = c;
    el.style.setProperty('--i', n++);
    line.append(el);
  });
});

let timer;
function endIntro() {
  clearTimeout(timer);
  body.classList.remove('intro');
}
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
const onSubPage = location.hash && location.hash !== '#home';
if (reduced || onSubPage) endIntro();
else timer = setTimeout(endIntro, 9400);
$('skip').addEventListener('click', endIntro);

/* ---------- メニュー ---------- */
const burger = $('burger');
const links = [...document.querySelectorAll('.drawer a')];
links.forEach((a, i) => a.style.setProperty('--n', i));

function setMenu(open) {
  body.classList.toggle('menu-open', open);
  burger.setAttribute('aria-expanded', open);
}
burger.addEventListener('click', () => setMenu(!body.classList.contains('menu-open')));
$('scrim').addEventListener('click', () => setMenu(false));
links.forEach((a) => a.addEventListener('click', () => setMenu(false)));
addEventListener('keydown', (e) => { if (e.key === 'Escape') setMenu(false); });

/* ---------- ページ切り替え ---------- */
function showView() {
  const id = location.hash.slice(1);
  const views = [...document.querySelectorAll('.view')];
  const target = views.find((v) => v.dataset.view === id) || views[0];
  views.forEach((v) => (v.hidden = v !== target));
  scrollTo(0, 0);
}
addEventListener('hashchange', () => { endIntro(); showView(); });
showView();
