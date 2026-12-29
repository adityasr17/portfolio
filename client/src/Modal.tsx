import { useEffect, useRef, type ReactNode } from 'react'
import { createPortal } from 'react-dom'
import { X } from 'lucide-react'

export function Modal({ children, onClose, kind }: { children: ReactNode, onClose: () => void, kind: string }) {
  const ref = useRef<HTMLDialogElement>(null)
  useEffect(() => {
    const dialog = ref.current!
    dialog.showModal()
    return () => dialog.close()
  }, [])

  return createPortal(
    <dialog ref={ref} className={kind} aria-labelledby="dialog-title" onCancel={onClose}
      onClick={event => { if (event.currentTarget === event.target) onClose() }}>
      <div className="dialog-body">
        <button type="button" className="icon-button close" aria-label="Close" onClick={onClose}><X/></button>
        {children}
      </div>
    </dialog>, document.body)
}

export function Tags({ values }: { values: string[] }) {
  return <ul className="tags">{values.map(value => <li key={value}>{value}</li>)}</ul>
}
