import typography from '@tailwindcss/typography';

// Neutrals are a cool ink gray (hue 262) with very little chroma, so text and
// borders read crisp against a near-white page and the red accent stands out.
// `slate` is overridden in place so existing classes pick it up.
const neutral = (l, c = 0.008) => `oklch(${l} ${c} 262 / <alpha-value>)`;

/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: [
          '"Montserrat"',
          'ui-sans-serif',
          'system-ui',
          'sans-serif',
        ],
        serif: ['Literata', 'ui-serif', 'Georgia', 'serif'],
        mono: ['ui-monospace', 'SFMono-Regular', 'Menlo', 'monospace'],
      },
      colors: {
        slate: {
          50: neutral(0.982, 0.003),
          100: neutral(0.962, 0.004),
          200: neutral(0.918, 0.006),
          300: neutral(0.86, 0.009),
          400: neutral(0.7, 0.014),
          500: neutral(0.53, 0.018),
          600: neutral(0.43, 0.02),
          700: neutral(0.34, 0.022),
          800: neutral(0.25, 0.022),
          900: neutral(0.18, 0.022),
          950: neutral(0.14, 0.02),
        },
        // "Kırmızı kalem": the red correction pen. Deeper than flag red so it
        // reads as an editor's mark, not an alarm.
        brand: {
          50: 'oklch(0.97 0.014 26 / <alpha-value>)',
          100: 'oklch(0.94 0.03 26 / <alpha-value>)',
          200: 'oklch(0.88 0.06 26 / <alpha-value>)',
          300: 'oklch(0.79 0.1 26 / <alpha-value>)',
          400: 'oklch(0.67 0.16 26 / <alpha-value>)',
          500: 'oklch(0.6 0.215 27 / <alpha-value>)',
          600: 'oklch(0.55 0.215 27 / <alpha-value>)',
          700: 'oklch(0.47 0.19 27 / <alpha-value>)',
          800: 'oklch(0.38 0.14 26 / <alpha-value>)',
          900: 'oklch(0.3 0.1 26 / <alpha-value>)',
        },
        // Money kept: savings, exemptions, net amounts.
        gain: {
          50: 'oklch(0.97 0.02 160 / <alpha-value>)',
          100: 'oklch(0.93 0.045 160 / <alpha-value>)',
          600: 'oklch(0.5 0.11 160 / <alpha-value>)',
          700: 'oklch(0.43 0.1 160 / <alpha-value>)',
          800: 'oklch(0.36 0.08 160 / <alpha-value>)',
        },
        canvas: 'oklch(0.992 0.002 262 / <alpha-value>)',
      },
      zIndex: {
        dropdown: '30',
        sticky: '40',
        overlay: '50',
        modal: '60',
      },
      transitionTimingFunction: {
        'out-quart': 'cubic-bezier(0.25, 1, 0.5, 1)',
      },
    },
  },
  plugins: [typography],
};
