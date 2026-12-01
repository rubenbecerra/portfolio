import type { DocBlock } from '../content/docs/types'
import { useLanguage } from '../i18n/language'

export function DocBlocks({ blocks }: { blocks: DocBlock[] }) {
  const { t } = useLanguage()

  return (
    <>
      {blocks.map((block, index) => {
        switch (block.kind) {
          case 'h':
            return (
              <h2
                key={index}
                className="mt-10 text-[17px] font-medium tracking-[-0.01em] first:mt-0"
              >
                {block.text}
              </h2>
            )

          case 'p':
            return (
              <p key={index} className="mt-3 max-w-[74ch] text-[14.5px] leading-relaxed text-muted">
                {block.text}
              </p>
            )

          case 'ul':
            return (
              <ul key={index} className="mt-4 max-w-[74ch] space-y-1.5">
                {block.items.map((item) => (
                  <li
                    key={item}
                    className="relative pl-4 text-[13.5px] leading-relaxed text-muted before:absolute before:top-[0.6em] before:left-0 before:h-px before:w-1.5 before:bg-accent"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            )

          case 'table':
            return (
              <div key={index} className="mt-4 overflow-x-auto">
                <table className="w-full border-t border-line text-left text-[12.5px] sm:min-w-[520px] sm:text-[13px]">
                  <thead>
                    <tr>
                      {block.head.map((cell) => (
                        <th
                          key={cell}
                          className="border-b border-line py-2 pr-4 font-mono text-[10px] font-normal text-faint"
                        >
                          {cell}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {block.rows.map((row) => (
                      <tr key={row.join('|')}>
                        {row.map((cell, cellIndex) => (
                          <td
                            key={cellIndex}
                            className={`border-b border-line py-2.5 pr-4 align-top ${
                              cellIndex === 0 ? 'text-ink' : 'text-muted'
                            }`}
                          >
                            {cell}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )

          case 'code':
            return (
              <figure key={index} className="mt-4">
                <pre className="overflow-x-auto rounded-xl border border-line bg-surface p-4 font-mono text-[12px] leading-relaxed text-muted">
                  <code>{block.text}</code>
                </pre>
                {block.caption && (
                  <figcaption className="mt-2 font-mono text-[10px] text-faint">
                    {block.caption}
                  </figcaption>
                )}
              </figure>
            )

          case 'cards':
            return (
              <div key={index} className="mt-4 grid gap-3 sm:grid-cols-2">
                {block.items.map((card) => (
                  <div key={card.title} className="rounded-xl border border-line bg-surface p-4">
                    <div className="flex items-start justify-between gap-3">
                      <h3 className="text-[14px] font-medium">{card.title}</h3>
                      {card.status === 'soon' && (
                        <span className="shrink-0 rounded-full border border-accent/30 px-2 py-0.5 font-mono text-[9.5px] text-accent">
                          {t.labels.comingSoon}
                        </span>
                      )}
                    </div>
                    <p className="mt-2 text-[13px] leading-relaxed text-muted">{card.body}</p>
                  </div>
                ))}
              </div>
            )

          case 'image':
            return (
              <figure key={index} className="mt-6">
                <img
                  src={block.src}
                  alt={block.alt}
                  loading="lazy"
                  className={`rounded-xl border border-line ${block.narrow ? 'max-w-[560px]' : 'w-full'}`}
                />
                {block.caption && (
                  <figcaption className="mt-2 font-mono text-[10px] text-faint">
                    {block.caption}
                  </figcaption>
                )}
              </figure>
            )

          case 'note':
            return (
              <p
                key={index}
                className="mt-6 max-w-[74ch] border-l-2 border-accent/40 pl-4 text-[13.5px] leading-relaxed text-muted"
              >
                {block.text}
              </p>
            )

          default:
            return null
        }
      })}
    </>
  )
}
