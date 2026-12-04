import { Fragment } from 'react';

/** Renders text with **bold** spans (content strings stay plain text with this one marker). */
export function RichText({ text }: { text: string }) {
  return (
    <>
      {text.split('**').map((part, index) => (index % 2 === 1 ? <strong key={index}>{part}</strong> : <Fragment key={index}>{part}</Fragment>))}
    </>
  );
}
