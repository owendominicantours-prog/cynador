import Image from 'next/image';
import Link from 'next/link';
import type { Project } from '@/lib/site-data';

export function ProjectCard({ project }: { project: Project }) {
  return (
    <Link className="trabajo" href={`/proyectos/${project.slug}`}>
      <span className="marco"><Image src={project.image} width={1440} height={900} sizes="(max-width: 680px) 100vw, 580px" alt={`Página web de ${project.name}`} /></span>
      <h3>{project.name}</h3>
      <p>{project.summary}</p>
    </Link>
  );
}
