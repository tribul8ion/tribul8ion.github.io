// User configuration for the startpage - update the palette, location, and your preferred tabs, categories, and links

// Define preferred palette for light and dark mode
// Available themes:
// 
// Catppuccin:     latte, frappe, mocha, macchiato
// Tokyo Night:   tokyoNight, tokyoNightStorm
// Nord:          nord, nordLight
// Dracula:       dracula, draculaSoft
// GitHub:        githubDark, githubLight
// One/Atom:      oneDarkPro, oneLight, atomOneDark
// Monokai:       monokaiPro, monokaiClassic
// Solarized:     solarizedDark, solarizedLight
// Gruvbox:       gruvboxDark, gruvboxLight
// Everforest:    everforestDark, everforestLight
// Rosé Pine:     rosePine, rosePineMoon, rosePineDawn
// Kanagawa:      kanagawa, kanagawaDragon
// Ayu:           ayuDark, ayuLight, ayuMirage
// Material:      materialDarker, materialPalenight, palenight
// Unique:        synthwave84, cyberpunk, horizon, nightOwl, lightOwl,
//                shadesOfPurple, moonlight, vesper, oxocarbon, blueberry, poimandres

// Make themes globally available for theme switcher
window.latte = latte;
window.frappe = frappe;
window.macchiato = macchiato;
window.mocha = mocha;
window.tokyoNight = tokyoNight;
window.tokyoNightStorm = tokyoNightStorm;
window.nord = nord;
window.dracula = dracula;
window.draculaSoft = draculaSoft;
window.githubDark = githubDark;
window.oneDarkPro = oneDarkPro;
window.atomOneDark = atomOneDark;
window.monokaiPro = monokaiPro;
window.monokaiClassic = monokaiClassic;
window.solarizedDark = solarizedDark;
window.gruvboxDark = gruvboxDark;
window.everforestDark = everforestDark;
window.rosePine = rosePine;
window.rosePineMoon = rosePineMoon;
window.kanagawa = kanagawa;
window.kanagawaDragon = kanagawaDragon;
window.ayuDark = ayuDark;
window.materialDarker = materialDarker;

const preferredLightTheme = kanagawaDragon;
const preferredDarkTheme = kanagawaDragon;

let palette = initThemeSystem(preferredLightTheme, preferredDarkTheme);

