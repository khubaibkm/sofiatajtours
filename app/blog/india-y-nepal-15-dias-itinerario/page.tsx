import Image from "next/image"
import Link from "next/link"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { WhatsAppWidget } from "@/components/whatsapp-widget"
import { BlogPostingSchema, BreadcrumbSchema, FAQSchema } from "@/components/schema-markup"
import type { Metadata } from "next"

const POST_URL = "https://www.sofiatajtours.com/blog/india-y-nepal-15-dias-itinerario"
const HERO = "/images/tours/india-nepal/annapurna-from-sarangkot.jpg"
const HEADLINE = "India y Nepal en 15 días: itinerario, frontera, visados y consejos (2026)"

export const metadata: Metadata = {
  title: "India y Nepal en 15 días: itinerario completo, frontera y visados (Guía 2026)",
  description:
    "Cómo combinar India y Nepal en 15 días: Delhi, el Taj Mahal, Jaipur y Varanasi, y después Lumbini, Chitwan, Katmandú y Pokhara. Ruta día a día, cruce de frontera por Sunauli, visados, mejor época y consejos.",
  keywords:
    "India y Nepal en 15 días, viaje India y Nepal, itinerario India Nepal, Varanasi a Nepal, frontera Sunauli, visado Nepal, Katmandú, Pokhara, Chitwan, Lumbini, Taj Mahal, viaje a Nepal 2026",
  alternates: { canonical: POST_URL },
  openGraph: {
    type: "article",
    locale: "es_ES",
    url: POST_URL,
    siteName: "Sofia Taj Tours",
    title: "India y Nepal en 15 días: itinerario, frontera y visados",
    description:
      "Del Taj Mahal y el Ganges al Himalaya: un itinerario de 15 días por India y Nepal, con el cruce de frontera, los visados y la mejor época explicados.",
    publishedTime: "2026-12-05",
    modifiedTime: "2026-12-05",
    authors: ["Sofia Taj Tours"],
    section: "Itinerarios",
    images: [{ url: HERO, width: 1920, height: 1080, alt: "El Annapurna Sur y el Machapuchare vistos desde Sarangkot, Nepal" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "India y Nepal en 15 días: itinerario, frontera y visados",
    description:
      "Del Taj Mahal y el Ganges al Himalaya: un itinerario de 15 días por India y Nepal, con el cruce de frontera, los visados y la mejor época explicados.",
    images: [HERO],
  },
}

const faqs = [
  {
    question: "¿Se pueden ver India y Nepal en 15 días?",
    answer:
      "Sí, si se elige bien la ruta. Con 15 días se puede recorrer lo esencial del norte de la India (Delhi, Agra, Jaipur y Varanasi) y lo más importante de Nepal (Lumbini, Chitwan, Katmandú y Pokhara), combinando tren, carretera y algunos vuelos.",
  },
  {
    question: "¿Necesito visado para Nepal?",
    answer:
      "La mayoría de los viajeros extranjeros necesitan visado para Nepal. Muchas nacionalidades pueden obtenerlo a la llegada, tanto en el aeropuerto de Katmandú como en algunos pasos fronterizos terrestres, pero los requisitos dependen del pasaporte y pueden cambiar. Compruébelos antes de viajar.",
  },
  {
    question: "¿Qué pasa con mi visado indio si salgo a Nepal y vuelvo?",
    answer:
      "Al salir de la India hacia Nepal y volver a Delhi entrará dos veces en la India, así que su visado indio debe permitir más de una entrada. Revise el tipo de visado antes de solicitarlo.",
  },
  {
    question: "¿Cómo se cruza la frontera entre India y Nepal?",
    answer:
      "En esta ruta se cruza por tierra en Sunauli, cerca de Gorakhpur, el paso más habitual para ir a Lumbini. Hay que hacer el trámite de salida de la India y el de entrada en Nepal en las oficinas de inmigración de cada lado. En nuestro tour le acompañamos durante el traslado.",
  },
  {
    question: "¿Cuál es la mejor época para viajar a India y Nepal?",
    answer:
      "Octubre y noviembre son los meses ideales: cielos despejados en el Himalaya y temperaturas agradables en la India. De febrero a abril también es buena época. En diciembre y enero hace frío por las mañanas y puede haber niebla en el norte de la India. De junio a septiembre llega el monzón.",
  },
  {
    question: "¿Veré rinocerontes en Chitwan?",
    answer:
      "Chitwan es uno de los mejores lugares de Nepal para ver el rinoceronte indio de un cuerno, pero se trata de animales salvajes y nunca se puede garantizar un avistamiento.",
  },
]

const days = [
  { d: "Día 1", t: "Llegada a Delhi", x: "Recepción en el aeropuerto y traslado al hotel." },
  { d: "Día 2", t: "Delhi", x: "Jama Masjid, Chandni Chowk, la tumba de Humayun y el Fuerte Rojo por fuera." },
  { d: "Día 3", t: "Delhi → Agra (tren)", x: "Tren con aire acondicionado, el Taj Mahal y el Fuerte de Agra." },
  { d: "Día 4", t: "Agra → Jaipur", x: "Fatehpur Sikri y, si hay tiempo, el pozo escalonado de Chand Baori en Abhaneri." },
  { d: "Día 5", t: "Jaipur", x: "Fuerte Amber, Hawa Mahal, City Palace, Jantar Mantar y Jal Mahal." },
  { d: "Día 6", t: "Jaipur → Varanasi (vuelo)", x: "Vuelo con conexión, normalmente vía Delhi." },
  { d: "Día 7", t: "Varanasi", x: "Paseo en barca al amanecer por el Ganges, los ghats, el casco antiguo y el Ganga Aarti." },
  { d: "Día 8", t: "Varanasi → Lumbini", x: "Tren a Gorakhpur, frontera de Sunauli y llegada a Lumbini (Nepal)." },
  { d: "Día 9", t: "Lumbini", x: "Templo de Maya Devi, el Jardín Sagrado, el pilar de Ashoka y los monasterios." },
  { d: "Día 10", t: "Lumbini → Chitwan", x: "Visita a una aldea tharu y programa cultural cuando esté disponible." },
  { d: "Día 11", t: "Chitwan", x: "Safari en el Parque Nacional, observación de aves y canoa si está permitido." },
  { d: "Día 12", t: "Chitwan → Katmandú", x: "Carretera entre montañas, ríos y aldeas." },
  { d: "Día 13", t: "Katmandú", x: "Pashupatinath, Boudhanath, Swayambhunath y la plaza Durbar." },
  { d: "Día 14", t: "Katmandú → Pokhara", x: "En autobús turístico o avión, según la reserva. Lago Phewa y Lakeside." },
  { d: "Día 15", t: "Pokhara → Delhi", x: "Amanecer en Sarangkot y vuelo a Delhi vía Katmandú." },
]

export default function BlogPost() {
  const breadcrumbItems = [
    { name: "Home", url: "https://www.sofiatajtours.com" },
    { name: "Blog", url: "https://www.sofiatajtours.com/blog" },
    { name: "India y Nepal en 15 días", url: POST_URL },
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
              <span className="text-muted-foreground">India y Nepal en 15 días</span>
            </nav>

            <h1 className="text-4xl md:text-5xl font-serif font-bold text-foreground mb-6">{HEADLINE}</h1>

            <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground mb-8 pb-8 border-b border-border">
              <time dateTime="2026-12-05">Actualizado el 5 de diciembre de 2026</time>
              <span>•</span>
              <span>13 min de lectura</span>
              <span>•</span>
              <span>Itinerarios</span>
            </div>

            <div className="relative h-[400px] md:h-[500px] rounded-xl overflow-hidden mb-12">
              <Image
                src={HERO}
                alt="El Annapurna Sur y el Machapuchare vistos desde Sarangkot, sobre Pokhara"
                fill
                sizes="(min-width: 1024px) 896px, 100vw"
                className="object-cover"
                priority
              />
            </div>

            <div className="prose prose-lg max-w-none">
              <p className="text-xl text-muted-foreground leading-relaxed mb-8">
                Pocas rutas ofrecen tanto contraste en tan poco tiempo. En dos semanas puede ver el Taj Mahal, los
                palacios de Jaipur y las ceremonias del Ganges en Varanasi, cruzar a Nepal para visitar el lugar donde
                nació Buda, buscar rinocerontes en la selva de Chitwan y ver amanecer frente al Himalaya. Esta guía
                explica la ruta día a día, cómo se cruza la frontera y qué tener en cuenta con los visados.
              </p>

              <h2 className="text-3xl font-bold text-foreground mt-12 mb-6">La lógica de la ruta</h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                El recorrido avanza siempre hacia el este y luego hacia el norte, sin volver sobre sus pasos. Empieza
                en el Triángulo de Oro (Delhi, Agra y Jaipur), vuela a Varanasi y desde allí baja hacia la frontera de
                Nepal por Gorakhpur. Ya en Nepal, sigue por la llanura del Terai (Lumbini y Chitwan) hasta subir al
                valle de Katmandú y a Pokhara.
              </p>
              <p className="text-muted-foreground leading-relaxed mb-8">
                Al final, un vuelo de Pokhara a Delhi vía Katmandú le deja en el aeropuerto desde donde salen la
                mayoría de los vuelos internacionales.
              </p>

              <h2 className="text-3xl font-bold text-foreground mt-12 mb-6">Noches y transporte</h2>
              <div className="bg-card border border-border rounded-lg overflow-hidden mb-8">
                <table className="w-full text-sm">
                  <thead className="bg-primary/5">
                    <tr>
                      <th className="p-4 text-left text-foreground">Destino</th>
                      <th className="p-4 text-left text-foreground">Noches</th>
                      <th className="p-4 text-left text-foreground">Cómo se llega</th>
                    </tr>
                  </thead>
                  <tbody className="text-muted-foreground">
                    <tr className="border-t border-border"><td className="p-4 font-semibold">Delhi</td><td className="p-4">2</td><td className="p-4">Vuelo internacional</td></tr>
                    <tr className="border-t border-border"><td className="p-4 font-semibold">Agra</td><td className="p-4">1</td><td className="p-4">Tren con aire acondicionado</td></tr>
                    <tr className="border-t border-border"><td className="p-4 font-semibold">Jaipur</td><td className="p-4">2</td><td className="p-4">Vehículo privado</td></tr>
                    <tr className="border-t border-border"><td className="p-4 font-semibold">Varanasi</td><td className="p-4">2</td><td className="p-4">Vuelo con conexión</td></tr>
                    <tr className="border-t border-border"><td className="p-4 font-semibold">Lumbini (Nepal)</td><td className="p-4">2</td><td className="p-4">Tren y vehículo privado vía Sunauli</td></tr>
                    <tr className="border-t border-border"><td className="p-4 font-semibold">Chitwan</td><td className="p-4">2</td><td className="p-4">Vehículo privado</td></tr>
                    <tr className="border-t border-border"><td className="p-4 font-semibold">Katmandú</td><td className="p-4">2</td><td className="p-4">Transporte turístico</td></tr>
                    <tr className="border-t border-border"><td className="p-4 font-semibold">Pokhara</td><td className="p-4">1</td><td className="p-4">Autobús turístico o avión</td></tr>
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
                  El Taj Mahal cierra los viernes. Si el día 3 cae en viernes, conviene reorganizar las primeras jornadas.
                </p>
              </div>

              <h2 className="text-3xl font-bold text-foreground mt-12 mb-6">Varanasi, la ciudad sagrada del Ganges</h2>
              <div className="relative h-[280px] md:h-[380px] rounded-xl overflow-hidden mb-6">
                <Image
                  src="/images/tours/india-nepal/ganga-aarti-varanasi.jpg"
                  alt="Ceremonia del Ganga Aarti en el ghat Dashashwamedh de Varanasi"
                  fill
                  sizes="(min-width: 1024px) 896px, 100vw"
                  className="object-cover"
                />
              </div>
              <p className="text-muted-foreground leading-relaxed mb-4">
                Varanasi es una de las ciudades habitadas más antiguas del mundo y el lugar más sagrado del hinduismo.
                Sus <em>ghats</em>, las escalinatas que bajan hasta el río, están en actividad desde antes del amanecer:
                gente que se baña, reza, hace yoga o despide a sus difuntos.
              </p>
              <p className="text-muted-foreground leading-relaxed mb-8">
                Las dos experiencias imprescindibles son el paseo en barca al amanecer y el <strong>Ganga Aarti</strong>{" "}
                al anochecer en el ghat Dashashwamedh, una ceremonia de fuego, campanas y cantos dedicada al río.
                Observe con respeto y no fotografíe los crematorios.
              </p>

              <h2 className="text-3xl font-bold text-foreground mt-12 mb-6">Cruzar a Nepal por Sunauli</h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                Desde Varanasi se toma un tren hasta Gorakhpur y después un vehículo hasta Sunauli, el paso fronterizo
                más utilizado para ir a Lumbini. Allí hay que hacer dos trámites: la salida de la India en la oficina de
                inmigración india y la entrada en Nepal en la oficina nepalí, al otro lado.
              </p>
              <ul className="list-disc pl-6 text-muted-foreground space-y-3 mb-8">
                <li>Lleve el pasaporte a mano, con validez suficiente y páginas libres.</li>
                <li>Compruebe antes del viaje si puede obtener el visado de Nepal a la llegada con su nacionalidad.</li>
                <li>Su visado indio debe permitir varias entradas, porque volverá a la India al final del viaje.</li>
                <li>Lleve fotos de carné y algo de efectivo por si lo necesita para los trámites.</li>
                <li>Cuente con colas y esperas: es un paso con mucho tráfico de camiones y viajeros.</li>
              </ul>

              <h2 className="text-3xl font-bold text-foreground mt-12 mb-6">Lumbini y Chitwan: espiritualidad y selva</h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                <strong>Lumbini</strong>, Patrimonio de la Humanidad, es el lugar donde nació Siddhartha Gautama, el
                Buda. El templo de Maya Devi protege el punto exacto según la tradición, junto al pilar que el emperador
                Ashoka levantó en el siglo III a. C. Alrededor hay monasterios construidos por países budistas de todo
                el mundo.
              </p>
              <div className="relative h-[280px] md:h-[380px] rounded-xl overflow-hidden mb-6">
                <Image
                  src="/images/tours/india-nepal/chitwan-rhino.jpg"
                  alt="Rinoceronte indio de un cuerno con su cría en el Parque Nacional de Chitwan"
                  fill
                  sizes="(min-width: 1024px) 896px, 100vw"
                  className="object-cover"
                />
              </div>
              <p className="text-muted-foreground leading-relaxed mb-8">
                El <strong>Parque Nacional de Chitwan</strong>, también Patrimonio de la Humanidad, es selva y pradera
                en la llanura del Terai. Es famoso por el rinoceronte indio de un cuerno, y en él viven además ciervos,
                cocodrilos, cientos de especies de aves y tigres, aunque estos últimos son muy difíciles de ver. Ningún
                safari puede garantizar avistamientos, pero las probabilidades de ver rinocerontes son buenas.
              </p>

              <h2 className="text-3xl font-bold text-foreground mt-12 mb-6">Katmandú y Pokhara: templos y montañas</h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                El valle de Katmandú reúne varios monumentos Patrimonio de la Humanidad en pocos kilómetros. En un día
                se pueden ver el templo hindú de <strong>Pashupatinath</strong>, a orillas del río Bagmati; la gran
                estupa de <strong>Boudhanath</strong>, centro de la comunidad tibetana; <strong>Swayambhunath</strong>,
                el «templo de los monos», en lo alto de una colina; y la <strong>plaza Durbar</strong>, con sus pagodas
                y palacios.
              </p>
              <p className="text-muted-foreground leading-relaxed mb-8">
                <strong>Pokhara</strong> es el final perfecto: una ciudad tranquila junto al lago Phewa, con el
                Annapurna y el Machapuchare de fondo. Si el cielo está despejado, el amanecer desde el mirador de
                Sarangkot, con las cumbres tiñéndose de rosa, es uno de los grandes recuerdos del viaje.
              </p>

              <h2 className="text-3xl font-bold text-foreground mt-12 mb-6">Cuándo viajar</h2>
              <ul className="list-disc pl-6 text-muted-foreground space-y-3 mb-8">
                <li><strong>Octubre y noviembre:</strong> la mejor época. Cielos limpios en el Himalaya y temperaturas agradables en la India.</li>
                <li><strong>Diciembre y enero:</strong> buena visibilidad en Nepal, pero frío por las mañanas, y niebla frecuente en Delhi, Agra y Varanasi que puede retrasar trenes y vuelos.</li>
                <li><strong>Febrero a abril:</strong> buena época, con los rododendros en flor en Nepal. A partir de abril hace calor en las llanuras.</li>
                <li><strong>Mayo:</strong> calor intenso en la India y más bruma en las montañas.</li>
                <li><strong>Junio a septiembre:</strong> monzón, con lluvias fuertes y montañas a menudo cubiertas.</li>
              </ul>

              <h2 className="text-3xl font-bold text-foreground mt-12 mb-6">Consejos prácticos</h2>
              <ul className="list-disc pl-6 text-muted-foreground space-y-3 mb-8">
                <li><strong>Visados:</strong> revise los requisitos de la India y de Nepal para su pasaporte, y asegúrese de que el visado indio permita varias entradas.</li>
                <li><strong>Equipaje:</strong> el clima cambia mucho entre las llanuras y las montañas. Lleve capas y una chaqueta para Katmandú, Sarangkot y las mañanas de invierno.</li>
                <li><strong>Ropa:</strong> prendas que cubran hombros y rodillas para templos, mezquitas y estupas, y calzado fácil de quitar.</li>
                <li><strong>Safari:</strong> colores neutros (caqui, verde, beige) y repelente de mosquitos para Chitwan.</li>
                <li><strong>Dinero:</strong> necesitará rupias indias y rupias nepalíes. Lleve algo de efectivo para mercados y propinas.</li>
                <li><strong>Seguro de viaje:</strong> muy recomendable en un viaje con trenes, vuelos internos y dos países.</li>
              </ul>

              <div className="bg-primary/10 border-l-4 border-primary p-6 rounded-r-lg mb-8">
                <h3 className="text-xl font-bold text-foreground mb-3">Haga esta ruta con nosotros</h3>
                <p className="text-muted-foreground mb-4">
                  Nuestro gran tour de India y Nepal, de 15 días y 14 noches, cuesta 1.499 USD por persona. Incluye
                  hoteles de 3 estrellas con desayuno, trenes en la India, el vuelo Jaipur-Varanasi, el traslado de
                  Varanasi a Nepal, los vuelos de Pokhara a Delhi vía Katmandú, el transporte local y guías locales de
                  habla inglesa. No incluye los vuelos internacionales ni las tasas de visado.
                </p>
                <Link
                  href="/tours/india-nepal-grand-tour-15-days"
                  className="inline-flex px-6 py-3 bg-primary text-primary-foreground rounded-sm font-bold hover:bg-primary/90 transition"
                >
                  Ver el tour India y Nepal →
                </Link>
              </div>

              <p className="text-muted-foreground leading-relaxed mb-8">
                ¿Prefiere quedarse en la India y terminar entre los canales y las plantaciones de té del sur? Lea nuestro itinerario de{" "}
                <Link href="/blog/india-15-dias-itinerario-rajastan-kerala" className="text-primary hover:underline">
                  India en 15 días con Rajastán y Kerala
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
