const MANIFEST_URL = '/api/manifest.json';
const GAMES = [
  { year: '2007', name: 'WC 2007', subtitle: '决斗怪兽' },
  { year: '2008', name: 'WC 2008', subtitle: '决斗怪兽' },
  { year: '2009', name: 'WC 2009', subtitle: '星尘加速者' },
  { year: '2010', name: 'WC 2010', subtitle: '逆转！的决斗' },
  { year: '2011', name: 'WC 2011', subtitle: '超越世界' },
];

function formatSize(bytes) {
  return (bytes / 1024 / 1024).toFixed(0) + ' MB';
}

function showToast(msg) {
  const t = document.getElementById('toast');
  t.textContent = msg;
  t.style.display = 'block';
  setTimeout(() => t.style.display = 'none', 3000);
}

function copyQQ(num) {
  navigator.clipboard.writeText(num).then(() => {
    showToast('已复制：' + num);
  }).catch(() => {
    showToast('群号：' + num);
  });
}

function renderCards(manifest) {
  const grid = document.getElementById('romGrid');
  grid.innerHTML = '';

  GAMES.forEach(game => {
    const rom = manifest?.roms?.[game.year];
    const version = rom?.version || '—';
    const size = rom ? formatSize(rom.size) : '—';
    const changelog = rom?.changelog || '';
    const url = rom?.url || `https://ygo-nds-roms.oss-cn-beijing.aliyuncs.com/roms/${game.year}.nds`;

    const card = document.createElement('div');
    card.className = 'rom-card';
    card.innerHTML = `
      <img class="cover" src="covers/cover_${game.year}.webp" alt="${game.name}" loading="lazy">
      <div class="info">
        <div class="title">${game.name}</div>
        <div class="meta">
          <span class="version">v${version}</span>
          <span>${size}</span>
        </div>
        <div class="changelog">${changelog}</div>
        <a class="btn-download" href="${url}" download>下载 ROM</a>
      </div>
    `;
    grid.appendChild(card);
  });

  // App version
  if (manifest?.app) {
    const app = manifest.app.android || manifest.app;
    document.getElementById('appVersion').textContent = `v${app.version}`;
    document.getElementById('appDownload').href = app.url;
  }
}

// Initial render with fallback
renderCards(null);

// Fetch manifest
fetch(MANIFEST_URL)
  .then(r => r.json())
  .then(data => renderCards(data))
  .catch(() => showToast('版本信息加载失败，使用默认数据'));
