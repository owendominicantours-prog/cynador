import type { Metadata } from 'next';
import { CTA } from '@/components/CTA';
import { JsonLd } from '@/components/JsonLd';
import { ProjectCard } from '@/components/ProjectCard';
import { projects } from '@/lib/site-data';
import { absoluteUrl, breadcrumbSchema, buildMetadata, itemListSchema, projectsItemList, schemaGraph, webPageSchema } from '@/lib/seo';

const title = 'Proyectos web en producción';
const description = 'Explora páginas, plataformas, aplicaciones, sistemas de reserva y proyectos SEO construidos por Cynador y activos en producción.';
export const metadata: Metadata = buildMetadata({ title, description, path: '/proyectos', keywords: ['portafolio desarrollo web', 'proyectos Next.js', 'casos SEO', 'plataformas digitales'] });

export default function ProjectsPage() {
  return (
    <main>
      <JsonLd data={schemaGraph([
        webPageSchema({ path: '/proyectos', name: title, description, type: 'CollectionPage', mainEntityId: `${absoluteUrl('/proyectos')}#itemlist` }),
        breadcrumbSchema('/proyectos', [{ name: 'Inicio', path: '/' }, { name: 'Proyectos', path: '/proyectos' }]),
        itemListSchema({ path: '/proyectos', name: 'Proyectos construidos por Cynador', items: projectsItemList }),
      ])} />
      <section className="cabecera"><div className="caja"><h1>Mostramos lo que está en producción</h1><p>Plataformas, webs comerciales y sistemas creados por Cynador que hoy reciben usuarios y solicitudes reales. Ábrelos en tu teléfono, pruébalos e imagina tu negocio ahí.</p></div></section>
      <section className="seccion"><div className="caja trabajos">{projects.map((project) => <ProjectCard project={project} key={project.slug} />)}</div></section>
      <CTA />
    </main>
  );
}
