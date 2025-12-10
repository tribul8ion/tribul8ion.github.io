// Палитры цветов для иконок, основанные на популярных брендах
const iconPalettes = {
  // Основные цвета брендов
  brands: {
    // Социальные сети
    twitter: '#1DA1F2',
    facebook: '#1877F2',
    instagram: '#E4405F',
    linkedin: '#0A66C2',
    youtube: '#FF0000',
    twitch: '#9146FF',
    discord: '#5865F2',
    telegram: '#0088CC',
    whatsapp: '#25D366',
    vk: '#0077FF',
    reddit: '#FF4500',
    tiktok: '#000000',
    snapchat: '#FFFC00',
    pinterest: '#BD081C',
    trovo: '#00D4FF',
    pikabu: '#FF6B35',
    
    // Технологические компании
    google: '#4285F4',
    gmail: '#EA4335',
    keep: '#FFBB33',
    photos: '#4285F4',
    maps: '#34A853',
    microsoft: '#00BCF2',
    apple: '#000000',
    amazon: '#FF9900',
    netflix: '#E50914',
    spotify: '#1DB954',
    github: '#181717',
    gitlab: '#FC6D26',
    bitbucket: '#0052CC',
    stackoverflow: '#F58025',
    docker: '#2496ED',
    kubernetes: '#326CE5',
    
    // Облачные сервисы
    aws: '#FF9900',
    azure: '#0078D4',
    gcp: '#4285F4',
    digitalocean: '#0080FF',
    heroku: '#430098',
    vercel: '#000000',
    netlify: '#00C7B7',
    
    // Разработка
    nodejs: '#339933',
    react: '#61DAFB',
    vue: '#4FC08D',
    angular: '#DD0031',
    svelte: '#FF3E00',
    nextjs: '#000000',
    nuxt: '#00DC82',
    express: '#000000',
    mongodb: '#47A248',
    postgresql: '#336791',
    mysql: '#4479A1',
    redis: '#DC382D',
    elasticsearch: '#005571',
    
    // Дизайн и креатив
    figma: '#F24E1E',
    adobe: '#FF0000',
    sketch: '#F7B500',
    canva: '#00C4CC',
    behance: '#1769FF',
    dribbble: '#EA4C89',
    
    // Финансы и криптовалюты
    bitcoin: '#F7931A',
    ethereum: '#627EEA',
    paypal: '#0070BA',
    stripe: '#635BFF',
    coinbase: '#0052FF',
    
    // Игры
    steam: '#171a21',
    epic: '#313131',
    nintendo: '#E60012',
    playstation: '#003791',
    xbox: '#107C10',
    ubisoft: '#000000',
    ea: '#000000',
    
    // Новости и медиа
    cnn: '#CC0000',
    bbc: '#B80000',
    reuters: '#757575',
    bloomberg: '#000000',
    nytimes: '#000000',
    guardian: '#052962',
    
    // Образование
    coursera: '#0056D3',
    udemy: '#A435F0',
    khan: '#14BF96',
    edx: '#02262B',
    mit: '#A31F34',
    stanford: '#8C1515',
    
    // Прочие популярные сервисы
    dropbox: '#0061FF',
    onedrive: '#0078D4',
    box: '#0061D5',
    slack: '#4A154B',
    zoom: '#2D8CFF',
    teams: '#6264A7',
    notion: '#000000',
    trello: '#0079BF',
    asana: '#F06A6A',
    jira: '#0052CC',
    confluence: '#172B4D',
    
    // Российские и украинские сайты
    darkside: '#8B5CF6',      // фиолетовый
    drive2: '#06B6D4',        // голубой
    '4pda': '#00A651',        // зеленый (оставляем)
    govorim: '#F59E0B',       // янтарный
    pb: '#EF4444',            // красный
    torrent: '#10B981',       // изумрудный
    defo: '#8B5CF6',          // фиолетовый
    yandex: '#FF0000',        // красный (оставляем)
    psdly: '#F97316',         // оранжевый
    '2ch': '#6366F1',         // индиго
    ixbt: '#EC4899',          // розовый
    overclockers: '#06B6D4',  // голубой
    'mmo-dev': '#10B981',     // изумрудный
    cybersport: '#F59E0B',    // янтарный
    goha: '#8B5CF6',          // фиолетовый
    fasterthanli: '#EF4444',  // красный
    dev: '#0A0A0A',           // черный (оставляем)
    mataroa: '#6366F1',       // индиго
    postoffice: '#F97316',    // оранжевый
    rust: '#000000',          // черный (оставляем)
    
    // Дополнительные сервисы
    perplexity: '#6366F1',
    duckduckgo: '#DE5833',
    wikipedia: '#000000',
    yaru: '#FF0000'
  }
};

