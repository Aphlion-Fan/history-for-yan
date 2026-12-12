const $ = (s) => document.querySelector(s);
// Keep full controls in a standalone tab and use the atlas's documented iframe mode in previews.
function mapUrl(params = {}) {
  const url = new URL('../jiangshan-map/', location.href);
  url.search = new URLSearchParams(params);
  if (window.self !== window.top) {
    url.searchParams.set('embed', '1');
    url.searchParams.set('via', 'star-river');
  }
  return url.href;
}
$('nav a[data-i="map"]').href = mapUrl();

const paths = {
  search: '<circle cx="10" cy="10" r="6.7"/><path d="m15 15 6 6"/>',
  map: '<path d="M2 5l7-3 6 3 7-3v17l-7 3-6-3-7 3zM9 2v17M15 5v17"/>',
  book: '<path d="M12 6Q7 3 2 4v15q5-1 10 2 5-3 10-2V4q-5-1-10 2v15M5 8l4 1M5 12l4 1M15 9l4-1M15 13l4-1"/>',
  music:
    '<path d="M9 17V5l11-3v13M9 9l11-3"/><ellipse cx="6" cy="18" rx="3" ry="2.5"/><ellipse cx="17" cy="16" rx="3" ry="2.5"/>',
  close: '<path d="M5 5l14 14M19 5 5 19"/>',
  star: '<path d="M12 1Q13 11 23 12 13 13 12 23 11 13 1 12 11 11 12 1Z" fill="currentColor"/>',
  all: '<path d="M3 16Q7 16 10 8l8 5 3-8M6 5l2 2m4 8 2 5"/><g fill="currentColor"><circle cx="10" cy="8" r="2"/><circle cx="18" cy="13" r="1.5"/><circle cx="3" cy="16" r="1.4"/><circle cx="21" cy="5" r="1.5"/><circle cx="14" cy="20" r="1"/></g>',
  palace: '<path d="M12 2v3M2 10q6 0 10-5 4 5 10 5l-2 2H4zM6 12v7m4-7v7m4-7v7m4-7v7M3 19h18M1 22h22"/>',
  hill: '<path d="M2 20 9 6l4 9 3-5 6 10H2Zm4-8 3 1 2-2M14 5h7M18 3v4"/>',
  quill: '<path d="M3 22Q8 14 17 7M6 17Q6 5 22 2l-2 7-5 2 3 .5-4 4-8 1.5Z"/>',
  dice: '<g transform="rotate(30 12 12)"><rect x="4" y="4" width="16" height="16" rx="3"/><g fill="currentColor"><circle cx="8" cy="8" r="1"/><circle cx="12" cy="12" r="1"/><circle cx="16" cy="16" r="1"/></g></g>',
  right: '<path d="M4 12h16m-6-6 6 6-6 6"/>',
  check: '<path d="m4 12 5 5L20 6"/>',
};
function icon(key) {
  return (
    '<svg aria-hidden="true" class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.55" stroke-linecap="round" stroke-linejoin="round">' +
    paths[key] +
    '</svg>'
  );
}
document
  .querySelectorAll('[data-i]')
  .forEach((el) => el.insertAdjacentHTML('afterbegin', icon(el.dataset.i)));
$('#logo').innerHTML =
  '<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" aria-hidden="true"><circle cx="32" cy="32" r="25"/><circle cx="32" cy="32" r="22" stroke-dasharray="1 4"/><path d="M32 1Q35 29 63 32 35 35 32 63 29 35 1 32 29 29 32 1Z" fill="currentColor"/><path d="M12 12 52 52M12 52 52 12"/><path d="M32 19 38 32 32 45 26 32Z" fill="#0b2139"/><circle cx="50" cy="14" r="3" fill="currentColor"/></svg>';
const panel = $('#panel'),
  content = $('#content'),
  key = 'history-for-yan.stars.v1';
let lit = new Set(),
  active = -1,
  timer,
  current = -1;
