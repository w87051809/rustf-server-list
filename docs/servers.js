'use strict';

const staticShowcase = document.documentElement.hasAttribute('data-static-showcase');

const copy = {
  en: {
    liveSite: 'Live site',
    aiTranslation: 'AI translation',
    aiStatus: { checking: 'Checking', online: 'Normal', degraded: 'Slow or intermittent', offline: 'Unavailable' },
    title: 'Rust Servers', language: 'Language', heading: 'Online Servers', serverType: 'Server type',
    all: 'All', allServers: 'All Servers', official: 'Official', community: 'Community', modded: 'Modded',
    mode: 'Mode', gameplay: 'Gameplay', allModes: 'All modes', allGameplay: 'All gameplay', modeDetails: 'Mode Details',
    gameOptions: { normal: 'Vanilla', softcore: 'Softcore', hardcore: 'Hardcore', primitive: 'Primitive',
      pve: 'PvE', minigame: 'Minigame', roleplay: 'Roleplay', builds: 'Build Server', training: 'Combat Training',
      creative: 'Creative', battlefield: 'Battlefield', broyale: 'Battle Royale' },
    blacklistLookup: 'Rust Blacklist Lookup', blacklistHeading: 'Rust IPs Blocked Worldwide', pluginWebsite: 'PCI1 Plugins',
    searchLabel: 'Search servers', searchPlaceholder: 'Search name, IP or map', sortLabel: 'Sort by',
    populated: 'Players: high to low', quiet: 'Players: low to high', byName: 'Server name',
    reload: 'Reload', tableLabel: 'Rust online servers', server: 'Server', players: 'Players',
    address: 'Connect address', actions: 'Actions', pages: 'Server pages', previous: 'Previous', next: 'Next',
    regionTitle: 'Choose a location', close: 'Close', continents: 'Continents', countries: 'Countries and regions',
    allRegions: 'All regions', allCountries: 'All countries and regions', noCountries: 'No countries in this snapshot.',
    regions: { EU: 'Europe', AS: 'Asia', NA: 'North America', SA: 'South America', AF: 'Africa', OC: 'Oceania', AN: 'Antarctica' },
    loading: 'Loading servers…', onlinePrefix: '', onlineSuffix: ' players online worldwide',
    retryFailed: 'Reload failed',
    retry: 'The server list could not load. Select Reload to try again.',
    empty: 'There are no online servers in this snapshot.', noMatches: 'No servers match these filters.',
    categoryUnavailable: 'This snapshot has no verified servers of this type. See All Servers for the full list.',
    showRange: (start, end, total) => 'Showing ' + start + '–' + end + ' of ' + total,
    zero: '0 servers', password: 'Password required', meter: 'Server capacity used',
    copy: 'Copy command', copyFor: name => 'Copy connection command for ' + name,
    copied: 'Copied', copiedStatus: 'Connection command copied.', copyPrompt: 'Copy connection command',
    map: 'Map', location: 'Location', access: 'Access', noPassword: 'No password required',
    directAddress: 'Direct address', connectServer: 'Connect to Server', visitWebsite: 'Visit Website',
    addressCopied: 'Copied successfully', addressCopyFailed: 'Could not copy. Select and copy the address manually.'
  },
  'zh-CN': {
    liveSite: '正式网站',
    aiTranslation: 'AI 翻译',
    aiStatus: { checking: '检测中', online: '正常', degraded: '响应慢或不稳定', offline: '不可用' },
    title: 'Rust 在线服务器', language: '语言', heading: '在线服务器', serverType: '服务器类型',
    all: '全部', allServers: '全部服务器', official: '官方服', community: '社区服', modded: '模组服',
    mode: '模式', gameplay: '玩法', allModes: '全部模式', allGameplay: '全部玩法', modeDetails: '模式详情',
    gameOptions: { normal: '普通模式', softcore: '新手模式', hardcore: '硬核模式', primitive: '原始模式',
      pve: 'PVE', minigame: '迷你游戏', roleplay: '角色扮演', builds: '模拟建造', training: '模拟训练',
      creative: '创意', battlefield: '战场训练', broyale: '大逃杀' },
    blacklistLookup: 'RUST查询黑名单', blacklistHeading: 'RUST全球封禁IP数量', pluginWebsite: 'PCI1插件网',
    searchLabel: '搜索服务器', searchPlaceholder: '搜索服名、IP 或地图', sortLabel: '排序方式',
    populated: '人数从高到低', quiet: '人数从低到高', byName: '按服务器名称',
    reload: '重新加载', tableLabel: 'Rust 在线服务器', server: '服务器', players: '在线人数',
    address: '连接地址', actions: '操作', pages: '服务器分页', previous: '上一页', next: '下一页',
    regionTitle: '选择地区', close: '关闭', continents: '大洲', countries: '国家和地区',
    allRegions: '所有地区', allCountries: '所有国家和地区', noCountries: '当前快照没有这个地区的国家。',
    regions: { EU: '欧洲', AS: '亚洲', NA: '北美洲', SA: '南美洲', AF: '非洲', OC: '大洋洲', AN: '南极洲' },
    loading: '正在加载服务器…', onlinePrefix: '全球在线 ', onlineSuffix: ' 人',
    retryFailed: '重新加载失败',
    retry: '服务器列表暂时无法加载，请点击重新加载重试。',
    empty: '当前快照没有在线服务器。', noMatches: '没有找到匹配的服务器。',
    categoryUnavailable: '当前快照无法确认这类服务器，完整列表请查看「全部服务器」。',
    showRange: (start, end, total) => '显示 ' + start + '–' + end + '，共 ' + total + ' 台',
    zero: '共 0 台', password: '需要密码', meter: '服务器人数占比',
    copy: '复制指令', copyFor: name => '复制 ' + name + ' 的连接指令',
    copied: '已复制', copiedStatus: '已复制连接指令。', copyPrompt: '复制连接指令',
    map: '地图', location: '地区', access: '访问要求', noPassword: '无需密码',
    directAddress: '直连地址', connectServer: '点击连接服务器', visitWebsite: '访问网站',
    addressCopied: '复制成功', addressCopyFailed: '复制失败，请手动选择并复制直连地址。'
  }
};

