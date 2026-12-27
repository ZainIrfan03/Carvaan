export default function ResponsiveImage({ name, widths, sizes, ...attributes }) {
  const source = width => '/img/' + name + '-' + width + '.webp';
  return <img
    src={source(widths.at(-1))}
    srcSet={widths.map(width => source(width) + ' ' + width + 'w').join(', ')}
    sizes={sizes}
    loading="lazy"
    decoding="async"
    {...attributes}
  />;
}