// Функция для получения цвета иконки на основе URL
function getIconColor(url, fallbackColor = '#6B7280') {
  if (!url) return fallbackColor;
  
  const domain = extractDomain(url);
  const brandColor = iconPalettes.brands[domain];
  
  if (brandColor) {
    return brandColor;
  }
  
  // Если точного совпадения нет, попробуем найти по частичному совпадению
  for (const [brand, color] of Object.entries(iconPalettes.brands)) {
    if (domain.includes(brand) || brand.includes(domain)) {
      return color;
    }
  }
  
  // Если ничего не найдено, вернем случайный цвет из палитры
  const allColors = Object.values(iconPalettes.brands);
  const randomIndex = Math.floor(Math.random() * allColors.length);
  return allColors[randomIndex];
}

// Функция для извлечения домена из URL
function extractDomain(url) {
  try {
    const urlObj = new URL(url);
    const hostname = urlObj.hostname.toLowerCase();
    
    // Убираем www. и извлекаем основное имя домена
    const domain = hostname.replace(/^www\./, '');
    
    // Для популярных доменов возвращаем узнаваемое имя
    const domainMap = {
      'google.com': 'google',
      'mail.google.com': 'gmail',
      'keep.google.com': 'keep',
      'photos.google.com': 'photos',
      'maps.google.com': 'maps',
      'youtube.com': 'youtube',
      'github.com': 'github',
      'stackoverflow.com': 'stackoverflow',
      'reddit.com': 'reddit',
      'twitter.com': 'twitter',
      'facebook.com': 'facebook',
      'instagram.com': 'instagram',
      'linkedin.com': 'linkedin',
      'twitch.tv': 'twitch',
      'trovo.live': 'trovo',
      'discord.com': 'discord',
      'telegram.org': 'telegram',
      'vk.com': 'vk',
      'pikabu.ru': 'pikabu',
      'tiktok.com': 'tiktok',
      'netflix.com': 'netflix',
      'spotify.com': 'spotify',
      'amazon.com': 'amazon',
      'microsoft.com': 'microsoft',
      'apple.com': 'apple',
      'aws.amazon.com': 'aws',
      'azure.microsoft.com': 'azure',
      'cloud.google.com': 'gcp',
      'digitalocean.com': 'digitalocean',
      'vercel.com': 'vercel',
      'netlify.com': 'netlify',
      'figma.com': 'figma',
      'adobe.com': 'adobe',
      'canva.com': 'canva',
      'behance.net': 'behance',
      'dribbble.com': 'dribbble',
      'steam.com': 'steam',
      'epicgames.com': 'epic',
      'nintendo.com': 'nintendo',
      'playstation.com': 'playstation',
      'xbox.com': 'xbox',
      'dropbox.com': 'dropbox',
      'onedrive.live.com': 'onedrive',
      'box.com': 'box',
      'slack.com': 'slack',
      'zoom.us': 'zoom',
      'teams.microsoft.com': 'teams',
      'notion.so': 'notion',
      'trello.com': 'trello',
      'asana.com': 'asana',
      'atlassian.com': 'jira',
      'confluence.atlassian.com': 'confluence',
      // Российские и украинские сайты
      'darkside.ru': 'darkside',
      'drive2.ru': 'drive2',
      '4pda.to': '4pda',
      'govorimpro.us': 'govorim',
      'pb.wtf': 'pb',
      'torrent-games.net': 'torrent',
      'danieldefo.ru': 'defo',
      'music.yandex.ru': 'yandex',
      'psdly.com': 'psdly',
      '2ch.hk': '2ch',
      'ixbt.com': 'ixbt',
      'overclockers.ru': 'overclockers',
      'mmo-dev.info': 'mmo-dev',
      'cybersport.ru': 'cybersport',
      'goha.ru': 'goha',
      'fasterthanli.me': 'fasterthanli',
      'dev.to': 'dev',
      'mataroa.blog': 'mataroa',
      'afternoon.dynu.com': 'postoffice',
      'rust-lang.org': 'rust',
      // Поисковые системы
      'perplexity.ai': 'perplexity',
      'duckduckgo.com': 'duckduckgo',
      'wikipedia.org': 'wikipedia',
      'ya.ru': 'yaru'
    };
    
    return domainMap[domain] || domain.split('.')[0];
  } catch (error) {
    console.warn('Invalid URL:', url);
    return 'unknown';
  }
}