const perPage = 50;
const languageKey = 'rust-server-list-language';
const categories = ['official', 'community', 'modded'];
const ownServerCategories = new Set(['community', 'modded']);
const ownServerRefreshInterval = 24 * 60 * 60 * 1000;
const gameModes = ['normal', 'softcore', 'hardcore', 'primitive'];
const gameplayTypes = ['pve', 'minigame', 'roleplay', 'builds', 'training', 'creative', 'battlefield', 'broyale'];
const continents = ['all', 'EU', 'AS', 'NA', 'SA', 'AF', 'OC', 'AN'];
const zhCountryNames = { HK: '中国香港', MO: '中国澳门', TW: '中国台湾' };
const zhMaps = new Map([
  ['procedural map', '程序地图'],
  ['procedural', '程序地图'],
  ['custom map', '自定义地图'],
  ['barren', '荒地地图'],
  ['just wiped', '刚清档'],
  ['fresh wipe', '刚清档'],
  ['just fullwiped', '刚全清']
]);
const timeUnits = { m: '分钟', minute: '分钟', h: '小时', hour: '小时', d: '天', day: '天',
  w: '周', week: '周', month: '个月', 'м': '分钟', 'ч': '小时', 'д': '天' };
const zhServerTerms = new Map([
  ['solo', '单人'], ['duo', '双人'], ['trio', '三人'], ['quad', '四人'],
  ['solo only', '仅限单人'], ['solo/duo', '单人／双人'], ['solo/duo/trio', '单人／双人／三人'],
  ['solo/duo/trio/quad', '单人／双人／三人／四人'],
  ['vanilla', '原版'], ['weekly', '周清'], ['biweekly', '双周清'], ['monthly', '月清'],
  ['no bp wipe', '蓝图不清'], ['no bp wipes', '蓝图不清'], ['no blueprint wipe', '蓝图不清'],
  ['noob friendly', '新手友好'], ['beginner friendly', '新手友好'], ['just wiped', '刚清档'],
  ['kits', '套装'], ['shop', '商店'], ['battlefield', '战场']
]);
const get = id => document.getElementById(id);
const search = get('search');
const sort = get('sort');
const refresh = get('refresh');
const blacklistTotal = get('blacklist-total');
const previous = get('previous');
const next = get('next');
const table = get('server-list');
const onlineTotal = get('online-total');
const aiStatus = get('ai-status');
const aiStatusDescription = get('ai-status-description');
const reloadStatus = get('reload-status');
const resultState = get('result-state');
const range = get('range');
const copyStatus = get('copy-status');
const serverDetails = get('server-details');
const detailTitle = get('server-detail-title');
const detailFacts = get('server-detail-facts');
const detailDescription = get('server-detail-description');
const detailTranslation = get('server-detail-translation');
const detailWebsite = get('server-detail-website');
const detailStatus = get('server-detail-status');
const connectServer = get('server-connect');
const openGeography = get('open-geography');
const geographySelection = get('geography-selection');
const geography = get('geography');
const continentList = get('continents');
const countryList = get('countries');
const gameFilter = get('game-filter');
const gameFilterLabel = get('game-filter-label');
const gameFilterOptions = get('game-filter-options');
const languageButtons = document.querySelectorAll('[data-language]');
const categoryButtons = document.querySelectorAll('[data-category]');

