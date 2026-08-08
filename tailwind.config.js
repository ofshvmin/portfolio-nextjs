/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          background: 'var(--color-background)',
          surface: 'var(--color-surface)',
          'surface-elevated': 'var(--color-surface-elevated)',
          border: 'var(--color-border)',
          'border-hover': 'var(--color-border-hover)',
          'text-primary': 'var(--color-text-primary)',
          'text-secondary': 'var(--color-text-secondary)',
          'text-muted': 'var(--color-text-muted)',
          accent: 'var(--color-accent)',
          'accent-hover': 'var(--color-accent-hover)',
          'accent-subtle': 'var(--color-accent-subtle)',
          'accent-solid': 'var(--color-accent-solid)',
          'on-accent': 'var(--color-on-accent)',
        },
      },
      fontFamily: {
        // Body and UI. Set through next/font in app/layout.tsx.
        sans: ['var(--font-body)', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        // Headlines only — heavier optical presence than the body face.
        display: ['var(--font-display)', 'var(--font-body)', 'sans-serif'],
        // Labels, metadata, tags, and anything numeric.
        mono: ['var(--font-mono)', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      letterSpacing: {
        'display-tight': '-0.035em',
        label: '0.14em',
      },
      // Shadows are tinted with the ground's hue and lit from a single
      // direction — above and slightly left, matching the ambient wash.
      boxShadow: {
        panel:
          '0 1px 2px -1px rgb(var(--shadow-rgb) / 0.10), 0 8px 20px -12px rgb(var(--shadow-rgb) / 0.22)',
        'panel-lift':
          '0 2px 4px -2px rgb(var(--shadow-rgb) / 0.12), 0 18px 36px -18px rgb(var(--shadow-rgb) / 0.30)',
        chrome: '0 10px 30px -20px rgb(var(--shadow-rgb) / 0.45)',
        artifact: '0 24px 48px -24px rgb(var(--shadow-rgb) / 0.45)',
      },
      borderRadius: {
        // Containers sit softer than the elements nested inside them.
        panel: '0.875rem',
        inner: '0.5rem',
      },
      zIndex: {
        base: '0',
        raised: '10',
        chrome: '40',
        overlay: '60',
      },
      transitionTimingFunction: {
        // A spring-adjacent curve: fast departure, settled arrival.
        spring: 'cubic-bezier(0.22, 1, 0.36, 1)',
      },
    },
  },
  plugins: [],
  darkMode: 'class',
}
