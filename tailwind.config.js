export default {
  darkMode: 'selector',
  content: [
    './index.html',
    './src/**/*.{js,ts,jsx,tsx}'
  ],
  theme: {
    container: {
      center: true,
      padding: '2rem',
      screens: {
        '2xl': '1400px'
      }
    },
    extend: {
      colors: {
        background: 'var(--background)',
        foreground: 'var(--foreground)',
        card: 'var(--card)',
        'card-foreground': 'var(--card-foreground)',
        popover: 'var(--popover)',
        'popover-foreground': 'var(--popover-foreground)',
        primary: 'var(--primary)',
        'primary-foreground': 'var(--primary-foreground)',
        secondary: 'var(--secondary)',
        'secondary-foreground': 'var(--secondary-foreground)',
        muted: 'var(--muted)',
        'muted-foreground': 'var(--muted-foreground)',
        accent: 'var(--accent)',
        'accent-foreground': 'var(--accent-foreground)',
        destructive: 'var(--destructive)',
        border: 'var(--border)',
        input: 'var(--input)',
        ring: 'var(--ring)',
        'destructive-foreground': 'var(--destructive-foreground)',
        tochi: {
          green: '#008751',
          'green-dark': '#006B40',
          'green-soft': '#E6F4EE',
          navy: '#102A43',
          'navy-deep': '#0B1F33',
          'navy-light': '#1B3A57',
          'navy-line': '#2A4A6B',
          soft: '#F7F9F7',
          ink: '#17212B'
        }
      },
      fontFamily: {
        sans: ['Poppins', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        heading: ['Poppins', 'ui-sans-serif', 'system-ui', 'sans-serif']
      },
      spacing: {
        gutter: '1.25rem',
        'gutter-md': '2rem',
        section: '3.5rem',
        'section-md': '5rem',
        block: '1.5rem',
        card: '0.875rem',
        stack: '0.5rem'
      },
      borderRadius: {
        control: '0.875rem',
        card: '1.25rem',
        sheet: '1.75rem'
      },
      boxShadow: {
        card: '0 12px 30px -14px rgba(3, 12, 24, 0.7)',
        cta: '0 12px 24px -12px rgba(16, 42, 67, 0.6)',
        sheet: '0 -16px 40px -16px rgba(16, 42, 67, 0.45)',
        glass: '0 24px 60px -24px rgba(0, 0, 0, 0.65), inset 0 1px 0 rgba(255, 255, 255, 0.08)'
      },
      maxWidth: {
        content: '72rem'
      }
    }
  }
}
