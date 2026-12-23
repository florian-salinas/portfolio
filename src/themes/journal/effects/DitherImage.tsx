import { useEffect, useRef } from 'react'

type Props = {
  src: string
  alt: string
  className?: string
  /** Internal canvas width in pixels. Larger = more dither detail. */
  width?: number
  /** Luminance cutoff 0-255. Lower = darker image. */
  threshold?: number
  /** 1 = no change, >1 = more contrast before dithering. */
  contrast?: number
}

/**
 * True 1-bit dithering (Atkinson algorithm — the one classic Macs used).
 *
 * The image is drawn into an offscreen buffer at the chosen width, converted
 * to grayscale, then each pixel is quantized to pure black or paper-color
 * alpha. Quantization error is diffused to neighbors so smooth gradients read
 * as patterned dots instead of banding.
 *
 * Output is transparent where the image is "light" so the cream paper shows
 * through, and solid near-black where it is "dark". That gives the editorial
 * ink-on-paper look without needing colour tint logic.
 */
export function DitherImage({
  src,
  alt,
  className,
  width = 480,
  threshold = 128,
  contrast = 1.35,
}: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const img = new Image()
    img.crossOrigin = 'anonymous'

    img.onload = () => {
      const w = width
      const h = Math.max(1, Math.round((img.height / img.width) * w))
      canvas.width = w
      canvas.height = h

      const ctx = canvas.getContext('2d', { willReadFrequently: true })
      if (!ctx) return
      ctx.imageSmoothingEnabled = true
      ctx.imageSmoothingQuality = 'high'
      ctx.drawImage(img, 0, 0, w, h)
      const data = ctx.getImageData(0, 0, w, h)
      const px = data.data

      // Grayscale + contrast into a float buffer so error diffusion has room.
      const gray = new Float32Array(w * h)
      for (let i = 0, j = 0; i < px.length; i += 4, j++) {
        const l = 0.299 * px[i] + 0.587 * px[i + 1] + 0.114 * px[i + 2]
        const c = (l - 128) * contrast + 128
        gray[j] = c < 0 ? 0 : c > 255 ? 255 : c
      }

      // Atkinson error diffusion — distributes 1/8 of the quantization error
      // to six neighbouring pixels. Light touch, clean dot patterns.
      for (let y = 0; y < h; y++) {
        for (let x = 0; x < w; x++) {
          const i = y * w + x
          const old = gray[i]
          const nw = old < threshold ? 0 : 255
          gray[i] = nw
          const err = (old - nw) / 8
          if (x + 1 < w) gray[i + 1] += err
          if (x + 2 < w) gray[i + 2] += err
          if (y + 1 < h) {
            if (x - 1 >= 0) gray[i + w - 1] += err
            gray[i + w] += err
            if (x + 1 < w) gray[i + w + 1] += err
          }
          if (y + 2 < h) gray[i + 2 * w] += err
        }
      }

      // Write back as ink dots on transparent so the paper shows through.
      // Using #1a1612 (close to --jl-ink) keeps the warmth of the paper.
      for (let i = 0, j = 0; j < gray.length; i += 4, j++) {
        if (gray[j] === 0) {
          px[i] = 0x1a
          px[i + 1] = 0x16
          px[i + 2] = 0x12
          px[i + 3] = 0xff
        } else {
          px[i + 3] = 0
        }
      }
      ctx.putImageData(data, 0, 0)
    }

    img.src = src
  }, [src, width, threshold, contrast])

  return (
    <canvas
      ref={canvasRef}
      role="img"
      aria-label={alt}
      className={className}
      style={{ imageRendering: 'pixelated', display: 'block', width: '100%', height: 'auto' }}
    />
  )
}
