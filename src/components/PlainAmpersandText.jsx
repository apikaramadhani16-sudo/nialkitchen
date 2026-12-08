import { Fragment } from 'react'

/**
 * Renders text while forcing '&' glyphs to use the regular sans-serif font
 * instead of Playfair Display's decorative swash ampersand.
 */
export default function PlainAmpersandText({ text }) {
  const parts = text.split('&')

  return (
    <>
      {parts.map((part, index) => (
        <Fragment key={index}>
          {part}
          {index < parts.length - 1 && (
            <span className="font-sans font-semibold">&amp;</span>
          )}
        </Fragment>
      ))}
    </>
  )
}
