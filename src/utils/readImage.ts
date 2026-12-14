// Turns a picture chosen with <input type="file"> into a small square data URL.
// Shrinking it keeps localStorage from filling up (it only holds about 5 MB).
export function readImageAsDataUrl(file: File, size = 200): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onerror = () => reject(new Error('Could not read the file'))
    reader.onload = () => {
      const image = new Image()
      image.onerror = () => reject(new Error('This file is not a valid image'))
      image.onload = () => {
        // Crop the center square and scale it down
        const side = Math.min(image.width, image.height)
        const canvas = document.createElement('canvas')
        canvas.width = size
        canvas.height = size
        const ctx = canvas.getContext('2d')
        if (!ctx) return reject(new Error('Canvas is not supported'))
        ctx.drawImage(image, (image.width - side) / 2, (image.height - side) / 2, side, side, 0, 0, size, size)
        resolve(canvas.toDataURL('image/jpeg', 0.85))
      }
      image.src = reader.result as string
    }
    reader.readAsDataURL(file)
  })
}
