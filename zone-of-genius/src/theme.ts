// Zone of Genius look. Placeholder Da Tycoon palette: swap these values for the brand's
// own and the whole app follows.
export const colors = {
  bg: '#0D0D0D',
  surface: '#1A1A1A',
  surfaceRaised: '#242424',
  border: '#2E2E2E',
  text: '#FAFAF8',
  textMuted: '#9A9A97',
  accent: '#D4AF37', // gold
  accentText: '#0D0D0D',
  status: {
    open: '#6B6B68',
    done: '#4CAF7A',
    partial: '#E0A93B',
    missed: '#E05A4F',
  },
} as const;

export const space = { xs: 4, sm: 8, md: 12, lg: 16, xl: 24, xxl: 32 } as const;
export const radius = { sm: 8, md: 12, lg: 16 } as const;