let language = 'en';
let labels;
let nameOrder;
let numberFormat;
let countryNames;
let servers = [];
let ownServerIps = new Set();
let ownServerRequestPending = false;
let translations = {};
const translationAttempts = new Map();
const activeEnglishTranslations = new Set();
let englishTranslationController = new AbortController();
let visibleServerRows = new Map();
let translatePageTimer;
let countryRegions = {};
let availableCountries = [];
let availableCategories = new Set();
let selectedCategory = 'all';
let selectedGameFilter = 'all';
let selectedContinent = 'all';
let selectedCountry = '';
let currentPage = 1;
let allPlayerTotal = null;
let loadFailed = false;
let detailSelection = null;
let blacklistRequestPending = false;

function cell(row, className, value) {
  const column = row.insertCell();
  column.className = className;
  column.textContent = value;
  return column;
}

function normalizedCountry(value) {
  return typeof value === 'string' && /^[A-Za-z]{2}$/.test(value) ? value.toUpperCase() : '';
}

function countryName(code) {
  if (language === 'zh-CN' && zhCountryNames[code]) return zhCountryNames[code];
  return countryNames.of(code) || code;
}

function translatedMap(value) {
  const map = value.trim().toLowerCase();
  const known = zhMaps.get(map);
  if (known) return known;
  const elapsed = map.match(/^(?:server\s+)?wiped\s*[-–:]?\s*(\d+|a|an|one)\s*(minute|hour|day|week|month|m|h|d|w)s?\s+ago$/)
    || map.replace(/[abceopx]/g, letter => ({ a: 'а', b: 'в', c: 'с', e: 'е', o: 'о', p: 'р', x: 'х' })[letter])
      .match(/^вайп был\s+(\d+)\s*(м|ч|д)\s+назад$/);
  if (elapsed) {
    const [, amount, unit] = elapsed;
    return (/^\d+$/.test(amount) ? amount : '1') + ' ' + timeUnits[unit] + '前清档';
  }
  return value;
}

function localizedValue(server, field) {
  const original = typeof server[field] === 'string' ? server[field] : '';
  const entry = translations[server.address];
  const translated = entry?.[field + (language === 'zh-CN' ? 'Zh' : 'En')];
  if (entry?.source?.[field] === original && typeof translated === 'string' && translated.trim()) {
    return translated;
  }
  if (language !== 'zh-CN') return original;
  if (field === 'map') return translatedMap(original);
  if (field === 'name') {
    return original.replace(/([|│｜]\s*)([^|│｜]+)/g, (segment, separator, text) => {
      const term = zhServerTerms.get(text.trim().toLowerCase());
      return term ? separator + term + text.slice(text.trimEnd().length) : segment;
    });
  }
  return original;
}

function playerCount(server) {
  const occupied = numberFormat.format(server.players);
  return occupied + (server.capacity ? ' / ' + numberFormat.format(server.capacity) : '');
}

function isOwnServer(address) {
  const host = address.slice(0, address.lastIndexOf(':')).replace(/^\[|\]$/g, '');
  return ownServerIps.has(host.toLowerCase());
}

function websiteHref(value) {
  if (typeof value !== 'string' || !value.trim()) return '';
  try {
    const url = new URL(value);
    if (['http:', 'https:'].includes(url.protocol) && !url.username && !url.password) return url.href;
  } catch {
    // An invalid server-supplied address does not get a link.
  }
  return '';
}

function renderServerDetails(server) {
  const country = normalizedCountry(server.country);
  const details = [
    [labels.players, playerCount(server)],
    [labels.map, localizedValue(server, 'map')],
    [labels.serverType, categories.includes(server.category) ? labels[server.category] : ''],
    [labels.location, country && countryName(country)],
    [labels.access, typeof server.password === 'boolean' ? (server.password ? labels.password : labels.noPassword) : ''],
    [labels.directAddress, server.address, 'detail-address']
  ];
  detailTitle.textContent = localizedValue(server, 'name');
  detailFacts.replaceChildren();
  for (const [label, value, className] of details) {
    if (!value) continue;
    const fact = document.createElement('div');
    const term = document.createElement('dt');
    const definition = document.createElement('dd');
    term.textContent = label;
    definition.textContent = value;
    if (className) definition.className = className;
    fact.append(term, definition);
    detailFacts.append(fact);
  }
  const description = localizedValue(server, 'description').trim();
  if (detailDescription.textContent !== description) detailDescription.textContent = description;
  detailDescription.hidden = !description;
  const website = websiteHref(server.website);
  if (website) {
    detailWebsite.href = website;
  } else {
    detailWebsite.removeAttribute('href');
  }
  detailWebsite.hidden = !website;
}

