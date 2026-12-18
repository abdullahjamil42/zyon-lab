import { Fragment } from 'react'

// Splits a heading into masked words so each can rise in on its own
export default function Split({ text, className }: { text: string; className?: string }) {
  return (
    <h2 className={className} data-split aria-label={text}>
      {text.split(' ').map((w, i) => (
        <Fragment key={i}>
          <span className="word" aria-hidden="true">
            <span>{w}</span>
          </span>{' '}
        </Fragment>
      ))}
    </h2>
  )
}
