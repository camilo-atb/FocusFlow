export default {
  darkMode: 'class',
  content: ['./src/**/*.{html,ts}'],
  theme: {
    extend: {
      colors: {
        background: {
          DEFAULT: '#ffffff',
          dark: '#0b1220',
        },
        'on-background': {
          DEFAULT: '#1b1b23',
          dark: '#e5eefc',
        },

        surface: {
          DEFAULT: '#ffffff',
          dark: '#0f172a',
        },
        'surface-bright': {
          DEFAULT: '#ffffff',
          dark: '#1f2937',
        },
        'surface-dim': {
          DEFAULT: '#dbd8e4',
          dark: '#050d1a',
        },
        'surface-container': {
          DEFAULT: '#efecf8',
          dark: '#111827',
        },
        'surface-container-low': {
          DEFAULT: '#f5f2fe',
          dark: '#0f172a',
        },
        'surface-container-lowest': {
          DEFAULT: '#f8fafc',
          dark: '#1f2937',
        },
        'surface-container-high': {
          DEFAULT: '#e9e6f3',
          dark: '#263544',
        },
        'surface-container-highest': {
          DEFAULT: '#e4e1ed',
          dark: '#2f3d4f',
        },
        'surface-variant': {
          DEFAULT: '#e4e1ed',
          dark: '#334155',
        },

        primary: '#4648d4',
        'on-primary': {
          DEFAULT: '#ffffff',
          dark: '#ffffff',
        },
        'on-surface': {
          DEFAULT: '#1b1b23',
          dark: '#f8fafc',
        },
        'on-surface-variant': {
          DEFAULT: '#464554',
          dark: '#cbd5e1',
        },
      },
    },
  },
  plugins: [],
};