try {
  lit = new Set(JSON.parse(localStorage.getItem(key))?.filter((id) => people.some((p) => p.id === id)));
} catch {}
const volumeKey = key + '.volume';
let volume = 0;
try {
  const old = Number(sessionStorage.getItem(volumeKey));
  if (Number.isInteger(old) && volumes[old]) volume = old;
} catch {}
function changeVolume(v, g = -1) {
  volume = v;
  active = g;
  try {
    sessionStorage.setItem(volumeKey, String(v));
  } catch {}
  render();
}
const groupOf = (i) => Math.floor(i / 3);
const count = (g) => people.filter((p, i) => groupOf(i) === g && lit.has(p.id)).length;
const glowing = (i) => lit.has(people[i].id);
function notify(msg) {
  clearTimeout(timer);
  const toast = $('#toast');
  (panel.open ? panel : document.body).append(toast);
  toast.textContent = msg;
  toast.classList.add('visible');
  timer = setTimeout(() => toast.classList.remove('visible'), 3200);
}
function light(i) {
  const g = groupOf(i);
  lit.add(people[i].id);
  try {
    localStorage.setItem(key, JSON.stringify([...lit]));
    notify(count(g) === 3 ? '星座已集齐 · ' + groups[g].title : '已点亮 · ' + people[i].name);
  } catch {
    notify('浏览器未允许保存，进度仅本次有效');
  }
  render();
}
function face(i) {
  return (
    '<span class="face f-' +
    people[i].id +
    '" style="background-image:url(assets/' +
    people[i].id +
    '.webp)"></span>'
  );
}
function row(i, label, sub = '') {
  return (
    '<button class="row" data-person="' +
    i +
    '">' +
    face(i) +
    '<span><b>' +
    people[i].name +
    '</b> ' +
    label +
    '<small>' +
    sub +
    '</small></span>' +
    (glowing(i) ? icon('star') : icon('right')) +
    '</button>'
  );
}
const media = matchMedia('(max-width: 720px)');
const desktop = [
  [24, 61],
  [9, 43],
  [21, 16],
  [49, 29],
  [39, 71],
  [61, 63],
  [80, 18],
  [74, 73],
  [91, 50],
];
const mobile = [
  [81, 16],
  [19, 16],
  [48, 9],
  [51, 42],
  [19, 49],
  [81, 47],
  [53, 79],
  [19, 82],
  [81, 83],
];
const pairs = [
  [0, 1],
  [1, 2],
  [2, 0],
];
const extra = [
  [
    [0, 37],
    [4, 36],
    [9, 43],
    [14, 24],
    [21, 16],
    [29, 11],
    [34, 17],
  ],
  [
    [24, 61],
    [19, 77],
    [10, 74],
    [6, 80],
  ],
  [
    [35, 0],
    [38, 11],
    [45, 13],
    [49, 29],
    [58, 19],
    [66, 22],
    [69, 10],
  ],
  [
    [39, 71],
    [31, 79],
    [35, 94],
    [43, 97],
  ],
  [
    [61, 63],
    [65, 83],
    [71, 87],
    [74, 73],
  ],
  [
    [80, 18],
    [88, 10],
    [94, 21],
    [100, 17],
  ],
  [
    [91, 50],
    [97, 64],
    [100, 62],
  ],
];
function line(points, cls = '') {
  return '<polyline class="' + cls + '" points="' + points.map((p) => p.join(',')).join(' ') + '"/>';
}
function sparkle(x, y, big = false) {
  return (
    '<i aria-hidden="true" class="spark ' +
    (big ? 'big' : '') +
    '" style="left:' +
    x +
    '%;top:' +
    y +
    '%"></i>'
  );
}
function render() {
  const focused = active >= 0;
  const first = volume * 3;
  const pos = media.matches ? mobile : desktop;
  let lines = '',
    nodes = '';
  if (!focused && !media.matches)
    extra.forEach((path) => {
      lines += line(path, 'faint');
      path.forEach(([x, y], k) => (nodes += sparkle(x, y, k % 3 === 1)));
    });
  groups.forEach((group, g) => {
    const slot = g - first;
    if (slot < 0 || slot >= 3 || (focused && active !== g)) return;
    const pts = focused
      ? media.matches
        ? [
            [50, 26],
            [23, 70],
            [77, 70],
          ]
        : [
            [50, 27],
            [25, 68],
            [75, 68],
          ]
      : pos.slice(slot * 3, slot * 3 + 3);
    // The most recognisable portrait sits at the highest point of each triangle.
    const peak = focused ? 0 : [2, 0, 0][slot];
    const lead = people.slice(g * 3, g * 3 + 3).findIndex((p) => p.id === group.featured);
    [pts[peak], pts[lead]] = [pts[lead], pts[peak]];
    pairs.forEach(([a, b], k) => {
      const p = pts[a],
        q = pts[b],
        x = (p[0] + q[0]) / 2,
        y = (p[1] + q[1]) / 2;
      const mid = [x + (focused ? 0 : [1, -1.7, 1.5][k]), y + (focused ? 0 : [2, 1, -2][k])];
      lines += line([p, mid, q], count(g) === 3 ? 'complete' : '');
      if (!focused && !media.matches) {
        const label = people[g * 3 + a].name + '与' + people[g * 3 + b].name + ' · ' + group.links[k][0];
        nodes +=
          '<button class="connector" data-link="' +
          k +
          '" data-group="' +
          g +
          '" style="left:' +
          mid[0] +
          '%;top:' +
          mid[1] +
          '%" title="' +
          label +
          '" aria-label="' +
          label +
          '">' +
          sparkle(50, 50, true) +
          '</button>';
      } else nodes += sparkle(...mid, true);
      if (focused)
        nodes +=
          '<button class="edge ' + (p[1] !== q[1] ? 'slope' : '') + '" data-link="' +
          k +
          '" style="left:' +
          x +
          '%;top:' +
          y +
          '%">' +
          group.links[k][0] +
          '</button>';
    });
    pts.forEach(([x, y], j) => {
      const i = g * 3 + j,
        p = people[i],
        on = glowing(i);
      nodes +=
        '<button class="node ' +
        (on ? 'lit ' : '') +
        (j === lead ? (focused || slot === 1 ? 'lead ' : 'major ') : '') +
        (p.name.length > 2 ? 'long-name ' : '') +
        (x < 15 ? 'west ' : x > 85 ? 'east ' : '') +
        '" data-person="' +
        i +
        '" style="left:' +
        x +
        '%;top:' +
        y +
        '%" aria-label="' +
        p.name +
        (on ? '，已点亮' : '') +
        '"><span class="rim">' +
        face(i) +
        '<i></i></span><span class="label"><em class="era e' +
        slot +
        '">' +
        group.era +
        '</em>' +
        p.name +
        (on ? icon('star') : '') +
        '</span><span class="hint">' +
        p.role +
        ' · ' +
        p.life +
        '</span></button>';
    });
  });
  $('#chart').innerHTML =
    '<svg viewBox="0 0 100 100" preserveAspectRatio="none" class="lines" aria-hidden="true">' +
    lines +
    '</svg>' +
    nodes;
  $('#chart').classList.toggle('focused', focused);
  $('#intro').innerHTML = focused
    ? '<b>' + groups[active].title + '</b><span>' + groups[active].motto + '</span>'
    : '';
  $('#progress').innerHTML =
    icon('star') + '已点亮 <strong>' + lit.size + '</strong> / ' + people.length;
  $('#volumes').innerHTML = volumes
    .map(
      (label, v) =>
        '<button data-volume="' + v + '" aria-pressed="' + (v === volume) + '">' + label + '</button>',
    )
    .join('');
  $('#filters').innerHTML = [{ title: '本卷全览', icon: 'all' }, ...groups.slice(first, first + 3)]
    .map(
      ({ title, icon: k }, i) =>
        '<button data-filter="' +
        (i ? first + i - 1 : -1) +
        '" aria-pressed="' +
        (active === (i ? first + i - 1 : -1)) +
        '">' +
        icon(k) +
        title +
        '</button>',
    )
    .join('');
}
function open(body, type = '') {
  panel.className = type;
  content.innerHTML = body;
  if (!panel.open) panel.showModal();
  $('#toast').classList.remove('visible');
  content.scrollTop = 0;
  $('#close').focus({ preventScroll: true });
}
function relationship(g, k) {
  const [a, b] = pairs[k].map((j) => g * 3 + j),
    [title, text] = groups[g].links[k];
  open(
    '<article class="sheet"><h2>' +
      title +
      '</h2><div class="duo">' +
      [a, b]
        .map((i) => '<button data-person="' + i + '">' + face(i) + people[i].name + '</button>')
        .join(icon('all')) +
      '</div><p>' +
      text +
      '</p><small>延伸阅读 · ' +
      groups[g].source +
      '</small></article>',
    'compact',
  );
}
function profile(i, tab = 0) {
  current = i;
  const p = people[i],
    g = groupOf(i),
    group = groups[g],
    on = glowing(i);
  let info = '';
  if (tab === 0) {
    info =
      '<h3>' +
      p.hook +
      '</h3>' +
      p.scenes
        .map(([when, text]) => '<section><b>' + when + '</b><p>' + text + '</p></section>')
        .join('') +
      '<a class="maplink" href="' +
      mapUrl(p.eraOnly ? { year: p.year } : { person: p.id }) +
      '">' +
      icon('map') +
      (p.eraOnly
        ? '查看' + (p.year < 0 ? '公元前' : '') + Math.abs(p.year) + '年的地图'
        : '在地图上看' + p.name + '的足迹') +
      icon('right') +
      '</a><small>延伸阅读 · ' +
      group.source +
      '</small>';
  } else if (tab === 1) {
    info =
      '<h3>' +
      group.title +
      '</h3>' +
      pairs
        .map(([a, b], k) => {
          if (![a, b].includes(i % 3)) return '';
          const other = g * 3 + (i % 3 === a ? b : a);
          return row(other, group.links[k][0]) + '<p>' + group.links[k][1] + '</p>';
        })
        .join('') +
      '<button class="maplink" data-filter="' +
      g +
      '">' +
      icon('all') +
      '查看关系星图 ' +
      icon('right') +
      '</button>';
  } else {
    info =
      '<h3>' +
      p.quiz[0] +
      '</h3>' +
      p.quiz[1]
        .map(
          (text, j) =>
            '<button class="answer" data-answer="' +
            j +
            '"><b>' +
            'ABC'[j] +
            '</b>' +
            text +
            '</button>',
        )
        .join('') +
      '<div id="feedback" role="status">' +
      (on ? '这颗星已点亮，随时可以再练习。' : '答对这一题，点亮' + p.name + '的星辰。') +
      '</div>';
  }
  open(
    '<div class="portrait" style="background-image:url(assets/' +
      p.id +
      '.webp)"><div><span>' +
      group.era +
      ' · ' +
      p.role +
      '</span><h2>' +
      p.name +
      '</h2><div class="aliases">' +
      p.alias.split(' ').join(' · ') +
      '</div>' +
      p.life +
      '</div></div><div class="bio"><div class="tabs">' +
      ['人物生平', '人物关系', on ? '温故一题' : '答题点亮']
        .map(
          (t, j) => '<button data-tab="' + j + '" aria-pressed="' + (j === tab) + '">' + t + '</button>',
        )
        .join('') +
      '</div><div class="story">' +
      info +
      (tab !== 2
        ? '<button class="primary" data-tab="2">' +
          icon('star') +
          (on ? '温故一题' : '答题点亮') +
          '</button>'
        : '') +
      '</div></div>',
    'profile',
  );
}
function answer(j) {
  const p = people[current],
    btn = $('[data-answer="' + j + '"]');
  if (j !== p.quiz[2]) {
    btn.disabled = true;
    $('#feedback').textContent = '再想想。可以回到「人物生平」找找线索。';
    return;
  }
  panel.querySelectorAll('.answer').forEach((el) => (el.disabled = true));
  btn.classList.add('correct');
  if (!glowing(current)) light(current);
  const g = groupOf(current);
  const next = people.findIndex((_, i) => groupOf(i) === g && !glowing(i));
  $('#feedback').innerHTML =
    '<b>' +
    icon('star') +
    '回答正确！</b><p>' +
    p.quiz[3] +
    '</p>' +
    (next < 0
      ? '<button class="primary" data-album>查看星座图鉴</button>'
      : '<button class="primary" data-person="' +
        next +
        '">继续认识' +
        people[next].name +
        icon('right') +
        '</button>');
  $('[data-tab="2"]').textContent = '温故一题';
}
function album() {
  open(
    '<article class="sheet"><h2>星座图鉴</h2><div class="caption">读人物故事，答对一题点亮一颗星。集齐三颗星，点亮整座星座。</div>' +
      groups
        .map(
          (group, g) =>
            (g % 3 === 0 ? '<h3 class="volume-title">' + volumes[g / 3] + '</h3>' : '') +
            '<section class="set ' +
            (count(g) === 3 ? 'done' : '') +
            '"><button data-filter="' +
            g +
            '">' +
            icon(group.icon) +
            group.title +
            '<small>' +
            (count(g) === 3 ? '已集齐' : count(g) + ' / 3') +
            '</small>' +
            icon('right') +
            '</button><div>' +
            [0, 1, 2]
              .map((j) => {
                const i = g * 3 + j;
                return (
                  '<button class="' +
                  (glowing(i) ? 'lit' : '') +
                  '" data-person="' +
                  i +
                  '">' +
                  icon('star') +
                  people[i].name +
                  '</button>'
                );
              })
              .join('') +
            '</div></section>',
        )
        .join('') +
      '<small>探索进度保存在当前浏览器中 · 人物画像为艺术想象</small></article>',
    'compact',
  );
}
function search() {
  open(
    '<article class="sheet"><h2>寻访人物</h2><input id="query" type="search" placeholder="输入姓名、别称、朝代或身份" aria-label="搜索人物"><div id="results"></div></article>',
    'compact',
  );
  const q = $('#query');
  q.oninput = () => {
    $('#results').innerHTML =
      people
        .map((p, i) => {
          const g = groups[groupOf(i)];
          return [
            p.name,
            p.alias,
            p.role,
            g.title,
            g.era,
            p.id,
            g.id === 'court' ? '武周' : '',
            g.id === 'three' ? '东汉' : '',
          ]
            .join(' ')
            .includes(q.value.toLowerCase().trim())
            ? row(i, g.era + ' · ' + p.role, p.life)
            : '';
        })
        .join('') || '<p>未找到人物，试试“东坡”或“诗人”。</p>';
  };
  q.oninput();
  q.focus();
}
document.addEventListener('click', (e) => {
  const b = e.target.closest('button');
  if (!b) return;
  const d = b.dataset;
  if ('person' in d) profile(+d.person);
  else if ('volume' in d) {
    changeVolume(+d.volume);
    $('#volumes [aria-pressed=true]').focus({ preventScroll: true });
  } else if ('filter' in d) {
    panel.close();
    const g = +d.filter;
    changeVolume(g < 0 ? volume : Math.floor(g / 3), g);
    $('#filters [aria-pressed=true]').focus({ preventScroll: true });
  } else if ('link' in d) relationship(+(d.group ?? active), +d.link);
  else if ('tab' in d) profile(current, +d.tab);
  else if ('answer' in d) answer(+d.answer);
  else if ('album' in d || b.id === 'album' || b.id === 'progress') album();
  else if (b.id === 'close') panel.close();
  else if (b.id === 'find') search();
  else if (b.id === 'random') {
    let pool = people
      .map((_, i) => i)
      .filter((i) => (active === -1 ? Math.floor(groupOf(i) / 3) === volume : groupOf(i) === active));
    if (pool.some((i) => !glowing(i))) pool = pool.filter((i) => !glowing(i));
    profile(pool[Math.floor(Math.random() * pool.length)]);
  }
});
panel.onclick = (e) => {
  if (e.target === panel) panel.close();
};
document.addEventListener('keydown', (e) => {
  if (!panel.open && e.key === '/' && !e.ctrlKey && !e.metaKey) {
    e.preventDefault();
    search();
  } else if (!panel.open && e.key === 'Escape') {
    active = -1;
    render();
  }
});
$('#music').onclick = async () => {
  const a = $('audio');
  a.volume = 0.3;
  try {
    if (a.paused) await a.play();
    else a.pause();
  } catch {
    notify('古琴曲暂时无法播放');
    return;
  }
  $('#music').setAttribute('aria-pressed', String(!a.paused));
  $('#music').title = a.paused ? '播放古琴曲' : '暂停《流水》';
  $('#music').setAttribute('aria-label', $('#music').title);
};
media.addEventListener('change', render);
$('.dust').innerHTML = Array.from({ length: 65 }, () =>
  sparkle(1 + Math.random() * 98, Math.random() * 84, Math.random() < 0.15),
).join('');
render();
