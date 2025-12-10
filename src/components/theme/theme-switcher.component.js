// Theme Switcher component for switching between different color themes
class ThemeSwitcher extends Component {
  // References to DOM elements for the theme switcher component
  refs = {
    themeSelect: ".theme-select",
    themeButton: ".theme-button",
  };

  /**
   * Initialise the theme switcher component
   */
  constructor() {
    super();
  }

  /**
   * Import required fonts and icons for the theme switcher display
   * @returns {Array<string>} Array of resource imports
   */
  imports() {
    return [this.getIconResource('material'), this.getFontResource('roboto')];
  }

  /**
   * Define the style for the theme switcher component using the current palette
   * @returns {string} CSS styles for the theme switcher component
   */
  style() {
    return `
      .theme-container {
        display: flex;
        align-items: center;
        height: 100%;
        position: relative;
      }

      .theme-button {
        background: ${CONFIG.palette.surface1};
        border: 1px solid ${CONFIG.palette.surface2};
        color: ${CONFIG.palette.text};
        cursor: pointer;
        border-radius: 4px;
        padding: 0 10px;
        height: 24px;
        display: flex;
        align-items: center;
        font-size: 10pt;
        font-family: 'Roboto', sans-serif;
        transition: all 0.2s;
      }

      .theme-button:hover {
        background: ${CONFIG.palette.surface0};
      }

      .theme-select {
        position: absolute;
        bottom: 100%;
        left: 0;
        background: ${CONFIG.palette.base};
        border: 1px solid ${CONFIG.palette.surface2};
        border-radius: 4px;
        padding: 5px 0;
        min-width: 150px;
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.3);
        z-index: 1000;
        display: none;
      }

      .theme-select.show {
        display: block;
      }

      .theme-option {
        padding: 8px 12px;
        cursor: pointer;
        color: ${CONFIG.palette.text};
        font-family: 'Roboto', sans-serif;
        font-size: 10pt;
      }

      .theme-option:hover {
        background: ${CONFIG.palette.surface0};
      }

      .theme-icon {
        font-size: 12pt;
        margin-right: 5px;
      }
    `;
  }

  /**
   * Render the theme switcher template
   * @returns {string} HTML template for the theme switcher component
   */
  template() {
    return `
      <div class="theme-container">
        <button class="+ theme-button">
          <span class="material-icons theme-icon">palette</span>
        </button>
        <div class="+ theme-select">
          ${this.renderThemeOptions()}
        </div>
      </div>
    `;
  }

  /**
   * Render available theme options
   * @returns {string} HTML for theme options
   */
  renderThemeOptions() {
    // List of popular themes that are available in the palette
    const themes = [
      { name: "GitHub Dark", value: "githubDark" },
      { name: "Catppuccin Latte", value: "latte" },
      { name: "Catppuccin Frappe", value: "frappe" },
      { name: "Catppuccin Macchiato", value: "macchiato" },
      { name: "Catppuccin Mocha", value: "mocha" },
      { name: "Dracula", value: "dracula" },
      { name: "Dracula Soft", value: "draculaSoft" },
      { name: "Tokyo Night", value: "tokyoNight" },
      { name: "Tokyo Night Storm", value: "tokyoNightStorm" },
      { name: "Nord", value: "nord" },
      { name: "One Dark Pro", value: "oneDarkPro" },
      { name: "Atom One Dark", value: "atomOneDark" },
      { name: "Monokai Pro", value: "monokaiPro" },
      { name: "Monokai Classic", value: "monokaiClassic" },
      { name: "Solarized Dark", value: "solarizedDark" },
      { name: "Gruvbox Dark", value: "gruvboxDark" },
      { name: "Everforest Dark", value: "everforestDark" },
      { name: "Rosé Pine", value: "rosePine" },
      { name: "Rosé Pine Moon", value: "rosePineMoon" },
      { name: "Kanagawa", value: "kanagawa" },
      { name: "Kanagawa Dragon", value: "kanagawaDragon" },
      { name: "Ayu Dark", value: "ayuDark" },
      { name: "Material Darker", value: "materialDarker" }
    ];

    return themes.map(theme => `
      <div class="theme-option" data-theme="${theme.value}">
        ${theme.name}
      </div>
    `).join('');
  }

  /**
   * Set up event listeners for theme switching
   * @returns {void}
   */
  setEvents() {
    const themeButton = this.shadow.querySelector('.theme-button');
    const themeSelect = this.shadow.querySelector('.theme-select');
    const themeOptions = this.shadow.querySelectorAll('.theme-option');

    // Toggle theme selector visibility
    themeButton.addEventListener('click', (e) => {
      e.stopPropagation();
      themeSelect.classList.toggle('show');
    });

    // Close selector when clicking elsewhere
    document.addEventListener('click', (e) => {
      if (!this.shadow.contains(e.target)) {
        themeSelect.classList.remove('show');
      }
    });

    // Handle theme selection
    themeOptions.forEach(option => {
      option.addEventListener('click', (e) => {
        const themeValue = option.getAttribute('data-theme');
        this.switchTheme(themeValue);
        themeSelect.classList.remove('show');
      });
    });
  }

  /**
   * Switch to a different theme
   * @param {string} themeName - The name of the theme to switch to
   * @returns {void}
   */
  switchTheme(themeName) {
    // Save the selected theme to localStorage
    localStorage.setItem('selectedTheme', themeName);
    
    // Reload the page to apply the new theme
    window.location.reload();
  }

  /**
   * Initialise the theme switcher
   * @returns {void}
   */
  connectedCallback() {
    this.render().then(() => {
      this.setEvents();
    });
  }
}