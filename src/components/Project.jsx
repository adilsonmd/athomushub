import { Dialog } from '@base-ui/react/dialog'

function Visit({ project }) {
  if (!project.url) return null
  return (
    <a className="button" href={project.url} target="_blank" rel="noreferrer">
      Abrir {project.name}
      <svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true">
        <path d="M5 3h8v8M13 3 3 13" fill="none" stroke="currentColor" strokeWidth="2" />
      </svg>
      <span className="sr-only">(abre em nova aba)</span>
    </a>
  )
}

export default function Project({ project }) {
  const { name, summary, stack, image, note, details, code } = project

  return (
    <article className="project">
      <img {...image} loading="lazy" />
      <div className="project-text">
        <h3>{name}</h3>
        <p>{summary}</p>
        <p className="stack">{stack.join(', ')}</p>
        <div className="actions">
          <Visit project={project} />
          {details?.length > 0 && (
            <Dialog.Root>
              <Dialog.Trigger className="button quiet">
                Ver detalhes<span className="sr-only"> de {name}</span>
              </Dialog.Trigger>
              <Dialog.Portal>
                <Dialog.Backdrop className="backdrop" />
                <Dialog.Viewport className="viewport">
                  <Dialog.Popup className="popup">
                    <div className="popup-head">
                      <Dialog.Title>{name}</Dialog.Title>
                      <Dialog.Close className="close" aria-label="Fechar">
                        <svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true">
                          <path d="m3 3 10 10M13 3 3 13" stroke="currentColor" strokeWidth="2" />
                        </svg>
                      </Dialog.Close>
                    </div>
                    <Dialog.Description>{summary}</Dialog.Description>
                    {details.map(({ title, items }) => (
                      <section key={title}>
                        <h3>{title}</h3>
                        <ul>
                          {items.map((item) => (
                            <li key={item}>{item}</li>
                          ))}
                        </ul>
                      </section>
                    ))}
                    <div className="actions">
                      <Visit project={project} />
                      {code?.map(({ label, href }) => (
                        <a key={href} className="button quiet" href={href} target="_blank" rel="noreferrer">
                          {label}
                          <span className="sr-only"> (abre em nova aba)</span>
                        </a>
                      ))}
                    </div>
                  </Dialog.Popup>
                </Dialog.Viewport>
              </Dialog.Portal>
            </Dialog.Root>
          )}
        </div>
        {note && <p className="note">{note}</p>}
      </div>
    </article>
  )
}
