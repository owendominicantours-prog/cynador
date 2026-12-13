import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { CTA } from '@/components/CTA';
import { JsonLd } from '@/components/JsonLd';
import { getProject, projects } from '@/lib/site-data';
import { absoluteUrl, breadcrumbSchema, buildMetadata, organizationId, pageId, schemaGraph, webPageSchema } from '@/lib/seo';

type Props = { params: Promise<{ slug: string }> };
export function generateStaticParams() { return projects.map(({ slug }) => ({ slug })); }
export async function generateMetadata({ params }: Props): Promise<Metadata> { const { slug } = await params; const project = getProject(slug); return project ? buildMetadata({ title: `${project.name} — Proyecto en producción`, description: project.summary, path: `/proyectos/${slug}`, image: project.image, keywords: [project.name, project.category, 'proyecto Cynador'] }) : {}; }

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();
  const path = `/proyectos/${project.slug}`;
  const projectEntityId = `${absoluteUrl(path)}#project`;
  return (
    <main>
      <JsonLd data={schemaGraph([
        webPageSchema({ path, name: `${project.name} — Proyecto Cynador`, description: project.summary, mainEntityId: projectEntityId, primaryImage: project.image }),
        breadcrumbSchema(path, [{ name: 'Inicio', path: '/' }, { name: 'Proyectos', path: '/proyectos' }, { name: project.name, path }]),
        {
          '@type': 'CreativeWork',
          '@id': projectEntityId,
          name: project.name,
          description: project.summary,
          url: project.url || undefined,
          image: absoluteUrl(project.image),
          genre: project.category,
          creator: { '@id': organizationId },
          mainEntityOfPage: { '@id': pageId(path) },
        },
      ])} />
      <section className="cabecera"><div className="caja"><nav className="migas" aria-label="Ruta"><Link href="/">Inicio</Link><span>/</span><Link href="/proyectos">Páginas que hicimos</Link></nav><h1>{project.name}: un producto en producción</h1><p>{project.summary}</p><div className="acciones">{project.url && <a className="boton comprar" href={project.url} target="_blank" rel="noreferrer">Abrir la página</a>}{project.slug === 'proactivitis' && <Link className="boton contorno" href="/casos/proactivitis">Leer el caso</Link>}<Link className="boton contorno" href="/precios">Quiero una así</Link></div></div></section>
      <section className="seccion"><div className="caja"><div className="captura"><Image src={project.image} width={1440} height={900} priority sizes="(max-width: 1180px) 100vw, 1180px" alt={`Página web de ${project.name}`} /></div></div></section>
      <section className="seccion suave"><div className="caja dos"><h2>El diseño es solo la superficie</h2><div className="texto grande"><p>La entrega real conecta estrategia, estructura, rendimiento, contenido y una forma clara de convertir interés en una acción de negocio. En {project.name} el visitante sabe qué se ofrece, qué tiene que hacer y cómo seguir.</p><p>Si tu negocio necesita algo parecido, podemos empezar esta semana.</p></div></div></section>
      <CTA />
    </main>
  );
}
