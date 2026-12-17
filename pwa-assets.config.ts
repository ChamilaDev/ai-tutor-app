import { defineConfig } from '@vite-pwa/assets-generator/config'

// Run `npm run icons` after changing public/favicon.svg.
const onWhite = { fit: 'contain', background: '#ffffff' } as const

export default defineConfig({
  images: ['public/favicon.svg'],
  preset: {
    // The "transparent" type ignores the background, so the pwa-* icons come from the opaque "apple" type.
    transparent: { sizes: [] },
    maskable: { sizes: [512], padding: 0.45, resizeOptions: onWhite },
    apple: { sizes: [180, 192, 512], padding: 0.3, resizeOptions: onWhite },
    png: { compressionLevel: 9, quality: 90 },
    assetName: (type, size) => {
      if (type === 'maskable') return `maskable-${size.width}.png`
      return size.width === 180 ? 'apple-touch-icon.png' : `pwa-${size.width}.png`
    },
  },
})
