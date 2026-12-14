/** Relative luminance (WCAG) for a 6-digit hex without `#`. */
export function hexLuminance(hex) {
  const clean = String(hex || '').replace('#', '');
  if (clean.length < 6) {
    return 0;
  }

  const channel = (start) => {
    const value = parseInt(clean.slice(start, start + 2), 16) / 255;
    return value <= 0.03928 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4;
  };

  return 0.2126 * channel(0) + 0.7152 * channel(2) + 0.0722 * channel(4);
}

/**
 * Album artwork colors can sit near the dark theme page background.
 * Use a stronger light→base→dark ramp so those buttons stay readable.
 */
export function buildSongButtonGradient(bgColor, theme = 'light') {
  const hex = `#${String(bgColor || '333333').replace('#', '')}`;
  const isDarkArtwork = hexLuminance(hex) < 0.18;

  if (theme === 'dark' && isDarkArtwork) {
    return (
      `linear-gradient(to left, ` +
      `color-mix(in srgb, ${hex} 68%, white 32%) 0%, ` +
      `${hex} 48%, ` +
      `color-mix(in srgb, ${hex} 82%, black 18%) 100%)`
    );
  }

  return (
    `linear-gradient(to left, ${hex} 0%, color-mix(in srgb, ${hex}, black 10%) 90%)`
  );
}
