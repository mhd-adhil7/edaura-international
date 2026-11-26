import { images } from '../utils/images'

export default function Img({ name, alt, priority = false, sizes, className, ...rest }) {
  const asset = images[name]
  if (!asset) return null

  return (
    <img
      src={asset.src}
      srcSet={asset.srcSet}
      sizes={sizes || (asset.srcSet ? '(max-width: 768px) 100vw, 50vw' : undefined)}
      width={asset.width}
      height={asset.height}
      alt={alt ?? asset.alt}
      className={className}
      loading={priority ? 'eager' : 'lazy'}
      fetchPriority={priority ? 'high' : 'auto'}
      decoding={priority ? 'sync' : 'async'}
      {...rest}
    />
  )
}