function openServerDetails(server, trigger) {
  renderServerDetails(server);
  detailDescription.scrollTop = 0;
  detailSelection = server;
  detailStatus.textContent = '';
  detailStatus.removeAttribute('data-state');
  showDescriptionTranslationStatus('');
  connectServer.disabled = false;
  trigger.focus({ preventScroll: true });
  serverDetails.showModal();
  detailTitle.focus();
  if (language === 'en') requestEnglishTranslations([server], ['description']);
}

function updateRowText(server, row) {
  const title = row.querySelector('.server-title-button');
  const localizedName = localizedValue(server, 'name');
  title.querySelector('.server-title-text').textContent = localizedName;
  title.title = localizedName === server.name ? localizedName : localizedName + '\n' + server.name;
  const category = categories.includes(server.category) ? labels[server.category] : '';
  const country = normalizedCountry(server.country);
  const meta = row.querySelector('.map');
  meta.textContent = [localizedValue(server, 'map'), category, country && countryName(country), server.password && labels.password]
    .filter(Boolean).join(' · ');
  meta.title = meta.textContent;
  meta.hidden = !meta.textContent;
  row.querySelector('.copy').setAttribute('aria-label', labels.copyFor(localizedName));
}

function createRow(server) {
  const row = document.createElement('tr');
  row.className = 'server-row';
  const name = cell(row, 'server-name', '');
  const identity = document.createElement('div');
  identity.className = 'server-identity';
  name.append(identity);
  const title = document.createElement('button');
  title.type = 'button';
  title.className = 'server-title-button';
  title.setAttribute('aria-haspopup', 'dialog');
  const country = normalizedCountry(server.country);
  if (country) {
    const flag = document.createElement('span');
    flag.className = 'server-flag';
    flag.setAttribute('aria-hidden', 'true');
    // The sprite uses the first ISO letter as the row and the second as the column.
    const firstLetter = 'A'.charCodeAt(0);
    flag.style.setProperty('--flag-row', country.charCodeAt(0) - firstLetter);
    flag.style.setProperty('--flag-column', country.charCodeAt(1) - firstLetter);
    identity.append(flag);
  }
  const text = document.createElement('div');
  text.className = 'server-identity-text';
  const titleText = document.createElement('span');
  titleText.className = 'server-title-text';
  title.append(titleText);
  const details = document.createElement('small');
  details.className = 'map';
  text.append(title, details);
  identity.append(text);
  const count = cell(row, 'count', playerCount(server));
  const playerIcon = document.createElement('span');
  playerIcon.className = 'player-icon';
  playerIcon.setAttribute('aria-hidden', 'true');
  count.append(playerIcon);
  if (server.capacity) {
    const meter = document.createElement('meter');
    meter.max = server.capacity;
    meter.value = Math.min(server.players, server.capacity);
    const fraction = meter.value / meter.max;
    const hue = fraction <= 0.5 ? 132 - 168 * fraction : 96 * (1 - fraction);
    count.style.setProperty('--occupancy-color', 'hsl(' + hue + ' 76% 55%)');
    meter.setAttribute('aria-label', labels.meter);
    count.append(meter);
  }
  cell(row, 'address', server.address);
  const action = row.insertCell();
  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'copy';
  button.dataset.address = server.address;
  button.textContent = labels.copy;
  action.append(button);
  updateRowText(server, row);
  row.addEventListener('click', event => {
    if (!button.contains(event.target)) openServerDetails(server, title);
  });
  return row;
}

function applyGameFilter(rows) {
  gameFilter.hidden = selectedCategory === 'all';
  if (gameFilter.hidden) return rows;

  const isModded = selectedCategory === 'modded';
  const choices = isModded ? gameplayTypes : gameModes;
  const counts = Object.fromEntries(choices.map(choice => [choice, 0]));
  let totalPlayers = 0;
  const visibleRows = [];
  for (const server of rows) {
    totalPlayers += server.players;
    const values = isModded ? (server.gameplay ?? []) : [server.mode];
    for (const value of values) {
      if (Object.hasOwn(counts, value)) counts[value] += server.players;
    }
    if (selectedGameFilter === 'all' || values.includes(selectedGameFilter)) visibleRows.push(server);
  }

  const focused = gameFilterOptions.contains(document.activeElement)
    ? document.activeElement.dataset.gameFilter : null;
  gameFilterLabel.textContent = isModded ? labels.gameplay : labels.mode;
  gameFilterOptions.replaceChildren();
  for (const choice of ['all', ...choices]) {
    const button = document.createElement('button');
    button.type = 'button';
    button.dataset.gameFilter = choice;
    button.setAttribute('aria-pressed', String(choice === selectedGameFilter));
    const title = choice === 'all' ? (isModded ? labels.allGameplay : labels.allModes) : labels.gameOptions[choice];
    const count = document.createElement('span');
    count.className = 'category-count';
    count.textContent = numberFormat.format(choice === 'all' ? totalPlayers : counts[choice]);
    button.append(title, count);
    gameFilterOptions.append(button);
    if (choice === focused) button.focus({ preventScroll: true });
  }
  return visibleRows;
}

