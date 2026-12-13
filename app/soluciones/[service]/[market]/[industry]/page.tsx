import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Check } from 'lucide-react';
import { CTA } from '@/components/CTA';
import { JsonLd } from '@/components/JsonLd';
import { Preguntas } from '@/components/Preguntas';
import { porIndustria } from '@/lib/industrias';
import { aPagar, getProducto, productoDeServicio, usd } from '@/lib/planes';
import { contactPhoneE164, getIndustry, getMarket, getService, industries, markets, services, solutionPath } from '@/lib/site-data';
import { absoluteUrl, breadcrumbSchema, buildMetadata, ofertaSchema, pageId, schemaGraph, serviceSchema, webPageSchema } from '@/lib/seo';

type Props = { params: Promise<{ service: string; market: string; industry: string }> };

export function generateStaticParams() {
  return services.flatMap((service) => markets.flatMap((market) => industries.map((industry) => ({ service: service.slug, market: market.slug, industry: industry.slug }))));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const values = await params;
  const service = getService(values.service);
  const market = getMarket(values.market);
  const industry = getIndustry(values.industry);
  if (!service || !market || !industry) return {};
  const title = `${service.shortName} para ${industry.name} en ${market.name}`;
  const description = `${service.name} para ${industry.name.toLowerCase()} en ${market.name}. Estrategia, diseño, desarrollo y SEO orientados a ${industry.conversion}.`;
  return buildMetadata({
    title,
    description,
    path: solutionPath(service, market, industry),
    keywords: [title, `${service.shortName} ${market.name}`, `${service.shortName} para ${industry.name}`, `agencia web ${market.name}`],
  });
}

