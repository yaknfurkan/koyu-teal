import type { Register, ThemeSetArgs } from 'claude-code'

import { makeColors } from './make-colors.js'

// Koyu teal: derin deniz yeşili yüzeyler, açık turkuaz vurgu.
const { theme, problems } = makeColors({
  label: 'Koyu Teal',
  only: 'dark',
  roles: { accent: '#2dd4bf', danger: '#f0717a', success: '#6fd08c', warning: '#e8b54a', pro: '#a99cf0' },
  dark: {
    gray: {
      anchors: {
        'surface-0': '#0b1a1c',
        'surface-1': '#102326',
        'surface-2': '#152b2e',
        'surface-3': '#1a3236',
        'text-primary': '#e4f4f2',
        'text-secondary': '#b5d3cf',
        'text-muted': '#8db3ae',
      },
    },
  },
})

const LOOK: ThemeSetArgs = { colors: theme, overrideColorScheme: 'dark' }

export const register: Register = on => {
  on('session.start', async ($, e, next) => {
    const unpainted = problems.find(line => line.startsWith("Desktop won't paint"))

    if (unpainted !== undefined) {
      $.ui.toast(unpainted)
    }
    const set = await $.theme.set(LOOK)

    if (!set.isDrawn) {
      $.ui.status(set.reason)
    }

    return next(e)
  })
}
