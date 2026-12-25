import type { Theme } from '@unocss/preset-wind4'
import presetWebFonts from '@unocss/preset-web-fonts'
import { createLocalFontProcessor } from '@unocss/preset-web-fonts/local'
import { defineConfig, presetIcons, presetWind4 } from 'unocss'
import { breakpoints } from './src/breakpoints.ts'

const TAILWIND_PALETTES = ['stone']

export default defineConfig<Theme>({
  cli: {
    entry: {
      patterns: ['site/{snippets,templates}/**/*'],
      outFile: 'src/styles/uno.css',
    },
  },
  theme: {
    breakpoint: Object.fromEntries(
      Object.entries(breakpoints).map(([name, width]) => [name, `${width}px`]),
    ),
    colors: {
      primary: {
        DEFAULT: 'var(--un-color-primary)',
        50: 'var(--un-color-primary-50)',
        100: 'var(--un-color-primary-100)',
        200: 'var(--un-color-primary-200)',
        300: 'var(--un-color-primary-300)',
        400: 'var(--un-color-primary-400)',
        500: 'var(--un-color-primary-500)',
        600: 'var(--un-color-primary-600)',
        700: 'var(--un-color-primary-700)',
        800: 'var(--un-color-primary-800)',
        900: 'var(--un-color-primary-900)',
      },
      accent: {
        DEFAULT: 'var(--un-color-accent)',
        50: 'var(--un-color-accent-50)',
        100: 'var(--un-color-accent-100)',
        200: 'var(--un-color-accent-200)',
        300: 'var(--un-color-accent-300)',
        400: 'var(--un-color-accent-400)',
        500: 'var(--un-color-accent-500)',
        600: 'var(--un-color-accent-600)',
        700: 'var(--un-color-accent-700)',
        800: 'var(--un-color-accent-800)',
        900: 'var(--un-color-accent-900)',
      },
      theme: {
        base: 'var(--un-color-text)',
        background: 'var(--un-color-background)',
      },
      contrast: {
        lowest: 'var(--un-color-contrast-lowest)',
        lower: 'var(--un-color-contrast-lower)',
        low: 'var(--un-color-contrast-low)',
        soft: 'var(--un-color-contrast-soft)',
        medium: 'var(--un-color-contrast-medium)',
        high: 'var(--un-color-contrast-high)',
        higher: 'var(--un-color-contrast-higher)',
      },
    },
    radius: {
      DEFAULT: '0.125rem',
    },
    text: {
      xs: { fontSize: '0.75rem', lineHeight: 'var(--un-line-height-normal)' },
      sm: { fontSize: '0.875rem', lineHeight: 'var(--un-line-height-normal)' },
      base: { fontSize: '1rem', lineHeight: 'var(--un-line-height-normal)' },
      lg: {
        fontSize: 'var(--un-text-lg)',
        lineHeight: 'var(--un-line-height-heading)',
      },
      xl: {
        fontSize: 'var(--un-text-xl)',
        lineHeight: 'var(--un-line-height-heading)',
      },
      '2xl': {
        fontSize: 'var(--un-text-2xl)',
        lineHeight: 'var(--un-line-height-heading)',
      },
      '3xl': {
        fontSize: 'var(--un-text-3xl)',
        lineHeight: 'var(--un-line-height-heading)',
      },
      '4xl': {
        fontSize: 'var(--un-text-4xl)',
        lineHeight: 'var(--un-line-height-heading)',
      },
    },
    font: {
      normal: 'var(--un-font-family-normal)',
      heading: 'var(--un-font-family-heading)',
    },
    leading: {
      normal: 'var(--un-line-height-normal)',
      heading: 'var(--un-line-height-heading)',
    },
    container: {
      prose: '60ch',
    },
  },
  rules: [
    [
      'hyphenate',
      {
        'overflow-wrap': 'break-word',

        '-webkit-hyphens': 'auto',
        '-webkit-hyphenate-limit-before': '4',
        '-webkit-hyphenate-limit-after': '4',
        '-webkit-hyphenate-limit-chars': '8 4 4',
        '-webkit-hyphenate-limit-lines': '2',
        '-webkit-hyphenate-limit-last': 'always',
        '-webkit-hyphenate-limit-zone': '10%',

        hyphens: 'auto',
        'hyphenate-limit-chars': '8 4 4',
        'hyphenate-limit-lines': '2',
        'hyphenate-limit-last': 'always',
        'hyphenate-limit-zone': '10%',
      },
    ],
    [
      'animate-scale',
      {
        transform:
          'translateY(calc(1rem * var(--scrollY, 0))) scale(calc(1 + var(--scrollY, 0) * 0.05))',
      },
    ],
  ],
  safelist: ['sr-only', 'invisible'],
  preflights: [
    {
      layer: 'theme',
      getCSS: ({ theme }) => `:root { ${tailwindPaletteTokens(theme).join(' ')} }`,
    },
  ],
  outputToCssLayers: true,
  presets: [
    presetWind4({
      preflights: {
        reset: true,
      },
    }),
    presetIcons({
      extraProperties: {
        display: 'inline-block',
        height: '1.25em',
        width: '1.25em',
        'vertical-align': 'text-bottom',
        // Forced colors would paint the icon's background in the page color.
        'forced-color-adjust': 'preserve-parent-color',
      },
    }),
    presetWebFonts({
      fonts: {
        normal: { name: 'Jost', weights: ['400..700'], italic: true },
      },
      extendTheme: false,
      processors: createLocalFontProcessor({
        fontAssetsDir: 'public/assets/fonts/web',
        fontServeBaseUrl: '/assets/fonts/web',
      }),
    }),
  ],
})

function tailwindPaletteTokens(theme: Theme) {
  return TAILWIND_PALETTES.flatMap((name) => {
    const palette = theme.colors?.[name]
    if (typeof palette !== 'object') throw new TypeError(`Unknown Tailwind palette: ${name}`)

    return Object.entries(palette)
      .filter(([shade]) => /^\d+$/.test(shade))
      .map(([shade, value]) => `--tw-color-${name}-${shade}: ${value};`)
  })
}
