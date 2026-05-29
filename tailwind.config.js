module.exports = {
  content: ['./App.tsx', './components/**/*.{js,jsx,ts,tsx}'],
  presets: [require('nativewind/preset')],
  theme: {
    extend: {
      colors: {
        background: '#0D0F1A',
        surface:    '#1A1F35',
        primary:    '#8C1A26',
        checked:    '#00C9A7',
        unchecked:  '#C04B5A',
        'progress-track': '#2D2D50',
        'text-primary':   '#FFFFFF',
        'text-checked':   '#6B6B8A',
        'text-label':     '#9E9EBB',
        border:     '#2A2D45',
        'badge-bg': '#252840',
        icon:       '#6B6B8A',
      },
    },
  },
  plugins: [],
};
