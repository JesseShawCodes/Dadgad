import { buildSongButtonGradient, hexLuminance } from '../songButtonGradient';

describe('hexLuminance', () => {
  it('treats near-black as low luminance', () => {
    expect(hexLuminance('421D1D')).toBeLessThan(0.18);
    expect(hexLuminance('1D1D1D')).toBeLessThan(0.18);
  });

  it('treats bright colors as high luminance', () => {
    expect(hexLuminance('FFFFFF')).toBeGreaterThan(0.9);
    expect(hexLuminance('FCEA30')).toBeGreaterThan(0.5);
  });
});

describe('buildSongButtonGradient', () => {
  it('keeps the original subtle darken ramp in light mode', () => {
    expect(buildSongButtonGradient('421D1D', 'light')).toBe(
      'linear-gradient(to left, #421D1D 0%, color-mix(in srgb, #421D1D, black 10%) 90%)',
    );
  });

  it('uses a lifted multi-stop ramp for dark artwork in dark mode', () => {
    const gradient = buildSongButtonGradient('421D1D', 'dark');
    expect(gradient).toContain('color-mix(in srgb, #421D1D 68%, white 32%)');
    expect(gradient).toContain('#421D1D 48%');
    expect(gradient).toContain('color-mix(in srgb, #421D1D 82%, black 18%)');
  });

  it('does not lift bright artwork in dark mode', () => {
    expect(buildSongButtonGradient('FCEA30', 'dark')).toBe(
      'linear-gradient(to left, #FCEA30 0%, color-mix(in srgb, #FCEA30, black 10%) 90%)',
    );
  });
});