function render() {
  if (allPlayerTotal === null) return;
  const term = search.value.trim().toLocaleLowerCase(language);
  const matchingRegion = servers.filter(server => {
    const country = normalizedCountry(server.country);
    return (!selectedCountry || country === selectedCountry)
      && (selectedContinent === 'all' || countryRegions[country] === selectedContinent)
      && (!term || [server.name, server.address, server.map, country && countryName(country),
        localizedValue(server, 'name'), localizedValue(server, 'map')]
        .some(value => String(value ?? '').toLocaleLowerCase(language).includes(term)));
  });
  const playerCounts = { official: 0, community: 0, modded: 0 };
  for (const server of matchingRegion) {
    if (categories.includes(server.category)) playerCounts[server.category] += server.players;
  }
  for (const button of categoryButtons) {
    const count = button.querySelector('.category-count');
    if (!count) continue;
    const category = button.dataset.category;
    count.textContent = availableCategories.has(category)
      ? numberFormat.format(playerCounts[category])
      : '—';
    count.hidden = false;
  }
  const categoryMatches = selectedCategory === 'all' ? matchingRegion
    : matchingRegion.filter(server => server.category === selectedCategory);
  const filtered = applyGameFilter(categoryMatches);
  const prioritizeOwnServers = ownServerCategories.has(selectedCategory) && ownServerIps.size > 0;
  filtered.sort((a, b) => {
    if (prioritizeOwnServers) {
      const priority = Number(isOwnServer(b.address)) - Number(isOwnServer(a.address));
      if (priority) return priority;
    }
    const byName = nameOrder.compare(a.name, b.name);
    if (sort.value === 'name') return nameOrder.compare(localizedValue(a, 'name'), localizedValue(b, 'name'));
    return (sort.value === 'quiet' ? a.players - b.players : b.players - a.players) || byName;
  });
  const lastPage = Math.max(1, Math.ceil(filtered.length / perPage));
  currentPage = Math.min(currentPage, lastPage);
  const start = (currentPage - 1) * perPage;
  const end = Math.min(start + perPage, filtered.length);
  const categoryUnavailable = selectedCategory !== 'all' && !availableCategories.has(selectedCategory);
  const pageServers = filtered.slice(start, end);
  visibleServerRows = new Map(pageServers.map(server => [server, createRow(server)]));
  table.replaceChildren(...visibleServerRows.values());
  clearTimeout(translatePageTimer);
  if (language === 'en') {
    translatePageTimer = setTimeout(() => requestEnglishTranslations(pageServers, ['name', 'map']), 350);
  }
  resultState.hidden = filtered.length !== 0;
  if (servers.length && categoryUnavailable) {
    resultState.textContent = labels.categoryUnavailable;
  } else {
    resultState.textContent = servers.length ? labels.noMatches : labels.empty;
  }
  range.textContent = filtered.length
    ? labels.showRange(...[start + 1, end, filtered.length].map(value => numberFormat.format(value)))
    : labels.zero;
  previous.disabled = currentPage <= 1;
  next.disabled = currentPage >= lastPage;
}

function updateListStatus() {
  const hasList = allPlayerTotal !== null;
  if (hasList) {
    const number = document.createElement('strong');
    number.textContent = numberFormat.format(allPlayerTotal);
    onlineTotal.replaceChildren(labels.onlinePrefix, number, labels.onlineSuffix);
    onlineTotal.hidden = false;
  } else {
    resultState.textContent = loadFailed ? labels.retry : labels.loading;
  }
  reloadStatus.hidden = !hasList || !loadFailed;
  reloadStatus.textContent = reloadStatus.hidden ? '' : labels.retryFailed;
}

function filterButton(container, field, value, title, active) {
  const button = document.createElement('button');
  button.type = 'button';
  button.dataset[field] = value;
  button.textContent = title;
  if (field === 'country' && value) {
    const code = document.createElement('span');
    code.className = 'country-code';
    code.textContent = value;
    button.append(code);
  }
  button.setAttribute('aria-pressed', String(active));
  container.append(button);
}

