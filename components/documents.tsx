export function Documents({items}: {items: {title: string; href?: string}[]}) {
  return <aside className="card document-panel"><h2>Documents</h2><ul>{items.map(({title,href}) => <li key={title}><span aria-hidden="true">▤</span><span><strong>{title}</strong>{href ? <a href={href} download>Download PDF</a> : <small>Official document coming soon</small>}</span></li>)}</ul></aside>;
}