const default_configuration = {
  overrideStorage: true,
  temperature: {
    location: "Shushary",
    scale: "C",
  },
  clock: {
    format: "k:i p",
    icon_color: palette.maroon,
  },
  additionalClocks: [
    {
      label: "LA",
      timezone: "America/Los_Angeles",
      format: "h:i",
      icon_color: palette.peach,
    },
  ],
  search: {
    engines: {
      p: ["https://www.perplexity.ai/search/?q=", "PerplexityAI"],
      d: ["https://duckduckgo.com/?q=", "DuckDuckGo"],
      g: ["https://google.com/search?q=", "Google"],
      i: ["https://ya.ru/search/?text=", "ya.ru"],
      y: ["https://youtube.com/results?search_query=", "Youtube"],
      w: ["https://en.wikipedia.org/w/index.php?search=", "Wikipedia"]
    },
    default: "d",
  },
  keybindings: {
    "s": "search-bar",
  },
  disabled: [],
  localIcons: true,
  localFonts: true,
  fastlink: "https://www.google.com",
  openLastVisitedTab: true,
  animations: {
    enabled: true,
    type: "particles",
    speed: "medium",
    intensity: "medium"
  },
  tabs: [
    {
      name: 'social',
      background_url: 'src/img/banners/giphy.gif',
      categories: [{
        name: 'social',
        links: [
          {
            name: '/twitch/',
            url: 'https://twitch.com',
            icon: 'ti ti-brand-twitch'
            // Цвет будет автоматически подобран на основе URL
          },
          {
            name: '/trovo/',
            url: 'https://trovo.live/games/LineageII',
            icon: 'ti ti-brand-trovo'
            // Цвет будет автоматически подобран на основе URL
          },
          {
            name: '/youtube/',
            url: 'https://youtube.com',
            icon: 'ti ti-brand-youtube'
            // Цвет будет автоматически подобран на основе URL
          },
          {
            name: '/pikabu/',
            url: 'http://pikabu.ru/',
            icon: 'book'
            // Цвет будет автоматически подобран на основе URL
          },
          {
            name: '/vk/',
            url: 'https://vk.com',
            icon: 'ti ti-brand-vk'
            // Цвет будет автоматически подобран на основе URL
          }
        ]
      },
      {
        name: 'google',
        links: [
          {
            name: '/google/',
            url: 'http://google.com',
            icon: 'ti ti-brand-google'
            // Цвет будет автоматически подобран на основе URL
          },
          {
            name: '/gmail/',
            url: 'https://mail.google.com/mail/u/0/',
            icon: 'ti ti-brand-gmail'
            // Цвет будет автоматически подобран на основе URL
          },
          {
            name: '/keep/',
            url: 'https://keep.google.com/',
            icon: 'ti ti-notes'
            // Цвет будет автоматически подобран на основе URL
          },
          {
            name: '/photos/',
            url: 'https://photos.google.com/?pli=1/',
            icon: 'ti ti-brand-google-photos'
            // Цвет будет автоматически подобран на основе URL
          },
          {
            name: '/maps/',
            url: 'https://www.google.com/maps',
            icon: 'ti ti-brand-google-maps'
            // Цвет будет автоматически подобран на основе URL
          }
        ]
      },
      {
        name: 'forums',
        links: [
          {
            name: '/darkside/',
            url: 'https://www.darkside.ru/news/',
            icon: 'ti ti-music-check'
            // Цвет будет автоматически подобран на основе URL
          },
          {
            name: '/drive2/',
            url: 'https://www.drive2.ru/',
            icon: 'ti ti-car'
            // Цвет будет автоматически подобран на основе URL
          },
          {
            name: '/4pda/',
            url: 'https://4pda.to/forum/index.php?showtopic=1045442',
            icon: 'ti ti-device-mobile-code'
            // Цвет будет автоматически подобран на основе URL
          },
          {
            name: '/govorim.us/',
            url: 'https://forum.govorimpro.us/',
            icon: 'ti ti-notes'
            // Цвет будет автоматически подобран на основе URL
          },
          {
            name: '/pb/',
            url: 'https://pb.wtf/',
            icon: 'ti ti-world-download'
            // Цвет будет автоматически подобран на основе URL
          },
          {
            name: '/trntgms/',
            url: 'https://torrent-games.net/',
            icon: 'ti ti-world-download'
            // Цвет будет автоматически подобран на основе URL
          },
          {
            name: '/defo/',
            url: 'https://danieldefo.ru/',
            icon: 'ti ti-device-gamepad'
            // Цвет будет автоматически подобран на основе URL
          }
        ]
      }]
    },
    {
      name: 'bkmrks',
      background_url: 'src/img/banners/gif4.gif',
      categories: [
        {
          name: 'rndm',
          links: [
            {
              name: "yamusic",
              url: 'https://music.yandex.ru/home',
              icon: 'ti ti-brand-yandex'
              // Цвет будет автоматически подобран на основе URL
            },
            {
              name: "psdly",
              url: "https://www.psdly.com/",
              icon: "ti ti-brand-producthunt"
              // Цвет будет автоматически подобран на основе URL
            },
            {
              name: "2ch",
              url: "https://2ch.hk/",
              icon: "ti ti-brand-4chan"
              // Цвет будет автоматически подобран на основе URL
            }
          ]
        },
        {
          name: 'other',
          links: [
            {
              name: '/ixbt/',
              url: 'https://www.ixbt.com/',
              icon: 'ti ti-devices-pc'
            },
            {
              name: '/overclockers/',
              url: 'https://forums.overclockers.ru/viewforum.php?f=54&sid=0ec54cd9dfa8519b7f5702a39ba8f2cc',
              icon: 'ti ti-devices-pc'
            },
            {
              name: "mmo-dev",
              url: "https://mmo-dev.info",
              icon: "ti ti-brand-producthunt"
              // Цвет будет автоматически подобран на основе URL
            },
            {
              name: "cybersport",
              url: "https://www.cybersport.ru/tags/dota-2",
              icon: "ti ti-brand-producthunt"
              // Цвет будет автоматически подобран на основе URL
            }
          ]
        }
      ]
    },
    {
      name: 'tech',
      background_url: 'src/img/banners/banner_07.gif',
      categories: [
        {
          name: 'subs',
          links: [
            {
              name: 'goha',
              url: 'https://forums.goha.ru/forumdisplay_0_0_129'
            },
            {
              name: 'r/unixporn',
              url: 'https://www.reddit.com/r/unixporn/'
            },
            {
              name: 'r/mechkbds/',
              url: 'https://www.reddit.com/r/MechanicalKeyboards/',
              icon: 'keyboard'
              // Цвет будет автоматически подобран на основе URL
            },
            {
              name: 'r/programming',
              url: 'https://www.reddit.com/r/programming/'
            }
          ]
        },
        {
          name: 'blogs',
          links: [
            {
              name: 'fasterthanli',
              url: 'https://fasterthanli.me/articles',
              icon: 'anchor'
            },
            {
              name: 'dev.to',
              url: 'https://dev.to'
            },
            {
              name: 'mataroa.blog',
              url: 'https://collection.mataroa.blog'
            }
          ]
        },
        {
          name: 'misc',
          links: [
            {
              name: 'post office',
              url: 'http://afternoon.dynu.com/letterbox.html',
              icon: 'mailbox'
            },
            {
              name: ' docs',
              url: 'https://doc.rust-lang.org/book/',
              icon: 'notebook'
              // Цвет будет автоматически подобран на основе URL
            }
          ]
        }
      ]
    }]
};

const CONFIG = new Config(default_configuration, palette);

const root = document.querySelector(":root");
root.style.setProperty("--bg", palette.mantle);
root.style.setProperty("--accent", palette.green);