function renderGeography() {
  const continentLabel = selectedContinent === 'all' ? labels.allRegions : labels.regions[selectedContinent];
  geographySelection.textContent = selectedCountry ? countryName(selectedCountry) : continentLabel;
  openGeography.classList.toggle('is-filtered', selectedContinent !== 'all' || selectedCountry !== '');

  continentList.replaceChildren();
  for (const continent of continents) {
    filterButton(continentList, 'continent', continent,
      continent === 'all' ? labels.all : labels.regions[continent], continent === selectedContinent);
  }
  const countries = availableCountries
    .filter(code => selectedContinent === 'all' || countryRegions[code] === selectedContinent)
    .sort((a, b) => nameOrder.compare(countryName(a), countryName(b)));
  countryList.replaceChildren();
  filterButton(countryList, 'country', '', labels.allCountries, !selectedCountry);
  for (const code of countries) {
    filterButton(countryList, 'country', code, countryName(code), code === selectedCountry);
  }
  if (!countries.length) {
    const empty = document.createElement('p');
    empty.textContent = labels.noCountries;
    countryList.append(empty);
  }
}

function selectLanguage(nextLanguage) {
  language = nextLanguage === 'zh-CN' ? nextLanguage : 'en';
  if (language === 'zh-CN') {
    englishTranslationController.abort();
    englishTranslationController = new AbortController();
    translationAttempts.clear();
    activeEnglishTranslations.clear();
    showDescriptionTranslationStatus('');
  }
  labels = copy[language];
  nameOrder = new Intl.Collator(language, { numeric: true });
  numberFormat = new Intl.NumberFormat(language);
  countryNames = new Intl.DisplayNames([language], { type: 'region' });
  document.documentElement.lang = language;
  document.title = labels.title;
  for (const element of document.querySelectorAll('[data-text]')) {
    element.textContent = labels[element.dataset.text];
  }
  renderAiStatus(aiStatus.dataset.state);
  for (const element of document.querySelectorAll('[data-label]')) {
    element.setAttribute('aria-label', labels[element.dataset.label]);
  }
  for (const button of languageButtons) {
    button.setAttribute('aria-pressed', String(button.dataset.language === language));
  }
  search.placeholder = labels.searchPlaceholder;
  copyStatus.textContent = '';
  updateListStatus();
  renderGeography();
  render();
  if (serverDetails.open && detailSelection) {
    renderServerDetails(detailSelection);
    if (language === 'en') requestEnglishTranslations([detailSelection], ['description']);
  }
}

async function loadTranslations() {
  try {
    const response = await fetch('./server-translations.json', { cache: 'no-cache', signal: AbortSignal.timeout(30000) });
    if (!response.ok) return null;
    const data = await response.json();
    return data && typeof data === 'object' && !Array.isArray(data) ? data : null;
  } catch {
    return null;
  }
}

function showDescriptionTranslationStatus(text) {
  detailTranslation.textContent = text;
  detailTranslation.hidden = !text;
}

