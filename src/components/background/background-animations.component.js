class BackgroundAnimations extends Component {
  refs = {
    particlesJS: 'particles-js'
  };

  constructor() {
    super();
    this.particlesInstance = null; // Храним инстанс
    this.animationConfig = CONFIG.animations;
    this.themeConfig = CONFIG.theme;
  }

  imports() {
    return [];
  }

  // Добавляем стили для красивого свечения
  style() {
    return `
      #particles-js {
        display: ${this.animationConfig.enabled ? 'block' : 'none'};
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        z-index: -1;
        pointer-events: none; /* Чтобы клики проходили сквозь */
        
        /* Магия огня: */
        background: transparent;
        mix-blend-mode: screen; /* Делает черный прозрачным, цвета суммируются */
        filter: blur(0.8px); /* Легкое размытие для эффекта свечения */
      }
    `;
  }

  getSpeedMultiplier() {
    switch (this.animationConfig.speed) {
      case 'slow': return 0.5; // Огоньки ленивые
      case 'fast': return 1.5; // Сильная тяга
      default: return 1;
    }
  }

  getIntensityMultiplier() {
    switch (this.animationConfig.intensity) {
      case 'low': return 0.5;
      case 'high': return 1.5;
      default: return 1;
    }
  }

  // КОНФИГУРАЦИЯ "ИСКРЫ КОСТРА"
  getParticlesConfig() {
    const speedMult = this.getSpeedMultiplier();
    const densityMult = this.getIntensityMultiplier();

    return {
      particles: {
        number: {
          value: 80 * densityMult, // Количество искр
          density: { enable: true, value_area: 800 }
        },
        color: {
          // Палитра огня: оранжевый, красно-оранжевый, золотой, красный
          value: ["#ff9c00", "#ff3b00", "#ff6b00", "#ff0000", "#ffd100"]
        },
        shape: {
          type: "circle", 
        },
        opacity: {
          value: 1, // Начинаем с полной яркости
          random: true, // Некоторые тусклее
          anim: {
            enable: true,
            speed: 1 * speedMult,
            opacity_min: 0, // Исчезают полностью (сгорают)
            sync: false
          }
        },
        size: {
          value: 3, // Размер искр
          random: true, // Искры разного размера
          anim: {
            enable: true,
            speed: 3 * speedMult, // Быстро уменьшаются
            size_min: 0.1, // Сгорают в ноль
            sync: false
          }
        },
        line_linked: {
          enable: false // У огня нет линий
        },
        move: {
          enable: true,
          speed: 3 * speedMult, // Скорость полета вверх
          direction: "top",     // Летят вверх
          random: true,         // Хаотичное дрожание (как от жара)
          straight: false,      // Не по линейке
          out_mode: "out",      // Улетают за экран
          bounce: false,
        }
      },
      interactivity: {
        detect_on: "window", // Ловим мышь по всему окну
        events: {
          onhover: {
            enable: true,
            mode: "bubble" // При наведении раздуваем искры (эффект ветра/тяги)
          },
          onclick: { enable: false },
          resize: true
        },
        modes: {
          bubble: {
            distance: 200,
            size: 6,      // Искры становятся крупнее рядом с курсором
            duration: 2,
            opacity: 1,
            speed: 3
          }
        }
      },
      retina_detect: true
    };
  }

  initParticles() {
    // Проверка наличия библиотеки и контейнера
    if (typeof particlesJS === 'undefined' || !document.getElementById('particles-js')) {
      // Если контейнер еще не создан или библиотека не загружена, ждем немного
      setTimeout(() => this.initParticles(), 100); 
      return;
    }

    // Очищаем старый инстанс если есть (хотя destroy должен был сработать)
    /* В particles.js нет прямого метода очистки инстанса из переменной, 
       но pJS объект перезапишется при новом вызове */
       
    try {
      this.particlesInstance = particlesJS('particles-js', this.getParticlesConfig());
    } catch (e) {
      console.error("Particles load error", e);
    }
  }

  // ... (Твои методы getAnimationStyles, template остаются без изменений) ...

  getAnimationStyles() {
    // Оставляем твою логику, сократил для читаемости
    switch (this.animationConfig.type) {
      case 'minimal': return `body::before { background: #111; } #particles-js { display: none; }`;
      case 'particles': return `#particles-js { display: block; }`;
      default: return `#particles-js { display: none; }`;
    }
  }

  template() {
    // Контейнер создается здесь
    return `<div id="particles-js"></div>`;
  }

  setEvents() {
    document.addEventListener('themeChanged', (e) => {
      // Если тема меняется, можно менять цвета частиц (опционально)
      // this.updateTheme(e.detail.theme); 
    });
  
    document.addEventListener('animationChanged', (e) => {
      const enabled = e.detail.enabled;
      const container = document.getElementById('particles-js');
      
      // Обновляем конфиг
      this.animationConfig = CONFIG.animations; 

      if (container) container.style.display = enabled ? 'block' : 'none';
      
      if (enabled) {
        // Перезапускаем с новыми настройками (скорость/интенсивность)
        this.initParticles();
      }
    });
  }

  toggleAnimations() {
    this.animationConfig.enabled = !this.animationConfig.enabled;
    CONFIG.animations = this.animationConfig;
    
    document.dispatchEvent(new CustomEvent('animationChanged', {
      detail: this.animationConfig
    }));
    
    this.updateAnimations();
  }

  updateAnimations() {
    this.render();
  }

  connectedCallback() {
    this.render().then(() => {
      this.setEvents();
      if (this.animationConfig.enabled) {
        this.initParticles();
      }
    });
  }
}