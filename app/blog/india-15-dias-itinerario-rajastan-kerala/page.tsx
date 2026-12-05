import Image from "next/image"
import Link from "next/link"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { WhatsAppWidget } from "@/components/whatsapp-widget"
import { BlogPostingSchema, BreadcrumbSchema, FAQSchema } from "@/components/schema-markup"
import type { Metadata } from "next"

const POST_URL = "https://www.sofiatajtours.com/blog/india-15-dias-itinerario-rajastan-kerala"
const HERO = "/images/tours/india-kerala/kerala-houseboat.jpg"
const HEADLINE = "India en 15 días: itinerario por Delhi, Agra, Rajastán y Kerala (2026)"

export const metadata: Metadata = {
  title: "India en 15 días: itinerario por Delhi, Agra, Rajastán y Kerala (Guía 2026)",
  description:
    "Itinerario de 15 días por la India: Delhi, el Taj Mahal, Jaipur, Jodhpur y Kerala (Kochi, Munnar y una noche en barco casa en Alleppey). Ruta día a día, mejor época, cómo moverse, presupuesto y consejos.",
  keywords:
    "India en 15 días, itinerario India 15 días, viaje a la India y Kerala, Rajastán y Kerala, ruta por la India, Kerala backwaters, barco casa Alleppey, Munnar, Jodhpur, Taj Mahal, viaje a la India 2026",
  alternates: { canonical: POST_URL },
  openGraph: {
    type: "article",
    locale: "es_ES",
    url: POST_URL,
    siteName: "Sofia Taj Tours",
    title: "India en 15 días: Delhi, Agra, Rajastán y Kerala",
    description:
      "Del Taj Mahal y los fuertes de Rajastán a los canales de Kerala: un itinerario de 15 días, día a día, con mejor época y consejos prácticos.",
    publishedTime: "2026-12-05",
    modifiedTime: "2026-12-05",
    authors: ["Sofia Taj Tours"],
    section: "Itinerarios",
    images: [{ url: HERO, width: 1920, height: 1280, alt: "Barco casa tradicional en los canales de Kerala" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "India en 15 días: Delhi, Agra, Rajastán y Kerala",
    description:
      "Del Taj Mahal y los fuertes de Rajastán a los canales de Kerala: un itinerario de 15 días, día a día, con mejor época y consejos prácticos.",
    images: [HERO],
  },
}

const faqs = [
  {
    question: "¿Son suficientes 15 días para ver la India?",
    answer:
      "Quince días no bastan para ver toda la India, pero sí para combinar lo esencial del norte (Delhi, Agra y Rajastán) con el sur tropical de Kerala sin ir con prisas. La clave es volar entre el norte y el sur en lugar de hacer ese trayecto por carretera.",
  },
  {
    question: "¿Cuál es la mejor época para hacer esta ruta?",
    answer:
      "De octubre a marzo. En esos meses el norte tiene días soleados y temperaturas agradables, y Kerala ya ha dejado atrás el monzón. De abril a junio hace mucho calor en el norte, y de junio a septiembre llegan las lluvias del monzón, sobre todo a Kerala.",
  },
  {
    question: "¿Cómo se viaja de Rajastán a Kerala?",
    answer:
      "En avión. En nuestro itinerario se vuela de Jodhpur a Kochi. No siempre hay vuelo directo, así que puede ser necesaria una conexión, normalmente vía Delhi o Mumbai. Por carretera serían días de viaje.",
  },
  {
    question: "¿Qué es un barco casa (houseboat) en Kerala?",
    answer:
      "Es una embarcación tradicional de madera y fibra vegetal, adaptada con dormitorios, baño y terraza, que navega por los canales (backwaters) de Alleppey. Se pasa la noche a bordo, normalmente amarrado cerca de una aldea, y las comidas dependen del paquete contratado.",
  },
  {
    question: "¿Necesito visado para viajar a la India?",
    answer:
      "Sí, la mayoría de las nacionalidades necesitan visado. Muchos viajeros pueden solicitar el visado electrónico (e-Visa) en línea antes del viaje. Consulte los requisitos vigentes para su pasaporte con antelación.",
  },
  {
    question: "¿Cuánto cuesta un viaje de 15 días por la India y Kerala?",
    answer:
      "Depende de los hoteles, la temporada y lo que incluya. Nuestro tour privado de 15 días cuesta 1.466 USD por persona e incluye hoteles de 3 estrellas con desayuno, una noche en barco casa, coche privado con aire acondicionado, guías locales de habla inglesa y los vuelos de Jodhpur a Kochi y de Kochi a Delhi. No incluye los vuelos internacionales ni las entradas a los monumentos.",
  },
]

const days = [
  { d: "Día 1", t: "Llegada a Delhi", x: "Recepción en el aeropuerto, traslado al hotel y descanso." },
  { d: "Día 2", t: "Delhi", x: "Jama Masjid y Chandni Chowk en rickshaw, el Fuerte Rojo por fuera, la Puerta de la India, el Qutub Minar y el Templo del Loto." },
  { d: "Día 3", t: "Delhi → Agra", x: "Unos 230 km en coche privado (3,5-4,5 horas). Tarde libre." },
  { d: "Día 4", t: "Agra", x: "El Taj Mahal al amanecer, el Fuerte de Agra y el Itimad-ud-Daulah, conocido como el «Baby Taj»." },
  { d: "Día 5", t: "Agra → Jaipur", x: "Parada en Fatehpur Sikri, la antigua capital mogola, y llegada a Jaipur." },
  { d: "Día 6", t: "Jaipur", x: "Fuerte Amber, Hawa Mahal, City Palace, Jantar Mantar, Jal Mahal y los bazares." },
  { d: "Día 7", t: "Jaipur → Jodhpur", x: "Unos 335 km (5,5-6,5 horas) por los paisajes de Rajastán." },
  { d: "Día 8", t: "Jodhpur", x: "Fuerte Mehrangarh, Jaswant Thada, la Torre del Reloj, el mercado Sardar y las calles azules." },
  { d: "Día 9", t: "Jodhpur → Kochi (vuelo)", x: "Vuelo al sur, posiblemente con conexión, y traslado al hotel." },
  { d: "Día 10", t: "Kochi", x: "Fort Kochi, las redes de pesca chinas, la iglesia de San Francisco, el Palacio de Mattancherry y el barrio judío." },
  { d: "Día 11", t: "Kochi → Munnar", x: "Unos 130 km (4-5 horas) entre colinas, cascadas y plantaciones de té." },
  { d: "Día 12", t: "Munnar", x: "Plantaciones y Museo del Té, la presa de Mattupetty y Echo Point." },
  { d: "Día 13", t: "Munnar → Alleppey", x: "Navegación por los canales y noche a bordo de un barco casa." },
  { d: "Día 14", t: "Alleppey → Kochi", x: "Desayuno a bordo, regreso a Kochi y tarde libre. Opcional: espectáculo de Kathakali." },
  { d: "Día 15", t: "Kochi → Delhi (vuelo)", x: "Traslado al aeropuerto y vuelo de regreso a Delhi." },
]

export default function BlogPost() {
  const breadcrumbItems = [
    { name: "Home", url: "https://www.sofiatajtours.com" },
    { name: "Blog", url: "https://www.sofiatajtours.com/blog" },
    { name: "India en 15 días: Rajastán y Kerala", url: POST_URL },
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
              <span className="text-muted-foreground">India en 15 días: Rajastán y Kerala</span>
            </nav>

            <h1 className="text-4xl md:text-5xl font-serif font-bold text-foreground mb-6">{HEADLINE}</h1>

            <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground mb-8 pb-8 border-b border-border">
              <time dateTime="2026-12-05">Actualizado el 5 de diciembre de 2026</time>
              <span>•</span>
              <span>12 min de lectura</span>
              <span>•</span>
              <span>Itinerarios</span>
            </div>

            <div className="relative h-[400px] md:h-[500px] rounded-xl overflow-hidden mb-12">
              <Image
                src={HERO}
                alt="Barco casa tradicional navegando por los canales de Kerala"
                fill
                sizes="(min-width: 1024px) 896px, 100vw"
                className="object-cover"
                priority
              />
            </div>

            <div className="prose prose-lg max-w-none">
              <p className="text-xl text-muted-foreground leading-relaxed mb-8">
                El norte de la India es mármol, fuertes y desierto. El sur es verde, húmedo y tranquilo. Con quince
                días puede tener las dos caras del país: el Taj Mahal al amanecer, los palacios de Jaipur y la ciudad
                azul de Jodhpur, y después las redes de pesca de Kochi, las colinas de té de Munnar y una noche a bordo
                de un barco casa en los canales de Kerala.
              </p>

              <h2 className="text-3xl font-bold text-foreground mt-12 mb-6">Por qué combinar el norte con Kerala</h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                La mayoría de los primeros viajes a la India se quedan en el Triángulo de Oro: Delhi, Agra y Jaipur. Es
                una ruta magnífica, pero intensa: ciudades grandes, tráfico y muchos monumentos seguidos. Añadir
                Rajastán y terminar en Kerala cambia el ritmo del viaje.
              </p>
              <p className="text-muted-foreground leading-relaxed mb-8">
                La primera semana está llena de historia; la segunda, de naturaleza y calma. Así se vuelve a casa con
                una imagen mucho más completa de la India, y descansado.
              </p>

              <h2 className="text-3xl font-bold text-foreground mt-12 mb-6">La ruta en resumen</h2>
              <div className="bg-card border border-border rounded-lg overflow-hidden mb-8">
                <table className="w-full text-sm">
                  <thead className="bg-primary/5">
                    <tr>
                      <th className="p-4 text-left text-foreground">Destino</th>
                      <th className="p-4 text-left text-foreground">Noches</th>
                      <th className="p-4 text-left text-foreground">Lo imprescindible</th>
                    </tr>
                  </thead>
                  <tbody className="text-muted-foreground">
                    <tr className="border-t border-border"><td className="p-4 font-semibold">Delhi</td><td className="p-4">2</td><td className="p-4">Vieja Delhi, Qutub Minar</td></tr>
                    <tr className="border-t border-border"><td className="p-4 font-semibold">Agra</td><td className="p-4">2</td><td className="p-4">Taj Mahal, Fuerte de Agra</td></tr>
                    <tr className="border-t border-border"><td className="p-4 font-semibold">Jaipur</td><td className="p-4">2</td><td className="p-4">Fuerte Amber, Hawa Mahal</td></tr>
                    <tr className="border-t border-border"><td className="p-4 font-semibold">Jodhpur</td><td className="p-4">2</td><td className="p-4">Fuerte Mehrangarh, ciudad azul</td></tr>
                    <tr className="border-t border-border"><td className="p-4 font-semibold">Kochi</td><td className="p-4">3</td><td className="p-4">Fort Kochi, redes de pesca chinas</td></tr>
                    <tr className="border-t border-border"><td className="p-4 font-semibold">Munnar</td><td className="p-4">2</td><td className="p-4">Plantaciones de té</td></tr>
                    <tr className="border-t border-border"><td className="p-4 font-semibold">Alleppey</td><td className="p-4">1</td><td className="p-4">Noche en barco casa</td></tr>
                    <tr className="border-t border-border bg-primary/5"><td className="p-4 font-semibold text-foreground">Total</td><td className="p-4 font-semibold text-foreground">14</td><td className="p-4"></td></tr>
                  </tbody>
                </table>
              </div>

              <h2 className="text-3xl font-bold text-foreground mt-12 mb-6">Itinerario día a día</h2>
              <div className="bg-card border border-border rounded-lg p-6 mb-8">
                <ul className="space-y-3 text-muted-foreground">
                  {days.map((day) => (
                    <li key={day.d}>
                      <strong className="text-foreground">{day.d}, {day.t}:</strong> {day.x}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="bg-primary/10 border-l-4 border-primary p-4 rounded-r-lg mb-8">
                <p className="text-foreground font-semibold">
                  El Taj Mahal cierra los viernes. Si su día 4 cae en viernes, conviene mover un día la visita.
                </p>
              </div>

              <h2 className="text-3xl font-bold text-foreground mt-12 mb-6">Rajastán: fuertes, palacios y desierto</h2>
              <div className="relative h-[280px] md:h-[380px] rounded-xl overflow-hidden mb-6">
                <Image
                  src="/images/tours/india-kerala/mehrangarh-fort.jpg"
                  alt="Patios y celosías del Fuerte Mehrangarh en Jodhpur"
                  fill
                  sizes="(min-width: 1024px) 896px, 100vw"
                  className="object-cover"
                />
              </div>
              <p className="text-muted-foreground leading-relaxed mb-4">
                <strong>Jaipur</strong>, la ciudad rosa, es la puerta de entrada a Rajastán. El Fuerte Amber domina las
                colinas a las afueras, y en el centro le esperan el Hawa Mahal o Palacio de los Vientos, el City Palace
                y el observatorio astronómico de Jantar Mantar.
              </p>
              <p className="text-muted-foreground leading-relaxed mb-8">
                <strong>Jodhpur</strong> es más pequeña y, para muchos viajeros, más sorprendente. El Fuerte Mehrangarh
                se alza sobre un peñasco, y desde sus murallas se ve el laberinto de casas pintadas de azul que da
                nombre a la ciudad. Abajo, la Torre del Reloj y el mercado Sardar son perfectos para pasear al
                atardecer. Si duda entre ciudades de Rajastán, lea nuestra comparación{" "}
                <Link href="/blog/jaipur-vs-udaipur-rajasthan-itinerary" className="text-primary hover:underline">
                  Jaipur vs Udaipur
                </Link>{" "}
                (en inglés).
              </p>

              <h2 className="text-3xl font-bold text-foreground mt-12 mb-6">Kerala: canales, té y la costa de las especias</h2>
              <div className="relative h-[280px] md:h-[380px] rounded-xl overflow-hidden mb-6">
                <Image
                  src="/images/tours/india-kerala/munnar-tea-gardens.jpg"
                  alt="Colinas cubiertas de plantaciones de té en Munnar, Kerala"
                  fill
                  sizes="(min-width: 1024px) 896px, 100vw"
                  className="object-cover"
                />
              </div>
              <p className="text-muted-foreground leading-relaxed mb-4">
                <strong>Kochi</strong> fue durante siglos un puerto clave del comercio de especias, y se nota en su
                mezcla de influencias: las redes de pesca chinas en la orilla, la iglesia de San Francisco, el Palacio
                de Mattancherry y el antiguo barrio judío, hoy lleno de tiendas de antigüedades y especias.
              </p>
              <p className="text-muted-foreground leading-relaxed mb-4">
                <strong>Munnar</strong> está en los Ghats Occidentales, entre colinas cubiertas de plantaciones de té.
                Es más fresco que la costa y uno de los paisajes más bonitos del sur de la India.
              </p>
              <p className="text-muted-foreground leading-relaxed mb-8">
                <strong>Alleppey (Alappuzha)</strong> es el corazón de los <em>backwaters</em>, una red de canales,
                lagos y lagunas bordeados de cocoteros. Pasar una noche en un barco casa, viendo pasar la vida de las
                aldeas desde la cubierta, es uno de los grandes momentos del viaje.
              </p>

              <h2 className="text-3xl font-bold text-foreground mt-12 mb-6">Cuándo viajar</h2>
              <ul className="list-disc pl-6 text-muted-foreground space-y-3 mb-8">
                <li><strong>Octubre a marzo:</strong> la mejor época para toda la ruta. Días soleados en el norte y Kerala ya sin monzón. Por la mañana y por la noche refresca en Delhi y Agra en diciembre y enero.</li>
                <li><strong>Abril a junio:</strong> mucho calor en el norte, con temperaturas que pueden superar los 40 °C. Kerala es húmedo y caluroso.</li>
                <li><strong>Junio a septiembre:</strong> monzón. Kerala está muy verde, pero llueve con fuerza y los canales pueden verse afectados.</li>
              </ul>

              <h2 className="text-3xl font-bold text-foreground mt-12 mb-6">Cómo moverse</h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                En el norte, lo más cómodo es un coche privado con conductor. Los tramos más largos son Jaipur-Jodhpur
                (unos 335 km) y Delhi-Agra (unos 230 km). Las carreteras han mejorado mucho, pero los tiempos dependen
                del tráfico.
              </p>
              <p className="text-muted-foreground leading-relaxed mb-8">
                Entre Rajastán y Kerala hay más de 2.000 km, así que el avión es imprescindible. Los vuelos desde
                Jodhpur a Kochi suelen hacer escala. Para volver, lo más práctico es volar de Kochi a Delhi, desde donde
                salen la mayoría de los vuelos internacionales. Si quiere más detalles sobre el trayecto Delhi-Agra,
                consulte nuestra{" "}
                <Link href="/blog/delhi-to-agra-travel-guide" className="text-primary hover:underline">
                  guía de Delhi a Agra
                </Link>{" "}
                (en inglés).
              </p>

              <h2 className="text-3xl font-bold text-foreground mt-12 mb-6">Consejos prácticos</h2>
              <ul className="list-disc pl-6 text-muted-foreground space-y-3 mb-8">
                <li><strong>Visado:</strong> la mayoría de las nacionalidades lo necesitan, y muchas pueden pedir el e-Visa en línea. Compruebe los requisitos con tiempo.</li>
                <li><strong>Ropa:</strong> prendas ligeras de algodón que cubran hombros y rodillas para los lugares religiosos, y una chaqueta para las mañanas de invierno en el norte y para Munnar.</li>
                <li><strong>Calzado:</strong> fácil de quitar, porque se descalzará en templos y mezquitas.</li>
                <li><strong>Salud:</strong> beba solo agua embotellada y lleve repelente de mosquitos, sobre todo en Kerala.</li>
                <li><strong>Dinero:</strong> lleve algo de efectivo en rupias; en mercados y puestos pequeños no siempre aceptan tarjeta.</li>
                <li><strong>Ritmo:</strong> no intente ver todo. Los días en Munnar y en el barco casa están pensados para descansar.</li>
              </ul>

              <div className="bg-primary/10 border-l-4 border-primary p-6 rounded-r-lg mb-8">
                <h3 className="text-xl font-bold text-foreground mb-3">Haga esta ruta con nosotros</h3>
                <p className="text-muted-foreground mb-4">
                  Nuestro tour privado de 15 días y 14 noches recorre Delhi, Agra, Jaipur, Jodhpur y Kerala por 1.466 USD
                  por persona. Incluye hoteles de 3 estrellas con desayuno, una noche en barco casa en Alleppey, coche
                  privado con aire acondicionado, guías locales de habla inglesa y los vuelos de Jodhpur a Kochi y de
                  Kochi a Delhi.
                </p>
                <Link
                  href="/tours/india-grand-tour-15-days-delhi-agra-jaipur-jodhpur-kerala"
                  className="inline-flex px-6 py-3 bg-primary text-primary-foreground rounded-sm font-bold hover:bg-primary/90 transition"
                >
                  Ver el tour de 15 días →
                </Link>
              </div>

              <p className="text-muted-foreground leading-relaxed mb-8">
                ¿Le interesa también Nepal? Lea nuestro itinerario de{" "}
                <Link href="/blog/india-y-nepal-15-dias-itinerario" className="text-primary hover:underline">
                  India y Nepal en 15 días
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