async function requestEnglishTranslations(records, fields) {
  if (staticShowcase || language !== 'en') return;
  const signal = englishTranslationController.signal;
  const isDescription = fields.includes('description');
  const isOpenDetail = server => serverDetails.open && detailSelection === server;
  const pending = new Map();
  const claimed = [];
  const now = Date.now();
  for (const server of records) {
    for (const field of fields) {
      const text = server[field];
      if (typeof text !== 'string' || !text.trim()) continue;
      const saved = translations[server.address];
      if (saved?.source?.[field] === text && saved[field + 'En']) continue;
      if (!/[^\x00-\x7f]/.test(text)) continue;
      const key = JSON.stringify([server.address, field, text]);
      if (isDescription && isOpenDetail(server)) showDescriptionTranslationStatus('Translating the description…');
      if (activeEnglishTranslations.has(key) || (!isDescription && (translationAttempts.get(key) ?? 0) > now)) continue;
      activeEnglishTranslations.add(key);
      claimed.push(key);
      if (!isDescription) translationAttempts.set(key, now + 45_000);
      if (!pending.has(server)) pending.set(server, new Map());
      pending.get(server).set(field, key);
    }
  }
  if (!pending.size) return;

  try {
    let retryable = true;
    for (const delay of [0, 3000, 8000]) {
      if (delay) await new Promise(resolve => setTimeout(resolve, delay));
      if (signal.aborted) return;
      for (const server of pending.keys()) {
        if (isDescription ? !isOpenDetail(server) : !visibleServerRows.has(server)) pending.delete(server);
      }
      if (!pending.size) break;

      let data;
      try {
        const response = await fetch('./translate.php', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ language: 'en', addresses: Array.from(pending.keys(), server => server.address), fields }),
          signal: AbortSignal.any([signal, AbortSignal.timeout(35_000)])
        });
        retryable = response.status === 429 || response.status >= 500;
        if (response.ok) data = await response.json();
      } catch {
        retryable = true;
      }
      if (signal.aborted) return;
      if (data?.translations) {
        retryable = data.partial === true;
        for (const [server, keys] of pending) {
          const entry = data.translations[server.address];
          let changed = false;
          for (const [field, key] of keys) {
            const translated = entry?.[field + 'En'];
            if (entry?.source?.[field] !== server[field] || typeof translated !== 'string' || !translated.trim()) continue;
            const saved = translations[server.address] ??= { source: {} };
            if (saved.source[field] !== server[field]) {
              delete saved[field + 'Zh'];
              delete saved[field + 'En'];
            }
            saved.source[field] = server[field];
            saved[field + 'En'] = translated;
            translationAttempts.delete(key);
            keys.delete(field);
            changed = true;
          }
          if (!keys.size) pending.delete(server);
          if (!changed) continue;
          const row = visibleServerRows.get(server);
          if (row) updateRowText(server, row);
          if (isOpenDetail(server)) {
            renderServerDetails(server);
            if (isDescription) showDescriptionTranslationStatus('');
          }
        }
      }
      if (!retryable || !pending.size) break;
    }
    if (isDescription && pending.has(detailSelection) && isOpenDetail(detailSelection)) {
      showDescriptionTranslationStatus(retryable ? 'English translation is temporarily unavailable.' : '');
    }
  } finally {
    if (!signal.aborted) for (const key of claimed) activeEnglishTranslations.delete(key);
  }
}

async function refreshOwnServerIps() {
  if (staticShowcase) return;
  if (ownServerRequestPending) return;
  ownServerRequestPending = true;
  let addresses = [];
  try {
    const response = await fetch('./own-server-ips.php', { signal: AbortSignal.timeout(4000) });
    if (response.ok) {
      const data = await response.json();
      if (Array.isArray(data?.addresses)) {
        addresses = data.addresses.filter(address => typeof address === 'string');
      }
    }
  } catch {
    // A failed lookup leaves the list in its normal sort order.
  } finally {
    ownServerRequestPending = false;
  }
  const updated = new Set(addresses);
  const changed = updated.size !== ownServerIps.size || addresses.some(ip => !ownServerIps.has(ip));
  ownServerIps = updated;
  if (changed && ownServerCategories.has(selectedCategory)) render();
}

async function load() {
  refresh.disabled = true;
  try {
    const [response, localized] = await Promise.all([
      fetch('./servers.json', { cache: 'no-cache', signal: AbortSignal.timeout(10000) }),
      loadTranslations()
    ]);
    if (!response.ok) throw new Error('Snapshot unavailable');
    const data = await response.json();
    const time = new Date(data.updatedAt);
    if (!Array.isArray(data.servers) || !Number.isFinite(time.getTime())) throw new Error('Invalid snapshot');
    servers = data.servers;
    if (localized) {
      for (const [address, entry] of Object.entries(localized)) {
        const saved = translations[address];
        translations[address] = {
          ...saved,
          ...entry,
          source: { ...saved?.source, ...entry.source }
        };
      }
    }
    allPlayerTotal = servers.reduce((total, server) => total + (Number(server.players) || 0), 0);
    countryRegions = data.countryRegions || {};
    availableCountries = [...new Set(servers.map(server => normalizedCountry(server.country)).filter(Boolean))];
    availableCategories = new Set(servers.map(server => server.category));
    loadFailed = false;
    renderGeography();
    render();
    await refreshOwnServerIps();
  } catch {
    loadFailed = true;
  } finally {
    updateListStatus();
    refresh.disabled = false;
  }
}

function resetList() {
  currentPage = 1;
  render();
}

async function refreshBlacklistTotal() {
  if (staticShowcase) return;
  if (blacklistRequestPending) return;
  blacklistRequestPending = true;
  try {
    const response = await fetch('./blacklist-total.php', {
      cache: 'no-store',
      signal: AbortSignal.timeout(8000)
    });
    if (!response.ok) return;
    const data = await response.json();
    if (data?.ok !== true || !Number.isSafeInteger(data.total) || data.total < 0) return;
    const total = String(data.total);
    if (blacklistTotal.textContent !== total) blacklistTotal.textContent = total;
  } catch {
    // Keep the last successful count while the service reconnects.
  } finally {
    blacklistRequestPending = false;
  }
}