export default async function SolutionPage({ params }: Props) {
  const values = await params;
  const service = getService(values.service);
  const market = getMarket(values.market);
  const industry = getIndustry(values.industry);
  if (!service || !market || !industry) notFound();

  const path = solutionPath(service, market, industry);
  const serviceId = `${absoluteUrl(path)}#service`;
  const faqId = `${absoluteUrl(path)}#faq`;
  const relatedServices = services.filter((item) => item.slug !== service.slug).slice(0, 3);
  const relatedIndustries = industries.filter((item) => item.slug !== industry.slug).slice(0, 4);
  const relatedMarkets = markets.filter((item) => item.slug !== market.slug && item.region === market.region).slice(0, 4);
  const info = porIndustria[industry.slug];
  const base = productoDeServicio(service.slug);
  // Con los servicios de página se recomienda el plan del negocio; con SEO, la auditoría.
  const plan = base.mitades && base.slug !== 'pro' ? getProducto(info.plan)! : base;
  const pago = plan.mitades ? `Empiezas con ${usd(aPagar(plan))} y pagas los otros ${usd(aPagar(plan))} cuando está terminada.` : 'Se paga completa al pedirla.';
  const faqs = [
    { question: `¿Qué inversión requiere ${service.shortName.toLowerCase()} para ${industry.name.toLowerCase()} en ${market.name}?`, answer: `Te recomendamos empezar con «${plan.nombre}», que cuesta ${usd(plan.precio)}. ${pago} Si necesitas más páginas, idiomas o integraciones, te damos un precio cerrado antes de empezar.` },
    { question: `¿Cynador necesita estar físicamente en ${market.name}?`, answer: `No. Nuestro proceso es remoto y documentado. Trabajamos desde República Dominicana con empresas de distintos mercados, por WhatsApp y videollamada, y ves el avance en un enlace privado.` },
    { question: `¿La solución incluye SEO para ${market.name}?`, answer: `La arquitectura técnica, el rendimiento, los metadatos y la indexación forman parte de la base. Una estrategia continua de contenidos y autoridad se define según la competencia y los objetivos.` },
    { question: '¿En cuánto tiempo puede estar listo el proyecto?', answer: plan.mitades ? `La opción «${plan.nombre}» se entrega en ${plan.entrega}, desde que tenemos tu primer pago, tu logo, tus fotos y la información. Las plataformas más grandes se planifican por fases.` : `Recibes el informe en ${plan.entrega}. Con él te damos el plazo y el precio de los arreglos.` },
  ];
  const solutionTitle = `${service.shortName} para ${industry.name} en ${market.name}`;
  const solutionDescription = `${service.description} Una solución especializada para ${industry.name.toLowerCase()} que buscan ${industry.conversion} en ${market.name}.`;

  return (
    <main>
      <JsonLd data={schemaGraph([
        {
          ...webPageSchema({ path, name: solutionTitle, description: solutionDescription, mainEntityId: serviceId }),
          hasPart: { '@id': faqId },
        },
        breadcrumbSchema(path, [{ name: 'Inicio', path: '/' }, { name: 'Servicios', path: '/servicios' }, { name: service.name, path: `/servicios/${service.slug}` }, { name: `${industry.name} en ${market.name}`, path }]),
        {
          ...serviceSchema({ path, name: solutionTitle, description: solutionDescription, audience: industry.name, areaServed: market.name }),
          category: service.name,
          offers: ofertaSchema(plan),
          availableChannel: {
            '@type': 'ServiceChannel',
            serviceUrl: absoluteUrl(path),
            servicePhone: { '@type': 'ContactPoint', telephone: contactPhoneE164, contactType: 'sales' },
          },
        },
        {
          '@type': 'FAQPage',
          '@id': faqId,
          url: absoluteUrl(path),
          isPartOf: { '@id': pageId(path) },
          mainEntity: faqs.map((faq) => ({
            '@type': 'Question',
            name: faq.question,
            acceptedAnswer: { '@type': 'Answer', text: faq.answer },
          })),
        },
      ])} />
      <section className="cabecera">
        <div className="caja">
          <nav className="migas" aria-label="Ruta"><Link href="/">Inicio</Link><span>/</span><Link href={`/servicios/${service.slug}`}>{service.shortName}</Link><span>/</span><span>{market.name}</span></nav>
          <h1>{service.shortName} para {industry.name.toLowerCase()} en {market.name}</h1>
          <p>Construimos una presencia capaz de resolver {industry.challenge} y convertir interés en {industry.conversion}. Diseñada para {market.angle}.</p>
          <div className="acciones"><Link className="boton comprar" href={`/comprar/${plan.slug}`}>{plan.nombre}: {usd(plan.precio)}</Link><Link className="boton contorno" href={`/contacto?servicio=${service.slug}&mercado=${market.slug}&industria=${industry.slug}`}>Pedir precio a medida</Link></div>
        </div>
      </section>

      <section className="seccion"><div className="caja dos"><h2>Una plantilla no entiende el mercado de {market.name}</h2><div className="texto grande"><p>{info.venta}</p><p>En {market.name}, la oportunidad consiste en {market.angle}. Por eso la estrategia combina el enfoque de {service.name.toLowerCase()} con {industry.proof}.</p><p>{service.venta[0]}</p></div></div></section>

      <section className="seccion suave"><div className="caja dos"><div className="texto"><h2>Lo que no puede faltar en la web de {industry.singular === 'marca' || /^(empresa|firma|clínica|constructora)/.test(industry.singular) ? 'una' : 'un'} {industry.singular}</h2><p>Es lo que tu cliente busca antes de escribirte o pagar.</p></div><ul className="puntos">{info.necesita.map(([titulo, texto]) => <li key={titulo}><h3>{titulo}</h3><p>{texto}</p></li>)}</ul></div></section>

      <section className="seccion"><div className="caja dos"><div className="texto"><h2>Qué construiremos para convertir demanda en {industry.conversion}</h2><p>{service.promise}</p></div><ul className="puntos">{service.deliverables.map((item, index) => <li key={item}><h3>{item}</h3><p>{index === 0 ? `Definimos cómo debe presentarse tu negocio para competir en ${market.name}.` : index === 1 ? `Cuidamos el orden, la velocidad y las llamadas a la acción conectadas a ${industry.conversion}. Idioma habitual del mercado: ${market.language}.` : index === 2 ? 'Conectamos las herramientas necesarias para que ningún cliente se quede sin respuesta.' : 'Medimos el comportamiento, cuidamos la indexación y dejamos la base lista para nuevas páginas, idiomas y ofertas.'}</p></li>)}</ul></div></section>

      <section className="seccion suave"><div className="caja dos"><div className="texto"><h2>{plan.nombre}, {usd(plan.precio)}</h2><p>{plan.para} {pago}</p><p><Link className="boton comprar" href={`/comprar/${plan.slug}`}>{plan.mitades ? `Empezar con ${usd(aPagar(plan))}` : `Pedir por ${usd(plan.precio)}`}</Link></p><p><Link className="enlace" href="/precios">Comparar todos los precios</Link></p></div><ul className="lista">{plan.incluye.map((x) => <li key={x}><Check aria-hidden="true" />{x}</li>)}</ul></div></section>

      <section className="seccion"><div className="caja dos"><h2>Lo importante antes de comenzar</h2><Preguntas items={faqs.map((f) => ({ q: f.question, a: f.answer }))} /></div></section>

      <section className="seccion suave"><div className="caja"><div className="titular"><h2>También puede interesarte</h2></div><div className="enlaces">
        <div><b>Otros servicios para {industry.name.toLowerCase()}</b>{relatedServices.map((item) => <Link key={item.slug} href={solutionPath(item, market, industry)}>{item.shortName} en {market.name}</Link>)}</div>
        <div><b>Otras industrias en {market.name}</b>{relatedIndustries.map((item) => <Link key={item.slug} href={solutionPath(service, market, item)}>{service.shortName} para {item.name.toLowerCase()}</Link>)}</div>
        <div><b>Mercados relacionados</b>{(relatedMarkets.length ? relatedMarkets : markets.slice(0, 4)).map((item) => <Link key={item.slug} href={solutionPath(service, item, industry)}>{industry.name} en {item.name}</Link>)}</div>
      </div></div></section>
      <CTA />
    </main>
  );
}
