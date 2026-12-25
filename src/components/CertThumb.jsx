import { useRef } from 'react'

// Certificate thumbnail that opens a full-size view in a native <dialog> (Esc closes it).
export default function CertThumb({ src, alt, caption, fit, href }) {
  const dlg = useRef(null)
  return (
    <>
      <button className={`thumb${fit ? ' fit' : ''}`} type="button" onClick={() => dlg.current.showModal()} aria-label={`Enlarge certificate: ${alt}`}>
        <img src={src} alt={alt} loading="lazy" />
        <span>Click to enlarge</span>
      </button>
      {caption && <p className="cap">{caption}</p>}
      {href && <a className="cap" href={href} target="_blank" rel="noopener noreferrer">Verify on Credly ↗</a>}
      <dialog ref={dlg} aria-label="Certificate" onClick={(e) => e.target === dlg.current && dlg.current.close()}>
        <button className="lb-close" type="button" aria-label="Close" onClick={() => dlg.current.close()}>✕</button>
        <img src={src} alt={alt} />
      </dialog>
    </>
  )
}
