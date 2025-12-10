class ParticlesJS extends Component {
  refs = {
    container: '#particles-js'
  };

  constructor() {
    super();
    this.particlesInstance = null;
    this.currentTheme = CONFIG.theme?.name || 'default';
    this.retryCount = 0;
    this.maxRetries = 50;
  }

  getParticlesConfig() {
    return {
      particles: {
        number: { 
          value: 900, 
          density: { enable: true, value_area: 3000 } 
        },
        color: { 
          // Fire palette: orange, red-orange, golden, red
          value: ["#ff9c00", "#ff3b00", "#ff6b00", "#ff0000", "#ffd100"]
        },
        shape: {
          type: "circle",
          stroke: { width: 0, color: "#000000" },
          polygon: { nb_sides: 3 },
          image: { src: "img/github.svg", width: 100, height: 100 }
        },
        opacity: {
          value: 0.5,
          random: true,
          anim: { enable: false, speed: 1, opacity_min: 0.1, sync: false }
        },
        size: {
          value: 1.5,
          random: true,
          anim: { enable: true, speed: 2, size_min: 0, sync: false }
        },
        line_linked: {
          enable: false,
          distance: 500,
          color: "#ffffff",
          opacity: 0.4,
          width: 2
        },
        move: {
          enable: true,
          speed: 3.8914764163227265,
          direction: "top",
          random: true,
          straight: false,
          out_mode: "out",
          bounce: false,
          attract: { enable: false, rotateX: 600, rotateY: 1200 }
        }
      },
      interactivity: {
        detect_on: "canvas",
        events: {
          onhover: { enable: false, mode: "bubble" },
          onclick: { enable: false, mode: "repulse" },
          resize: true
        },
        modes: {
          grab: { distance: 400, line_linked: { opacity: 0.5 } },
          bubble: { distance: 400, size: 4, duration: 0.3, opacity: 1, speed: 3 },
          repulse: { distance: 200, duration: 0.4 },
          push: { particles_nb: 4 },
          remove: { particles_nb: 2 }
        }
      },
      retina_detect: true
    };
  }
  

  initParticles() {
    this.retryCount++;
    if (this.retryCount > this.maxRetries) return;

    if (typeof particlesJS === 'undefined') {
      setTimeout(() => this.initParticles(), 100);
      return;
    }

    const container = document.getElementById('particles-js');
    if (!container) {
      setTimeout(() => this.initParticles(), 100);
      return;
    }

    try {
      this.particlesInstance = particlesJS('particles-js', this.getParticlesConfig());
    } catch (error) {
      console.error('Error initializing particles.js:', error);
    }
  }

  updateTheme(themeName) {
    this.currentTheme = themeName;
    if (this.particlesInstance) {
      this.particlesInstance.pJS.fn.particlesRefresh();
    }
  }

  setEvents() {
    document.addEventListener('themeChanged', (e) => {
      this.updateTheme(e.detail.theme);
    });
  }

  connectedCallback() {
    this.createParticlesContainer();
    this.setEvents();
    setTimeout(() => this.initParticles(), 150);
  }

  createParticlesContainer() {
    let container = document.getElementById('particles-js');
    if (!container) {
      container = document.createElement('div');
      container.id = 'particles-js';
      container.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        z-index: -1;
        pointer-events: none;
        background-color: transparent;
        background-image: url("");
        background-repeat: no-repeat;
        background-size: cover;
        background-position: 50% 50%;
        mix-blend-mode: screen;
        filter: blur(0.5px);
      `;
      document.body.appendChild(container);
    }
  }

  disconnectedCallback() {
    if (this.particlesInstance) {
      this.particlesInstance.pJS.fn.vendors.destroypJS();
    }
  }
}