function renderAiStatus(state) {
  if (!Object.hasOwn(labels.aiStatus, state)) state = 'offline';
  aiStatus.dataset.state = state;
  const description = labels.aiTranslation + ' · ' + labels.aiStatus[state];
  if (aiStatusDescription.textContent !== description) aiStatusDescription.textContent = description;
}

async function refreshAiStatus() {
  try {
    const response = await fetch('./translate.php?health=1', {
      cache: 'no-store',
      signal: AbortSignal.timeout(16000)
    });
    const data = response.ok ? await response.json() : null;
    renderAiStatus(data?.status);
  } catch {
    renderAiStatus('offline');
  } finally {
    setTimeout(refreshAiStatus, 60000);
  }
}

search.addEventListener('input', resetList);
sort.addEventListener('change', resetList);
previous.addEventListener('click', () => { currentPage--; render(); });
next.addEventListener('click', () => { currentPage++; render(); });
refresh.addEventListener('click', () => {
  load();
  refreshBlacklistTotal();
});
for (const button of languageButtons) {
  button.addEventListener('click', () => {
    selectLanguage(button.dataset.language);
    try { localStorage.setItem(languageKey, language); } catch { /* Storage can be disabled. */ }
  });
}
for (const button of categoryButtons) {
  button.addEventListener('click', () => {
    if (selectedCategory !== button.dataset.category) selectedGameFilter = 'all';
    selectedCategory = button.dataset.category;
    for (const option of categoryButtons) option.setAttribute('aria-pressed', String(option === button));
    resetList();
  });
}
gameFilterOptions.addEventListener('click', event => {
  const button = event.target.closest('button[data-game-filter]');
  if (!button) return;
  selectedGameFilter = button.dataset.gameFilter;
  resetList();
});
openGeography.addEventListener('click', () => {
  geography.showModal();
  openGeography.setAttribute('aria-expanded', 'true');
  continentList.querySelector('[aria-pressed="true"]')?.focus();
});
geography.addEventListener('close', () => openGeography.setAttribute('aria-expanded', 'false'));
continentList.addEventListener('click', event => {
  const button = event.target.closest('button[data-continent]');
  if (!button) return;
  if (selectedContinent !== button.dataset.continent) selectedCountry = '';
  selectedContinent = button.dataset.continent;
  renderGeography();
  continentList.querySelector('[aria-pressed="true"]')?.focus();
  resetList();
});
countryList.addEventListener('click', event => {
  const button = event.target.closest('button[data-country]');
  if (!button) return;
  selectedCountry = button.dataset.country;
  geography.close();
  renderGeography();
  resetList();
});
table.addEventListener('click', async event => {
  const button = event.target.closest('button[data-address]');
  if (!button) return;
  const command = 'client.connect ' + button.dataset.address;
  try {
    await navigator.clipboard.writeText(command);
    button.textContent = labels.copied;
    copyStatus.textContent = labels.copiedStatus;
    setTimeout(() => { button.textContent = labels.copy; }, 1800);
  } catch {
    window.prompt(labels.copyPrompt, command);
  }
});

if (!('closedBy' in serverDetails)) {
  const isBackdrop = event => {
    if (event.target !== serverDetails) return false;
    const { left, right, top, bottom } = serverDetails.getBoundingClientRect();
    return event.clientX < left || event.clientX >= right || event.clientY < top || event.clientY >= bottom;
  };
  let pressedBackdrop = false;
  serverDetails.addEventListener('pointerdown', event => { pressedBackdrop = isBackdrop(event); });
  serverDetails.addEventListener('click', event => {
    if (pressedBackdrop && isBackdrop(event)) serverDetails.close();
    pressedBackdrop = false;
  });
}

connectServer.addEventListener('click', async () => {
  const selection = detailSelection;
  if (!selection) return;
  connectServer.disabled = true;
  let copied = false;
  try {
    await navigator.clipboard.writeText(selection.address);
    copied = true;
  } catch {
    // The address stays selectable when the browser blocks clipboard access.
  }
  if (selection !== detailSelection || !serverDetails.open) return;
  detailStatus.dataset.state = copied ? 'success' : 'error';
  detailStatus.textContent = copied ? labels.addressCopied : labels.addressCopyFailed;
  connectServer.disabled = false;
});

let savedLanguage;
try { savedLanguage = localStorage.getItem(languageKey); } catch { /* Use the default language. */ }
selectLanguage(savedLanguage);
load();
if (!staticShowcase) {
  refreshBlacklistTotal();
  refreshAiStatus();
  setInterval(refreshBlacklistTotal, 10000);
  setInterval(refreshOwnServerIps, ownServerRefreshInterval);
}
