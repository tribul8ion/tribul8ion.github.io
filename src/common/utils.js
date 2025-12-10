// Shorthand destructuring for JSON methods
const { parse, stringify } = JSON;

/**
 * Utility for querying DOM elements using document.querySelector(All)
 * Returns a single element or an array, depending on the options provided
 * @param {string} e - CSS selector string
 * @param {Object} options - Query options object
 * @param {boolean} options.includeAll - Whether to return all matching elements
 * @returns {HTMLElement | Array<HTMLElement>} Single element or array of elements
 */
const $ = (e, options) => {
  const elems = document.querySelectorAll(e);
  if (options?.includeAll || elems.length > 1) return elems;
  return elems[0];
};

/**
 * Return all child elements of a parent node as an array
 * @returns {Array<HTMLElement>} Array of child elements
 */
Element.prototype.nodes = function () {
  return Array.prototype.slice.call(this.children);
};

/**
 * Function to tone down vibrant colors by reducing saturation and brightness
 * @param {string} hexColor - Hex color string (e.g., "#FF0000")
 * @returns {string} - Toned down hex color
 */
function toneDownColor(hexColor) {
  // If it's not a hex color, return as is
  if (!hexColor || !hexColor.startsWith('#')) {
    return hexColor;
  }
  
  // Remove # and parse the hex values
  const hex = hexColor.replace('#', '');
  let r = parseInt(hex.substring(0, 2), 16);
  let g = parseInt(hex.substring(2, 4), 16);
  let b = parseInt(hex.substring(4, 6), 16);
  
  // Convert RGB to HSL
  r /= 255;
  g /= 255;
  b /= 255;
  
  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  let h, s, l = (max + min) / 2;
  
  if (max === min) {
    h = s = 0; // achromatic
  } else {
    const d = max - min;
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
    
    switch (max) {
      case r: h = (g - b) / d + (g < b ? 6 : 0); break;
      case g: h = (b - r) / d + 2; break;
      case b: h = (r - g) / d + 4; break;
    }
    
    h /= 6;
  }
  
  // Reduce saturation and lightness to tone down the color
  s = Math.max(0, s * 0.4); // Reduce saturation by 60%
  l = Math.min(0.8, l * 0.8); // Reduce lightness and cap it
  
  // Convert back to RGB
  let r1, g1, b1;
  
  if (s === 0) {
    r1 = g1 = b1 = l; // achromatic
  } else {
    const hue2rgb = (p, q, t) => {
      if (t < 0) t += 1;
      if (t > 1) t -= 1;
      if (t < 1/6) return p + (q - p) * 6 * t;
      if (t < 1/2) return q;
      if (t < 2/3) return p + (q - p) * (2/3 - t) * 6;
      return p;
    };
    
    const q = l < 0.5 ? l * (1 + s) : l + s - l * s;
    const p = 2 * l - q;
    
    r1 = hue2rgb(p, q, h + 1/3);
    g1 = hue2rgb(p, q, h);
    b1 = hue2rgb(p, q, h - 1/3);
  }
  
  // Convert to hex
  const toHex = (c) => {
    const hex = Math.round(c * 255).toString(16);
    return hex.length === 1 ? '0' + hex : hex;
  };
  
  return `#${toHex(r1)}${toHex(g1)}${toHex(b1)}`;
}