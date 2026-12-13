import Link from 'next/link';
import { Check } from 'lucide-react';
import { aPagar, planes, servicios, usd } from '@/lib/planes';

export function Planes() {
  return (
    <div className="planes">
      {planes.map((p) => (
        <article className={`plan${p.destacado ? ' destacado' : ''}`} key={p.slug}>
          <div className="plan-titulo"><h3>{p.nombre}</h3>{p.destacado && <span className="pastilla">Recomendada</span>}</div>
          <div className="plan-precio"><b>{usd(p.precio)}</b><span className="plan-entrega">Lista en {p.entrega}</span></div>
          <p>{p.para}</p>
          <ul className="lista">{p.incluye.map((x) => <li key={x}><Check aria-hidden="true" />{x}</li>)}</ul>
          <Link className={`boton ancho ${p.destacado ? 'comprar' : 'contorno'}`} href={`/comprar/${p.slug}`}>Empezar con {usd(aPagar(p))}</Link>
          <small>Y {usd(aPagar(p))} cuando esté terminada</small>
        </article>
      ))}
    </div>
  );
}

export function Sueltos() {
  return (
    <div className="sueltos">
      {servicios.map((p) => (
        <article className="suelto" key={p.slug}>
          <h3>{p.nombre}</h3><span className="precio">{usd(p.precio)}</span>
          <p>{p.para}</p>
          <div className="acciones">
            <Link className="boton contorno" href={`/comprar/${p.slug}`}>{p.slug === 'asesoria' ? 'Reservar reunión' : 'Pedir auditoría'}</Link>
            <Link className="enlace" href={p.slug === 'asesoria' ? '/servicios/asesoria-marketing' : '/servicios/auditoria-web'}>Qué incluye</Link>
          </div>
        </article>
      ))}
    </div>
  );
}
