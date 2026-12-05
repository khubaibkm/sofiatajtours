import Image from "next/image"
import Link from "next/link"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { WhatsAppWidget } from "@/components/whatsapp-widget"
import { BlogPostingSchema, BreadcrumbSchema, FAQSchema } from "@/components/schema-markup"
import type { Metadata } from "next"

const POST_URL = "https://www.sofiatajtours.com/blog/agra-mas-alla-del-taj-mahal-casco-antiguo"
const HERO = "/images/tours/old-agra/old-agra-bazaar.jpg"
const HEADLINE = "Agra más allá del Taj Mahal: guía del casco antiguo, sus bazares, templos y sabores (2026)"

export const metadata: Metadata = {
  title: "Qué ver en Agra además del Taj Mahal: casco antiguo, bazares y comida local (Guía 2026)",
  description:
    "Guía en español del casco antiguo de Agra: Jama Masjid, el templo Mankameshwar, el mercado de especias, Kinari y Johari Bazaar, qué comer (petha, bedai, jalebi), normas de vestimenta y una ruta a pie de 3 horas.",
  keywords:
    "qué ver en Agra, Agra además del Taj Mahal, casco antiguo de Agra, Jama Masjid Agra, templo Mankameshwar, Kinari Bazaar, comida típica de Agra, petha, tour a pie Agra, guía en español Agra",
  alternates: { canonical: POST_URL },
  openGraph: {
    type: "article",
    locale: "es_ES",
    url: POST_URL,
    siteName: "Sofia Taj Tours",
    title: "Agra más allá del Taj Mahal: casco antiguo, bazares, templos y sabores",
    description:
      "Mezquitas mogolas, un templo de Shiva, especias, bazares de bodas y dulces locales: la otra cara de Agra en una ruta a pie de 3 horas.",
    publishedTime: "2026-12-05",
    modifiedTime: "2026-12-05",
    authors: ["Sofia Taj Tours"],
    section: "Cultura",
    images: [{ url: HERO, width: 1920, height: 1440, alt: "Calle de los bazares del casco antiguo de Agra" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Agra más allá del Taj Mahal: casco antiguo, bazares, templos y sabores",
    description:
      "Mezquitas mogolas, un templo de Shiva, especias, bazares de bodas y dulces locales: la otra cara de Agra en una ruta a pie de 3 horas.",
    images: [HERO],
  },
}

const faqs = [
  {
    question: "¿Merece la pena visitar el casco antiguo de Agra?",
    answer:
      "Sí. Mientras el Taj Mahal muestra la Agra monumental, el casco antiguo muestra la ciudad viva: una gran mezquita mogola, templos con culto diario, mercados de especias, bazares de bodas y joyerías, y puestos de comida local. Con tres horas basta para hacerse una buena idea.",
  },
  {
    question: "¿Se puede visitar el casco antiguo el mismo día que el Taj Mahal?",
    answer:
      "Sí, y es una combinación muy habitual. Lo más cómodo es ver el Taj Mahal a primera hora y dedicar unas horas al casco antiguo después. Recuerde que el Taj Mahal cierra los viernes, mientras que el casco antiguo se puede visitar cualquier día, aunque la oración del viernes puede limitar la visita a la mezquita.",
  },
  {
    question: "¿Cómo debo vestirme para visitar la mezquita y el templo?",
    answer:
      "Con ropa que cubra hombros y rodillas. En la mezquita y en el templo es habitual descalzarse, así que conviene llevar calzado fácil de quitar. Siga siempre las indicaciones del personal de cada lugar.",
  },
  {
    question: "¿Qué es el petha de Agra?",
    answer:
      "Es el dulce más famoso de Agra: piezas de calabaza blanca (calabaza de cera) cocidas en almíbar. Hay versiones sencillas y otras con azafrán, coco o frutos secos. Es un buen recuerdo para llevar.",
  },
  {
    question: "¿Es seguro caminar por los bazares de Agra?",
    answer:
      "En general sí, pero las calles son estrechas y están muy concurridas. Guarde bien sus objetos de valor, preste atención al tráfico de motos y rickshaws, y pida permiso antes de fotografiar a personas o el interior de las tiendas.",
  },
  {
    question: "¿Hay tours por el casco antiguo de Agra con guía en español?",
    answer:
      "Sí. Nuestro tour a pie por el casco antiguo de Agra dura unas 3 horas, puede hacerse con guía en español o en inglés (sujeto a confirmación) e incluye recogida y regreso a su hotel en Agra.",
  },
]

export default function BlogPost() {
  const breadcrumbItems = [
    { name: "Home", url: "https://www.sofiatajtours.com" },
    { name: "Blog", url: "https://www.sofiatajtours.com/blog" },
    { name: "Agra más allá del Taj Mahal", url: POST_URL },
  ]

  return (
    <>
      <BreadcrumbSchema items={breadcrumbItems} />
      <BlogPostingSchema
        headline={HEADLINE}
        description={metadata.description as string}
        image={HERO}
        url={POST_URL}
        datePublished="2026-12-05"
        inLanguage="es"
      />
      <FAQSchema faqs={faqs} />
      <Header />
      <main>
        <article lang="es" className="py-12 md:py-20 bg-background">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl">
            <nav className="mb-8 text-sm">
              <Link href="/" className="text-primary hover:underline">Inicio</Link>
              <span className="mx-2 text-muted-foreground">/</span>
              <Link href="/blog" className="text-primary hover:underline">Blog</Link>
              <span className="mx-2 text-muted-foreground">/</span>
              <span className="text-muted-foreground">Agra más allá del Taj Mahal</span>
            </nav>

            <h1 className="text-4xl md:text-5xl font-serif font-bold text-foreground mb-6">{HEADLINE}</h1>

            <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground mb-8 pb-8 border-b border-border">
              <time dateTime="2026-12-05">Actualizado el 5 de diciembre de 2026</time>
              <span>•</span>
              <span>9 min de lectura</span>
              <span>•</span>
              <span>Cultura</span>
            </div>

            <div className="relative h-[400px] md:h-[500px] rounded-xl overflow-hidden mb-12">
              <Image
                src={HERO}
                alt="Calle animada de los bazares del casco antiguo de Agra"
                fill
                sizes="(min-width: 1024px) 896px, 100vw"
                className="object-cover"
                priority
              />
            </div>

            <div className="prose prose-lg max-w-none">
              <p className="text-xl text-muted-foreground leading-relaxed mb-8">
                La mayoría de los viajeros llega a Agra, ve el Taj Mahal y el Fuerte de Agra, y se marcha. Es una pena,
                porque a pocos minutos del fuerte empieza otra Agra: la de los callejones con olor a cardamomo, los
                bazares llenos de adornos para bodas, los templos con culto diario y los puestos donde se fríe el bedai
                del desayuno. Esta guía le explica qué ver en el casco antiguo, en qué orden y cómo comportarse en cada
                lugar.
              </p>

              <h2 className="text-3xl font-bold text-foreground mt-12 mb-6">Por qué ir más allá del Taj Mahal</h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                El Taj Mahal es la cara monumental de Agra. El casco antiguo es la cara cotidiana: aquí la ciudad
                compra, reza, celebra y come. En un paseo de tres horas pasará de una gran mezquita de la época mogola a
                un templo de Shiva, y de ahí a mercados donde las familias llevan generaciones dedicadas al mismo
                oficio.
              </p>
              <p className="text-muted-foreground leading-relaxed mb-8">
                Además, el recorrido empieza junto al Fuerte de Agra, así que encaja con facilidad en el mismo día en
                que visita los grandes monumentos.
              </p>

              <h2 className="text-3xl font-bold text-foreground mt-12 mb-6">La ruta a pie en 3 horas</h2>
              <div className="bg-card border border-border rounded-lg overflow-hidden mb-8">
                <table className="w-full text-sm">
                  <thead className="bg-primary/5">
                    <tr>
                      <th className="p-4 text-left text-foreground">Parada</th>
                      <th className="p-4 text-left text-foreground">Tiempo aprox.</th>
                      <th className="p-4 text-left text-foreground">Qué verá</th>
                    </tr>
                  </thead>
                  <tbody className="text-muted-foreground">
                    <tr className="border-t border-border">
                      <td className="p-4 font-semibold">1. Shahi Jama Masjid</td>
                      <td className="p-4">35 min</td>
                      <td className="p-4">Arquitectura mogola, patio y cúpulas</td>
                    </tr>
                    <tr className="border-t border-border">
                      <td className="p-4 font-semibold">2. Templo Shri Mankameshwar</td>
                      <td className="p-4">40 min</td>
                      <td className="p-4">Culto a Shiva y tradiciones devocionales</td>
                    </tr>
                    <tr className="border-t border-border">
                      <td className="p-4 font-semibold">3. Mercado de especias de Rawatpara</td>
                      <td className="p-4">30 min</td>
                      <td className="p-4">Cardamomo, clavo, cúrcuma y chiles</td>
                    </tr>
                    <tr className="border-t border-border">
                      <td className="p-4 font-semibold">4. Kinari Bazaar</td>
                      <td className="p-4">35 min</td>
                      <td className="p-4">Telas, bordados y artículos para bodas</td>
                    </tr>
                    <tr className="border-t border-border">
                      <td className="p-4 font-semibold">5. Johari Bazaar</td>
                      <td className="p-4">20 min</td>
                      <td className="p-4">Joyerías tradicionales</td>
                    </tr>
                    <tr className="border-t border-border">
                      <td className="p-4 font-semibold">6. Comida local</td>
                      <td className="p-4">20 min</td>
                      <td className="p-4">Petha, bedai y jalebi</td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <p className="text-muted-foreground leading-relaxed mb-8">
                Los tiempos son orientativos. El tráfico, el calor, los horarios de oración y la cantidad de gente
                pueden alargar o acortar cada parada, y a veces conviene cambiar el orden.
              </p>

              <h2 className="text-3xl font-bold text-foreground mt-12 mb-6">1. Shahi Jama Masjid</h2>
              <div className="relative h-[280px] md:h-[380px] rounded-xl overflow-hidden mb-6">
                <Image
                  src="/images/tours/old-agra/jama-masjid-agra.jpg"
                  alt="Fachada de arenisca roja de la Jama Masjid de Agra"
                  fill
                  sizes="(min-width: 1024px) 896px, 100vw"
                  className="object-cover"
                />
              </div>
              <p className="text-muted-foreground leading-relaxed mb-4">
                La gran mezquita de Agra se levanta muy cerca del Fuerte de Agra y está ligada a Jahanara Begum, la hija
                del emperador Shah Jahan, el mismo que mandó construir el Taj Mahal. Su arenisca roja, sus cúpulas con
                dibujos en zigzag y su amplio patio la convierten en uno de los mejores ejemplos de arquitectura mogola
                de la ciudad fuera de los circuitos turísticos.
              </p>
              <p className="text-muted-foreground leading-relaxed mb-8">
                Es un lugar de culto activo. Entre con ropa que cubra hombros y rodillas, descálcese donde se le
                indique y evite las horas de oración, sobre todo el mediodía del viernes.
              </p>

              <h2 className="text-3xl font-bold text-foreground mt-12 mb-6">2. Templo Shri Mankameshwar</h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                A pocos minutos a pie se encuentra uno de los templos de Shiva más conocidos de Agra. Aquí verá cómo se
                vive la devoción hindú en el día a día: ofrendas de flores y leche, campanas, cantos y familias que
                pasan a rezar antes del trabajo.
              </p>
              <p className="text-muted-foreground leading-relaxed mb-8">
                Observe en silencio, quítese el calzado donde se indique y no haga fotos en el interior si no está
                permitido. El acceso a algunas zonas puede estar restringido.
              </p>

              <h2 className="text-3xl font-bold text-foreground mt-12 mb-6">3. El mercado de especias de Rawatpara</h2>
              <p className="text-muted-foreground leading-relaxed mb-8">
                Sacos de chile rojo, montañas de cúrcuma, cardamomo verde, clavo y canela: Rawatpara es una zona de
                comercio tradicional donde se abastecen cocinas y restaurantes de la ciudad. Es el sitio ideal para
                entender qué especias usa la cocina del norte de la India y cómo se combinan. Comprar es opcional, pero
                si quiere llevarse especias, pida que se las envasen bien para el viaje.
              </p>

              <h2 className="text-3xl font-bold text-foreground mt-12 mb-6">4. Kinari Bazaar</h2>
              <p className="text-muted-foreground leading-relaxed mb-8">
                Kinari significa algo así como «ribete» o «borde», y el nombre lo dice todo: este bazar es famoso por
                los adornos para bodas, los galones dorados, las telas, los bordados y todo lo necesario para una
                celebración india. Es uno de los rincones más fotogénicos del casco antiguo, con escaparates llenos de
                color y un ritmo constante de compradores.
              </p>

              <h2 className="text-3xl font-bold text-foreground mt-12 mb-6">5. Johari Bazaar</h2>
              <p className="text-muted-foreground leading-relaxed mb-8">
                Johari viene de «joyero». En esta calle se concentran las joyerías tradicionales, y es un buen lugar
                para conocer los adornos que se regalan en bodas y fiestas. No tiene ninguna obligación de comprar:
                puede limitarse a mirar y fotografiar la calle donde esté permitido.
              </p>

              <h2 className="text-3xl font-bold text-foreground mt-12 mb-6">Qué comer en el casco antiguo de Agra</h2>
              <div className="relative h-[280px] md:h-[380px] rounded-xl overflow-hidden mb-6">
                <Image
                  src="/images/tours/old-agra/jalebi.jpg"
                  alt="Plato de jalebi, dulce frito en almíbar típico del norte de la India"
                  fill
                  sizes="(min-width: 1024px) 896px, 100vw"
                  className="object-cover"
                />
              </div>
              <ul className="list-disc pl-6 text-muted-foreground space-y-3 mb-8">
                <li>
                  <strong>Petha:</strong> el dulce emblemático de Agra, hecho con calabaza blanca cocida en almíbar. Hay
                  versiones sencillas, con azafrán, coco o frutos secos.
                </li>
                <li>
                  <strong>Bedai:</strong> un pan frito y crujiente, a menudo relleno de lentejas especiadas, que se sirve
                  con un curry de patata. Es el desayuno típico de Agra.
                </li>
                <li>
                  <strong>Jalebi:</strong> espirales de masa frita bañadas en almíbar, que se comen calientes,
                  muchas veces junto al bedai.
                </li>
              </ul>
              <p className="text-muted-foreground leading-relaxed mb-8">
                Elija puestos con mucha clientela local y comida recién hecha, y beba solo agua embotellada.
              </p>

              <h2 className="text-3xl font-bold text-foreground mt-12 mb-6">Consejos prácticos</h2>
              <ul className="list-disc pl-6 text-muted-foreground space-y-3 mb-8">
                <li><strong>Calzado:</strong> cómodo y fácil de quitar, porque se descalzará en la mezquita y en el templo.</li>
                <li><strong>Ropa:</strong> que cubra hombros y rodillas. Un pañuelo siempre resulta útil.</li>
                <li><strong>Agua:</strong> lleve una botella, sobre todo de marzo a junio.</li>
                <li><strong>Fotos:</strong> pida permiso antes de fotografiar a personas, fieles o el interior de las tiendas.</li>
                <li><strong>Objetos de valor:</strong> guárdelos bien y tenga cuidado con el tráfico en los callejones.</li>
                <li><strong>Efectivo:</strong> muchos puestos pequeños no aceptan tarjeta.</li>
                <li>
                  <strong>Horarios:</strong> los días y horas de apertura de los mercados varían, y las fiestas o
                  ceremonias pueden cambiar la ruta.
                </li>
              </ul>

              <h2 className="text-3xl font-bold text-foreground mt-12 mb-6">Cómo combinarlo con el Taj Mahal</h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                Lo más cómodo es ver el Taj Mahal al amanecer, cuando hay menos gente y hace menos calor, visitar
                después el Fuerte de Agra y dedicar el final de la mañana o la tarde al casco antiguo. Si todavía no ha
                decidido cuándo viajar, consulte nuestra guía sobre la{" "}
                <Link href="/blog/best-time-visit-taj-mahal" className="text-primary hover:underline">
                  mejor época para visitar el Taj Mahal
                </Link>{" "}
                (en inglés).
              </p>
              <div className="bg-primary/10 border-l-4 border-primary p-4 rounded-r-lg mb-8">
                <p className="text-foreground font-semibold">
                  Recuerde: el Taj Mahal cierra los viernes. El casco antiguo sí se puede visitar ese día, aunque la
                  oración del mediodía puede limitar la visita a la mezquita.
                </p>
              </div>

              <div className="bg-primary/10 border-l-4 border-primary p-6 rounded-r-lg mb-8">
                <h3 className="text-xl font-bold text-foreground mb-3">Recorra el casco antiguo con un guía en español</h3>
                <p className="text-muted-foreground mb-4">
                  Nuestro tour privado a pie por el casco antiguo de Agra dura unas 3 horas e incluye la Jama Masjid, el
                  templo Mankameshwar, el mercado de especias, Kinari y Johari Bazaar y una parada de comida local. Guía
                  en español o inglés (sujeto a confirmación), con recogida y regreso a su hotel en Agra, desde 10 USD
                  por persona.
                </p>
                <Link
                  href="/tours/old-agra-heritage-temple-bazaar-walking-tour"
                  className="inline-flex px-6 py-3 bg-primary text-primary-foreground rounded-sm font-bold hover:bg-primary/90 transition"
                >
                  Ver el tour a pie →
                </Link>
              </div>

              <p className="text-muted-foreground leading-relaxed mb-8">
                ¿Prefiere ver el Taj Mahal al amanecer con guía en español? Descubra nuestro{" "}
                <Link href="/tours/amanecer-taj-mahal-desde-delhi-guia-en-espanol" className="text-primary hover:underline">
                  tour al amanecer en el Taj Mahal desde Delhi
                </Link>
                .
              </p>
            </div>

            {/* FAQ Section */}
            <div className="mt-16">
              <h2 className="text-3xl font-bold text-foreground mb-8">Preguntas frecuentes</h2>
              <div className="space-y-4">
                {faqs.map((faq, index) => (
                  <details
                    key={index}
                    className="group bg-card rounded-lg border border-border overflow-hidden hover:border-primary transition-colors"
                  >
                    <summary className="flex items-center justify-between cursor-pointer p-6 font-semibold text-foreground hover:text-primary transition-colors">
                      <span className="text-lg">{faq.question}</span>
                      <span className="ml-4 flex-shrink-0 text-2xl group-open:rotate-45 transition-transform">+</span>
                    </summary>
                    <div className="px-6 pb-6 text-muted-foreground leading-relaxed">{faq.answer}</div>
                  </details>
                ))}
              </div>
            </div>
          </div>
        </article>
      </main>
      <Footer />
      <WhatsAppWidget />
    </>
  )
}
