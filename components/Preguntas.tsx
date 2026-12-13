export type Pregunta = { q: string; a: string };
export function Preguntas({ items }: { items: Pregunta[] }) {
  return <div className="preguntas">{items.map((x) => <details key={x.q}><summary>{x.q}</summary><p>{x.a}</p></details>)}</div>;
}
