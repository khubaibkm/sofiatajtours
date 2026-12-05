import type { Tour } from "./tours"

const FRIDAY_NOTE_EN = "The Taj Mahal is closed on Fridays. Please plan your tour for another day of the week."

export const extraTours: Tour[] = [
  // ---------------------------------------------------------------------------
  // Golden Triangle with wildlife (English)
  // ---------------------------------------------------------------------------
  {
    slug: "golden-triangle-tour-with-wildlife-6-days",
    title: "Golden Triangle Tour with Wildlife - Delhi, Agra, Ranthambore & Jaipur 5N/6D",
    description:
      "Combine India's most famous heritage circuit with a real wildlife adventure on this 6-day private tour. See the Taj Mahal at sunrise, the forts and palaces of Jaipur and Delhi's landmarks, then head into Ranthambore National Park for tiger safaris by canter or jeep. Private AC car, live guide, airport or hotel pickup, free cancellation.",
    location: "Delhi, Agra, Ranthambore, Jaipur",
    duration: "6 Days",
    // TODO: confirm the real price for this tour. Placeholder = same as the 6-day Udaipur tour.
    price: 210,
    priceINR: 19091,
    category: "golden-triangle",
    features: ["Tiger Safari Option", "Pickup Available"],
    languages: ["Hindi", "English", "Spanish", "Russian", "French"],
    images: [
      "/images/golden-triangle-and-wildlife.jpg",
      "/images/wildlife.webp",
      "/images/taj (16).jpeg",
      "/images/taj (19).jpeg",
      "/images/golden-triangle-with-wildlife-safari-500x500.webp",
      "/images/taj (111).jpg",
      "/images/taj (34).jpg",
      "/images/taj (8).jpeg",
      "/images/taj (14).jpeg",
      "/images/taj (18).jpeg",
      "/images/taj (20).jpeg",
      "/images/taj (98).jpg",
      "/images/taj (99).jpg",
      "/images/taj (94).jpg",
      "/images/taj (97).jpg",
      "/images/taj (41).jpg",
      "/images/taj (36).jpg",
    ],
    videos: [],
    overview: [
      "History, culture and wildlife in one journey. This 6-day private tour links the three cities of the Golden Triangle, Delhi, Agra and Jaipur, with Ranthambore National Park, one of India's best-known places to look for wild tigers.",
      "You watch the Taj Mahal at sunrise, walk through Agra Fort, Amber Fort and the City Palace, then spend a full day in Ranthambore on safari by canter or jeep. A live guide explains each stop, and a private air-conditioned vehicle keeps every transfer comfortable.",
    ],
    pickup: "Delhi airport, railway station or hotel (also Gurgaon, Noida and Faridabad)",
    highlights: [
      "Tiger safaris in Ranthambore National Park by canter or jeep",
      "Taj Mahal at sunrise and a guided visit to Agra Fort",
      "Amber Fort, Jal Mahal, Hawa Mahal, Jantar Mantar and the City Palace in Jaipur",
      "Delhi's landmarks: Red Fort, Qutub Minar, Humayun's Tomb, India Gate and Lotus Temple",
      "Private air-conditioned vehicle with uniformed driver and a live guide",
      "Guides in Hindi, English, Spanish, Russian and French",
    ],
    itinerary: [
      {
        day: 1,
        title: "Arrival in Delhi",
        description: "",
        steps: [
          { title: "Airport or railway station pickup", description: "Your driver meets you and takes you to your hotel." },
          { title: "Check in and relax", description: "Rest after your journey. Optional Delhi sightseeing if time permits." },
          { title: "Overnight in Delhi" },
        ],
      },
      {
        day: 2,
        title: "Delhi Sightseeing, then Drive to Agra",
        description: "",
        steps: [
          {
            title: "Red Fort",
            description: "The UNESCO World Heritage Site built by Shah Jahan in 1638.",
          },
          {
            title: "Qutub Complex",
            description: "See the Qutub Minar, the mosque, the Iron Pillar and the tombs.",
          },
          {
            title: "Humayun's Tomb",
            description: "Often called the dormitory of the Mughals, with more than 150 members of the royal family buried here.",
          },
          { title: "Lunch in Delhi", description: "At a well-known local restaurant." },
          {
            title: "India Gate and Lutyens' Delhi",
            description: "Drive past Parliament House, India Gate, Rashtrapati Bhavan and Raj Ghat. These are viewed from outside.",
          },
          { title: "Lotus Temple and Akshardham", description: "Visit the Lotus Temple and the carved Akshardham temple complex." },
          { title: "Jama Masjid and Chandni Chowk", description: "Explore India's largest mosque and the old market." },
          { title: "Evening drive to Agra", description: "Transfer to your hotel for the night in Agra." },
        ],
      },
      {
        day: 3,
        title: "Agra Sightseeing, then Ranthambore",
        description: "",
        steps: [
          {
            title: "Taj Mahal at sunrise",
            description: "Visit in the early morning light and explore the grounds. Sunrise timing depends on the weather.",
          },
          { title: "Breakfast", description: "Try traditional Agra flavours such as bedai and jalebi." },
          {
            title: "Agra Fort",
            description: "The red sandstone fort built by Emperor Akbar in 1565, blending Hindu and Central Asian architecture.",
          },
          { title: "Optional shopping", description: "Handicrafts, marble inlay, carpets and leather goods." },
          { title: "Drive to Ranthambore", description: "About 3-4 hours by road, then hotel check-in." },
          { title: "Evening tiger safari", description: "Enter the park by canter or jeep, then dinner and overnight in Ranthambore." },
        ],
      },
      {
        day: 4,
        title: "Full Day in Ranthambore",
        description: "",
        steps: [
          { title: "Morning tiger safari", description: "About 4 hours in the park by canter or jeep." },
          { title: "Breakfast at the hotel", description: "Freshen up and rest after the safari." },
          { title: "Lunch at the hotel" },
          { title: "Evening tiger safari", description: "Stay in the park until sunset, then dinner and overnight in Ranthambore." },
        ],
      },
      {
        day: 5,
        title: "Last Safari, then Jaipur",
        description: "",
        steps: [
          { title: "Early morning tiger safari", description: "A final safari of about 4 hours, then breakfast." },
          { title: "Drive to Jaipur", description: "About 3 hours by road." },
          {
            title: "Amer (Amber) Fort",
            description: "About 11 km from the city. Built in the 16th century by Man Singh, Akbar's general, in a blend of Hindu and Mughal styles.",
          },
          { title: "Jal Mahal", description: "See the floating palace on Man Sagar Lake." },
          { title: "Hotel check-in and overnight in Jaipur" },
        ],
      },
      {
        day: 6,
        title: "Jaipur Sightseeing, then Return to Delhi",
        description: "",
        steps: [
          { title: "Breakfast at the hotel" },
          {
            title: "Hawa Mahal",
            description: "The Palace of Winds in pink sandstone, built in 1799 by Maharaja Sawai Pratap Singh.",
          },
          {
            title: "Jantar Mantar",
            description: "The astronomical observatory built in 1734 by Sawai Jai Singh II.",
          },
          {
            title: "City Palace",
            description: "The royal palace complex of the Chandra Mahal and Mubarak Mahal, built between 1729 and 1732.",
          },
          { title: "Lunch in Jaipur", description: "Try local specialities such as Dal Bati Churma, onion kachori and ghevar." },
          { title: "Drive back to Delhi", description: "The tour ends on your arrival in Delhi." },
        ],
      },
    ],
    included: [
      "Private air-conditioned car or Tempo Traveller for all sightseeing and transfers",
      "Private uniformed driver",
      "Live tour guide (Hindi, English, Spanish, Russian or French)",
      "Airport, railway station or hotel pickup and drop-off",
      "All parking, tolls, taxes, fuel and interstate taxes",
    ],
    excluded: ["Personal expenses", "Anything not listed under What's Included"],
    importantInfo: [
      "Optional add-ons on request: monument entry tickets, Ranthambore tiger safaris (canter or jeep), and 3-star or 5-star hotels with breakfast.",
      "Sunrise timing at the Taj Mahal depends on the weather.",
      FRIDAY_NOTE_EN,
      "Parliament House and Rashtrapati Bhavan are viewed from outside only.",
      "Free cancellation up to 24 hours before the tour starts.",
    ],
  },

  // ---------------------------------------------------------------------------
  // Sunrise Taj Mahal with a Spanish-speaking guide (Spanish)
  // ---------------------------------------------------------------------------
  {
    slug: "amanecer-taj-mahal-desde-delhi-guia-en-espanol",
    locale: "es",
    title: "Tour al Amanecer en el Taj Mahal desde Delhi con Guía en Español",
    description:
      "El mejor tour para ver el amanecer en el Taj Mahal desde Delhi, con guía oficial de habla hispana. Recogida en su hotel o aeropuerto en vehículo privado con aire acondicionado, visita al Taj Mahal y al Fuerte de Agra, transporte de ida y vuelta, peajes y agua embotellada incluidos.",
    location: "Delhi a Agra",
    duration: "Aprox. 13 horas",
    price: 45,
    priceINR: 4091,
    category: "taj-mahal",
    features: ["Guía en español", "Recogida incluida"],
    languages: ["Español"],
    groupSize: "Privado",
    images: [
      "/images/taj (36).jpg",
      "/images/taj (34).jpg",
      "/images/taj (49).jpg",
      "/images/taj (58).jpg",
      "/images/taj (60).jpg",
      "/images/taj (2).jpeg",
      "/images/taj (23).jpeg",
      "/images/taj (39).jpg",
      "/images/taj (44).jpg",
    ],
    videos: [],
    overview: [
      "¿Está planeando su viaje a la India? El tour al Taj Mahal al amanecer desde Delhi es la experiencia más mágica y fotografiada del mundo. Con nuestro guía de habla hispana, descubrirá la historia, los mitos y los secretos del Taj Mahal en su propio idioma, viajando de forma cómoda, segura y sin estrés.",
      "Asegure su cupo y viva una mañana de cuento de hadas con Sofía Taj Tours.",
    ],
    pickup: "Recogida en su hotel o en el aeropuerto de Delhi",
    highlights: [
      "Guías expertos en español: olvídese de las barreras del idioma, nuestros guías locales dominan el español a la perfección.",
      "Evite las multitudes y el calor: el amanecer es el momento más fresco del día y ideal para disfrutar de una atmósfera de paz.",
      "Fotografías perfectas: nuestro guía conoce los mejores puntos fotográficos («secret spots») para capturar fotos perfectas.",
      "Servicio VIP de puerta a puerta: recogida directamente en su hotel o aeropuerto en Delhi en vehículo privado climatizado.",
    ],
    itinerary: [
      {
        day: 1,
        title: "Itinerario detallado del tour",
        description: "",
        steps: [
          {
            time: "02:30 AM",
            title: "Recogida en Delhi",
            description:
              "Nuestro chofer privado lo buscará en su hotel o aeropuerto en Delhi para trasladarse cómodamente hacia Agra en un vehículo con aire acondicionado.",
          },
          {
            time: "05:45 AM",
            title: "Llegada a Agra y encuentro con el guía",
            description:
              "Nos reuniremos con su guía oficial en español e ingresaremos directo al monumento evitando las largas filas de la taquilla.",
          },
          {
            time: "06:00 AM",
            title: "El espectáculo del amanecer",
            description:
              "Contemple cómo el Taj Mahal cambia de color con la luz de la mañana mientras su guía le explica la hermosa historia de amor detrás de su arquitectura.",
          },
          {
            time: "08:30 AM",
            title: "Desayuno (opcional)",
            description: "Después de la visita y una sesión de fotos inolvidable, podrá disfrutar de un merecido desayuno.",
          },
          {
            time: "09:30 AM",
            title: "Visita al Fuerte de Agra",
            description:
              "Continuamos con una visita guiada al imponente palacio amurallado desde donde el emperador contemplaba el Taj Mahal.",
          },
          {
            time: "12:30 PM",
            title: "Regreso a Delhi",
            description:
              "Iniciamos el viaje de retorno, llegando cómodamente a su punto de origen en Delhi alrededor de las 04:00 PM.",
          },
        ],
      },
    ],
    included: [
      "Guía oficial certificado por el Ministerio de Turismo de la India (habla hispana)",
      "Transporte privado de ida y vuelta desde Delhi en coche privado con aire acondicionado",
      "Chofer profesional, peajes de autopista, impuestos y estacionamientos incluidos",
      "Agua embotellada fría disponible durante todo el trayecto",
    ],
    importantInfo: [
      "El Taj Mahal permanece cerrado los viernes. Por favor, planifique su tour para otro día de la semana.",
      "Es una salida muy temprana: la recogida es a las 02:30 AM para estar en el Taj Mahal al amanecer.",
      "El desayuno después de la visita es opcional.",
    ],
  },

  // ---------------------------------------------------------------------------
  // Old Agra heritage walk (English)
  // ---------------------------------------------------------------------------
  {
    slug: "old-agra-heritage-temple-bazaar-walking-tour",
    title: "Old Agra Heritage, Temple & Bazaar Walking Tour (3 Hours)",
    description:
      "Discover Old Agra on foot with a private local guide: the Mughal-era Jama Masjid, Shri Mankameshwar Temple, the spice lanes of Rawatpara, Kinari and Johari Bazaars, and a taste of petha, bedai and jalebi. 3 hours, English or Spanish guide, hotel pickup and drop-off included.",
    location: "Agra",
    duration: "3 Hours",
    price: 10,
    priceINR: 909,
    category: "taj-mahal",
    features: ["Walking Tour", "Hotel Pickup & Drop", "English / Spanish Guide"],
    languages: ["English", "Spanish"],
    groupSize: "Private tour",
    pickup: "Hotel pickup and drop-off in Agra",
    images: [
      "/images/tours/old-agra/jama-masjid-agra.jpg",
      "/images/tours/old-agra/old-agra-bazaar.jpg",
      "/images/tours/old-agra/indian-spice-market.jpg",
      "/images/tours/old-agra/jama-masjid-courtyard.jpg",
      "/images/tours/old-agra/old-agra-haveli.jpg",
      "/images/tours/old-agra/jalebi.jpg",
      "/images/tours/old-agra/jama-masjid-street.jpg",
      "/images/tours/old-agra/agra-petha.jpg",
    ],
    videos: [],
    overview: [
      "There is more to Agra than the Taj Mahal. On this easy-paced 3-hour walk, a private local guide takes you into the old city: the Mughal-era Jama Masjid, the Shiva temple of Shri Mankameshwar, spice-trading lanes, wedding and jewellery bazaars, and a taste of Agra's best-known sweets and snacks.",
      "Along the way your guide shares stories about the city's architecture, faith, crafts, everyday life and food. We pick you up from your hotel, and drop you back at the end, so all you need to bring is comfortable shoes and some curiosity.",
    ],
    highlights: [
      "Mughal heritage: the architecture of Jama Masjid and its place in historic Agra",
      "Living spirituality: Hindu worship traditions at Shri Mankameshwar Temple",
      "Traditional commerce: the Rawatpara spice market, Kinari Bazaar and Johari Bazaar",
      "Local flavours: an introduction to Agra petha, bedai and jalebi",
      "A private local guide in English or Spanish",
      "Hotel pickup and drop-off in Agra included",
    ],
    itinerary: [
      {
        day: 1,
        title: "Your 3-Hour Walking Route",
        description: "",
        steps: [
          {
            time: "35 minutes",
            title: "Shahi Jama Masjid",
            description:
              "Begin at the historic Jama Masjid near Agra Fort. Learn about its Mughal-era history, its link with Jahanara Begum, Shah Jahan's daughter, and the mosque's domes, arches, courtyard and role in the city's religious life.",
          },
          {
            time: "40 minutes",
            title: "Shri Mankameshwar Temple",
            description:
              "Visit one of Old Agra's best-known Shiva temples. Your guide introduces the temple's religious significance, the worship of Lord Shiva, offerings and everyday devotional traditions.",
          },
          {
            time: "30 minutes",
            title: "Rawatpara Spice Market",
            description:
              "Explore a lively traditional trading area full of colour and aroma. Learn about spices such as cardamom, cloves, turmeric and chilli, and how they are used in regional cooking. Shop visits are optional.",
          },
          {
            time: "35 minutes",
            title: "Kinari Bazaar",
            description:
              "Walk the famous market lanes known for wedding supplies, decorative trims, fabrics, embroidery materials and colourful shopfronts, and discover the role of traditional markets in local celebrations and family businesses.",
          },
          {
            time: "20 minutes",
            title: "Johari Bazaar",
            description:
              "See the traditional jewellery-shopping area and learn about local retail culture, ornaments and craft traditions. Shopping is optional; you are welcome simply to look and photograph the street.",
          },
          {
            time: "20 minutes",
            title: "Local Food Experience",
            description:
              "Finish with Agra's popular local flavours. Depending on availability and your preference, try or learn about Agra petha, bedai and jalebi. Food is optional and paid directly by guests. Then we drive you back to your hotel.",
          },
        ],
      },
    ],
    included: [
      "Private guided walking experience",
      "Local cultural and historical commentary",
      "English or Spanish-speaking guide (subject to confirmation)",
      "Hotel pickup and drop-off in Agra",
    ],
    excluded: [
      "Food, drinks and personal shopping",
      "Tips and personal expenses",
      "Any entry, donation or photography fee, if applicable",
    ],
    importantInfo: [
      "This is a suggested route. Your guide may change the order or shorten a stop to keep the walk within three hours, depending on traffic, weather, prayer times and crowds.",
      "Friday prayers, festivals, ceremonies and local closures can affect visits to the mosque and temple. Access is always subject to each site's rules.",
      "Market opening days and shop hours vary. We confirm them before your tour.",
      "Ask before photographing people, worshippers or shop interiors. Photography may be restricted inside religious spaces.",
      "Free cancellation up to 24 hours before the tour starts.",
    ],
    whatToBring: [
      "Comfortable walking shoes",
      "Drinking water",
      "Clothing that covers shoulders and knees for the mosque and temple",
      "Some cash for snacks and optional shopping",
    ],
    faqs: [
      {
        question: "Does this tour include the Taj Mahal?",
        answer:
          "No. This walk focuses on Old Agra: Jama Masjid, Shri Mankameshwar Temple, the old bazaars and local food. Many guests add it to a Taj Mahal visit on the same day. Message us on WhatsApp and we will help you plan the timing.",
      },
      {
        question: "Is hotel pickup included?",
        answer:
          "Yes. We pick you up from your hotel in Agra, take you to the starting point at Jama Masjid, and drop you back at your hotel after the walk.",
      },
      {
        question: "How much walking is involved?",
        answer:
          "It is an easy-paced walk of about three hours with short stops along the way. The lanes are busy and uneven in places, so comfortable shoes are a good idea.",
      },
      {
        question: "What should I wear?",
        answer:
          "Dress modestly, with shoulders and knees covered, because you visit a mosque and a temple. You may be asked to remove your shoes at religious sites, so shoes that slip on and off easily help.",
      },
      {
        question: "Is the food included?",
        answer:
          "Food tastings are optional and paid directly by guests, so you only pay for what you choose to try. Your guide will recommend good places for petha, bedai and jalebi.",
      },
    ],
  },

  // ---------------------------------------------------------------------------
  // 15-day India grand tour with Kerala (English)
  // ---------------------------------------------------------------------------
  {
    slug: "india-grand-tour-15-days-delhi-agra-jaipur-jodhpur-kerala",
    title: "15-Day India Grand Tour - Delhi, Agra, Jaipur, Jodhpur & Kerala 14N/15D",
    description:
      "See Mughal India, royal Rajasthan and the backwaters of Kerala on one private 15-day tour: Delhi, the Taj Mahal at sunrise, Jaipur, the Blue City of Jodhpur, Fort Kochi, the tea hills of Munnar and a night on an Alleppey houseboat. 3-star hotels, private AC car and domestic flights included.",
    location: "Delhi, Agra, Jaipur, Jodhpur, Kerala",
    duration: "15 Days",
    price: 1466,
    priceINR: 133273,
    category: "golden-triangle",
    features: ["Flights Included", "3-Star Hotels", "Houseboat Night"],
    languages: ["English"],
    groupSize: "Private tour",
    pickup: "Delhi International Airport (IGI)",
    images: [
      "/images/tours/india-kerala/kerala-houseboat.jpg",
      "/images/tours/india-kerala/munnar-tea-gardens.jpg",
      "/images/tours/india-kerala/mehrangarh-fort.jpg",
      "/images/taj (39).jpg",
      "/images/tours/india-kerala/fort-kochi-fishing-nets.jpg",
      "/images/tours/india-kerala/amber-fort.jpg",
      "/images/tours/india-kerala/jodhpur-blue-city.jpg",
      "/images/tours/india-kerala/alleppey-backwaters.jpg",
      "/images/tours/india-kerala/fort-kochi-sunset.jpg",
      "/images/tours/india-kerala/kathakali.jpg",
    ],
    videos: [],
    overview: [
      "Discover India's Mughal heritage, royal Rajasthan, vibrant cities and the peaceful landscapes of Kerala on one carefully planned journey. In 15 days you travel from the lanes of Old Delhi and the Taj Mahal at sunrise to the forts of Jaipur and Jodhpur, then fly south to Kerala.",
      "In Kerala you explore Fort Kochi, drive up into the tea hills of Munnar and spend a night on a traditional houseboat in the Alleppey backwaters. Every road journey is in a private air-conditioned car, you stay in 3-star hotels with breakfast, and the domestic flights from Jodhpur to Kochi and from Kochi back to Delhi are included.",
    ],
    highlights: [
      "The Taj Mahal at sunrise, Agra Fort and the Baby Taj",
      "Amber Fort, Hawa Mahal, City Palace and Jantar Mantar in Jaipur",
      "Mehrangarh Fort and the blue lanes of Jodhpur",
      "Chinese fishing nets, Jewish Town and Mattancherry Palace in Fort Kochi",
      "Tea plantations and mountain views in Munnar",
      "A night on a traditional houseboat in the Alleppey backwaters",
      "Domestic flights Jodhpur to Kochi and Kochi to Delhi included",
    ],
    itinerary: [
      {
        day: 1,
        title: "Arrival in Delhi",
        description: "Overnight in Delhi.",
        steps: [
          { title: "Arrive at Indira Gandhi International Airport", description: "Our representative meets you at arrivals." },
          { title: "Private transfer to your hotel", description: "Check in and relax after your flight." },
        ],
      },
      {
        day: 2,
        title: "Delhi Sightseeing",
        description: "Overnight in Delhi.",
        steps: [
          { title: "Jama Masjid and Chandni Chowk", description: "Explore the lively lanes of Old Delhi, including a traditional rickshaw ride." },
          { title: "Red Fort, India Gate and Parliament", description: "See the Red Fort from outside and drive past India Gate and the Parliament area." },
          { title: "Qutub Minar and Lotus Temple" },
        ],
      },
      {
        day: 3,
        title: "Delhi to Agra by Private Car",
        description: "Overnight in Agra.",
        steps: [
          { title: "Drive to Agra after breakfast", description: "About 230 km, roughly 3.5-4.5 hours depending on traffic." },
          { title: "Hotel check-in and free time" },
        ],
      },
      {
        day: 4,
        title: "Agra Sightseeing",
        description: "Overnight in Agra.",
        steps: [
          { title: "Taj Mahal at sunrise", description: "Visit early in the morning, then return to the hotel for breakfast." },
          { title: "Agra Fort" },
          { title: "Itmad-ud-Daulah (Baby Taj)" },
          { title: "Optional shopping", description: "Time for local marble handicrafts." },
        ],
      },
      {
        day: 5,
        title: "Agra to Jaipur via Fatehpur Sikri",
        description: "Overnight in Jaipur.",
        steps: [
          { title: "Fatehpur Sikri", description: "Explore the former Mughal capital, including Buland Darwaza (subject to access and opening hours)." },
          { title: "Continue to Jaipur", description: "Check in to your hotel." },
        ],
      },
      {
        day: 6,
        title: "Jaipur Sightseeing",
        description: "Overnight in Jaipur.",
        steps: [
          { title: "Amber Fort", description: "The impressive hilltop fort outside Jaipur." },
          { title: "Hawa Mahal, City Palace and Jantar Mantar" },
          { title: "Jal Mahal and the bazaars", description: "A photo stop at the Water Palace, then time in Jaipur's traditional markets." },
        ],
      },
      {
        day: 7,
        title: "Jaipur to Jodhpur by Private Car",
        description: "Overnight in Jodhpur.",
        steps: [
          { title: "Drive to Jodhpur after breakfast", description: "About 335 km, roughly 5.5-6.5 hours with refreshment stops." },
          { title: "Arrive in Jodhpur, check in and relax" },
        ],
      },
      {
        day: 8,
        title: "Jodhpur Sightseeing",
        description: "Overnight in Jodhpur.",
        steps: [
          { title: "Mehrangarh Fort", description: "History, architecture and views over the Blue City." },
          { title: "Jaswant Thada and Umaid Bhawan Palace", description: "Visitor access to the palace is subject to availability." },
          { title: "Clock Tower and Sardar Market", description: "Walk the blue-painted lanes of the old city." },
        ],
      },
      {
        day: 9,
        title: "Jodhpur to Kochi, Kerala, by Flight",
        description: "Overnight in Kochi.",
        steps: [
          { title: "Transfer to Jodhpur Airport", description: "According to the confirmed flight schedule." },
          { title: "Fly to Kochi", description: "A connecting flight may be required; direct service is not guaranteed." },
          { title: "Arrival transfer", description: "Our local representative meets you at Cochin International Airport and takes you to your hotel." },
        ],
      },
      {
        day: 10,
        title: "Kochi Sightseeing",
        description: "Overnight in Kochi.",
        steps: [
          { title: "Fort Kochi and the Chinese fishing nets" },
          { title: "St. Francis Church and Mattancherry Palace", description: "Subject to opening hours." },
          { title: "Jewish Town", description: "Explore the historic area and its local streets and markets." },
        ],
      },
      {
        day: 11,
        title: "Kochi to Munnar by Private Car",
        description: "Overnight in Munnar.",
        steps: [
          { title: "Drive to Munnar after breakfast", description: "About 125-135 km, roughly 4-5 hours, with views of hills, waterfalls and tea plantations." },
          { title: "Arrive in Munnar and check in" },
        ],
      },
      {
        day: 12,
        title: "Munnar Sightseeing",
        description: "Overnight in Munnar.",
        steps: [
          { title: "Tea gardens and the Tea Museum", description: "Subject to opening." },
          { title: "Mattupetty Dam and Echo Point", description: "Subject to local access and conditions." },
          { title: "Free time", description: "Enjoy the mountain scenery and the relaxed pace of Munnar." },
        ],
      },
      {
        day: 13,
        title: "Munnar to Alleppey and Houseboat Experience",
        description: "Overnight in Alleppey houseboat.",
        steps: [
          { title: "Drive to Alleppey (Alappuzha)", description: "About 170-180 km, roughly 4.5-5.5 hours." },
          { title: "Board your houseboat", description: "Cruise the backwaters past villages and coconut-lined waterways." },
          { title: "Night on the houseboat", description: "Meals on board depend on the houseboat package confirmed at booking." },
        ],
      },
      {
        day: 14,
        title: "Alleppey to Kochi",
        description: "Overnight in Kochi.",
        steps: [
          { title: "Breakfast on the houseboat", description: "Disembark at the scheduled check-out time." },
          { title: "Drive to Kochi", description: "About 55-60 km, roughly 1.5-2 hours." },
          { title: "Free time", description: "Shopping or relaxation, with an optional Kathakali cultural performance." },
        ],
      },
      {
        day: 15,
        title: "Fly from Kochi to Delhi",
        description: "",
        steps: [
          { title: "Breakfast at the hotel", description: "Subject to your departure time." },
          { title: "Transfer to Cochin International Airport", description: "For your included flight back to Delhi." },
          { title: "Tour ends in Delhi", description: "With wonderful memories of India." },
        ],
      },
    ],
    included: [
      "14 nights in 3-star hotels: Delhi 2, Agra 2, Jaipur 2, Jodhpur 2, Kochi 3, Munnar 2",
      "1 night on a traditional houseboat in Alleppey",
      "Daily breakfast at the hotels",
      "Private air-conditioned car for all road journeys in the itinerary",
      "Domestic flight from Jodhpur to Kochi (a connection may be required)",
      "Domestic flight from Kochi to Delhi at the end of the tour",
      "Airport transfers as per the itinerary",
      "English-speaking local guides for sightseeing",
    ],
    excluded: [
      "International flights",
      "Monument entrance fees, unless included in your booking confirmation",
      "Lunch and dinner, except meals included in the houseboat package",
      "Travel insurance",
      "Personal expenses, tips and gratuities",
      "Optional activities such as the Kathakali performance",
    ],
    importantInfo: [
      "All distances and journey times are approximate and depend on traffic, weather, road conditions and stops.",
      "Flight schedules can change, and the Jodhpur to Kochi flight may need a connection. Flights are confirmed before the tour is finalised.",
      "Hotel and houseboat names, room categories, meal plans and exact inclusions are confirmed in your final quotation.",
      FRIDAY_NOTE_EN,
      "Monument visits and cultural activities are subject to opening days, local rules and availability.",
    ],
    faqs: [
      {
        question: "Are the domestic flights included in the price?",
        answer:
          "Yes. The flight from Jodhpur to Kochi and the flight from Kochi back to Delhi at the end of the tour are both included. International flights are not included.",
      },
      {
        question: "What kind of hotels will I stay in?",
        answer:
          "You stay 14 nights in total: 13 nights in selected 3-star hotels with daily breakfast, and one night on a traditional houseboat in the Alleppey backwaters. The exact hotels are confirmed in your final quotation.",
      },
      {
        question: "Is this a private tour?",
        answer:
          "Yes. You travel in a private air-conditioned car with your own driver, and English-speaking local guides join you for the sightseeing.",
      },
      {
        question: "Are meals included on the houseboat?",
        answer:
          "Meals on the houseboat depend on the houseboat package confirmed at booking. In hotels, breakfast is included every day; lunch and dinner are not.",
      },
      {
        question: "Can I change the itinerary?",
        answer:
          "Yes. This is a private tour, so we can adjust the route, add nights or upgrade hotels. Message us on WhatsApp with your dates and we will send you a quotation.",
      },
    ],
  },

  // ---------------------------------------------------------------------------
  // 15-day India & Nepal grand tour (English)
  // ---------------------------------------------------------------------------
  {
    slug: "india-nepal-grand-tour-15-days",
    title: "Grand Tour of India & Nepal - Delhi, Agra, Jaipur, Varanasi & Nepal 14N/15D",
    description:
      "Two countries in one 15-day journey: Delhi, the Taj Mahal, Jaipur and the ghats of Varanasi in India, then Lumbini, Chitwan National Park, Kathmandu and Pokhara in Nepal. 3-star hotels with breakfast, trains, flights, local transport and English-speaking guides included.",
    location: "Delhi, Agra, Jaipur, Varanasi, Nepal",
    duration: "15 Days",
    price: 1499,
    priceINR: 136273,
    category: "golden-triangle",
    features: ["Flights Included", "3-Star Hotels", "India + Nepal"],
    languages: ["English"],
    groupSize: "Private tour",
    pickup: "Delhi International Airport (IGI)",
    images: [
      "/images/tours/india-nepal/boudhanath-stupa.jpg",
      "/images/taj (36).jpg",
      "/images/tours/india-nepal/ganga-aarti-varanasi.jpg",
      "/images/tours/india-nepal/annapurna-from-sarangkot.jpg",
      "/images/tours/india-nepal/chitwan-rhino.jpg",
      "/images/tours/india-nepal/varanasi-sunrise-boats.jpg",
      "/images/tours/india-nepal/lumbini-maya-devi-temple.jpg",
      "/images/tours/india-nepal/kathmandu-durbar-square.jpg",
      "/images/tours/india-nepal/phewa-lake-pokhara.jpg",
      "/images/tours/india-nepal/swayambhunath.jpg",
    ],
    videos: [],
    overview: [
      "Discover the incredible diversity of India and Nepal on a 15-day journey that combines history, culture, spirituality, nature and spectacular Himalayan landscapes. From the magnificent Taj Mahal to the ancient temples of Kathmandu, this tour offers an authentic and memorable experience.",
      "In India you see Delhi, Agra, Jaipur and the sacred ghats of Varanasi. You then cross into Nepal to visit Lumbini, the birthplace of Buddha, look for one-horned rhinos in Chitwan National Park, explore Kathmandu's temples and stupas, and watch the sun rise over the Himalaya from Sarangkot above Pokhara.",
    ],
    highlights: [
      "The Taj Mahal and Agra Fort",
      "Amber Fort, Hawa Mahal and City Palace in Jaipur",
      "A sunrise boat ride on the Ganges and the evening Ganga Aarti in Varanasi",
      "Maya Devi Temple in Lumbini, the birthplace of Buddha",
      "A safari in Chitwan National Park and a visit to a Tharu village",
      "Pashupatinath, Boudhanath, Swayambhunath and Durbar Square in Kathmandu",
      "Phewa Lake and a Himalayan sunrise from Sarangkot, Pokhara",
    ],
    itinerary: [
      {
        day: 1,
        title: "Arrival in Delhi",
        description: "Overnight in Delhi.",
        steps: [
          { title: "Meet and greet at Delhi International Airport" },
          { title: "Private transfer to your hotel", description: "Help with check-in, then free time to relax after your flight." },
        ],
      },
      {
        day: 2,
        title: "Delhi City Tour",
        description: "Overnight in Delhi.",
        steps: [
          { title: "Jama Masjid and Chandni Chowk" },
          { title: "Humayun's Tomb" },
          { title: "Red Fort (exterior)", description: "Plus India Gate, depending on the time available." },
        ],
      },
      {
        day: 3,
        title: "Delhi to Agra by Train",
        description: "Overnight in Agra.",
        steps: [
          { title: "Air-conditioned train to Agra" },
          { title: "Taj Mahal", description: "Discover the story of Shah Jahan and Mumtaz Mahal." },
          { title: "Agra Fort" },
          { title: "Free time", description: "For local markets and handicrafts." },
        ],
      },
      {
        day: 4,
        title: "Agra to Jaipur by Road",
        description: "Overnight in Jaipur.",
        steps: [
          { title: "Fatehpur Sikri", description: "The former Mughal capital, on the way to Jaipur." },
          { title: "Chand Baori stepwell at Abhaneri", description: "If time permits." },
          { title: "Arrive in Jaipur and check in", description: "By private air-conditioned vehicle." },
        ],
      },
      {
        day: 5,
        title: "Exploring Jaipur",
        description: "Overnight in Jaipur.",
        steps: [
          { title: "Amber Fort" },
          { title: "Hawa Mahal, City Palace, Jantar Mantar and Jal Mahal" },
          { title: "Free time", description: "Explore traditional markets and Rajasthan handicrafts." },
        ],
      },
      {
        day: 6,
        title: "Jaipur to Varanasi by Flight",
        description: "Overnight in Varanasi.",
        steps: [
          { title: "Flight to Varanasi", description: "A connecting flight, usually via Delhi, subject to availability." },
          { title: "Hotel transfer and free time" },
        ],
      },
      {
        day: 7,
        title: "Spiritual Experience in Varanasi",
        description: "Overnight in Varanasi.",
        steps: [
          { title: "Early-morning boat ride on the Ganges" },
          { title: "The ghats and Kashi Vishwanath Temple", description: "Temple visits are subject to access regulations." },
          { title: "Walk through the old city" },
          { title: "Evening Ganga Aarti at Dashashwamedh Ghat" },
        ],
      },
      {
        day: 8,
        title: "Varanasi to Lumbini, Nepal, via Gorakhpur",
        description: "Overnight in Lumbini.",
        steps: [
          { title: "Train from Varanasi to Gorakhpur" },
          { title: "Private vehicle to the Sunauli border", description: "With assistance for the immigration formalities." },
          { title: "Drive on to Lumbini and check in" },
        ],
      },
      {
        day: 9,
        title: "Lumbini, the Birthplace of Buddha",
        description: "Overnight in Lumbini.",
        steps: [
          { title: "Maya Devi Temple and the Sacred Garden" },
          { title: "Ashoka Pillar and the international monasteries" },
          { title: "Free time in the peaceful surroundings" },
        ],
      },
      {
        day: 10,
        title: "Lumbini to Chitwan",
        description: "Overnight in Chitwan.",
        steps: [
          { title: "Drive to Chitwan and check in" },
          { title: "Tharu village visit", description: "Discover the local culture and traditions." },
          { title: "Evening cultural programme", description: "When available." },
        ],
      },
      {
        day: 11,
        title: "Chitwan National Park Safari",
        description: "Overnight in Chitwan.",
        steps: [
          { title: "Safari in an authorised area of the park", description: "Wildlife sightings, including the one-horned rhinoceros, cannot be guaranteed." },
          { title: "Birdwatching" },
          { title: "Canoe experience", description: "If available and permitted." },
        ],
      },
      {
        day: 12,
        title: "Chitwan to Kathmandu",
        description: "Overnight in Kathmandu.",
        steps: [
          { title: "Travel to Kathmandu", description: "By private vehicle or tourist bus, according to the confirmed package, with views of mountains, rivers and villages." },
          { title: "Arrive in Kathmandu and check in" },
        ],
      },
      {
        day: 13,
        title: "Kathmandu Cultural City Tour",
        description: "Overnight in Kathmandu.",
        steps: [
          { title: "Pashupatinath Temple" },
          { title: "Boudhanath Stupa" },
          { title: "Swayambhunath (Monkey Temple)" },
          { title: "Kathmandu Durbar Square" },
        ],
      },
      {
        day: 14,
        title: "Kathmandu to Pokhara",
        description: "Overnight in Pokhara.",
        steps: [
          { title: "Travel to Pokhara", description: "By tourist bus or flight, depending on the booked service." },
          { title: "Phewa Lake and Lakeside", description: "Free time to admire the Himalayan views." },
        ],
      },
      {
        day: 15,
        title: "Pokhara and Return to Delhi",
        description: "",
        steps: [
          { title: "Sunrise at Sarangkot", description: "An early excursion for the Himalayan sunrise, weather permitting." },
          { title: "Breakfast, then transfer to Pokhara Airport" },
          { title: "Fly to Delhi via Kathmandu", description: "Subject to availability. The tour ends on arrival in Delhi." },
        ],
      },
    ],
    included: [
      "14 nights in 3-star hotels: Delhi 2, Agra 1, Jaipur 2, Varanasi 2, Lumbini 2, Chitwan 2, Kathmandu 2, Pokhara 1",
      "Daily breakfast at the hotels",
      "Train tickets in India",
      "Jaipur to Varanasi connecting flight",
      "Travel from Varanasi into Nepal as per the itinerary, with assistance at the border",
      "Flights from Pokhara back to Delhi via Kathmandu",
      "Private road transfers in India and local transport in Nepal as per the itinerary",
      "English-speaking local guides for sightseeing",
    ],
    excluded: [
      "International flights",
      "Lunch and dinner",
      "Visa fees and immigration charges, where applicable",
      "Travel insurance",
      "Personal expenses, tips and gratuities",
      "Optional activities and anything not listed as included",
    ],
    importantInfo: [
      "A valid passport is required. Nepal's entry requirements depend on your nationality.",
      "Make sure your Indian visa allows you to re-enter India after visiting Nepal.",
      "Train and flight schedules depend on your travel dates.",
      FRIDAY_NOTE_EN,
      "Sightseeing and activities may change because of weather or local restrictions. Wildlife sightings in Chitwan cannot be guaranteed.",
    ],
    faqs: [
      {
        question: "Do I need a visa for Nepal?",
        answer:
          "Most visitors need a Nepal visa, and the rules depend on your nationality. Please check the current requirements for your passport before you travel. Visa fees are not included in the tour price.",
      },
      {
        question: "Can I re-enter India after Nepal?",
        answer:
          "The tour ends with a flight from Pokhara back to Delhi, so you re-enter India at the end. Make sure your Indian visa allows more than one entry.",
      },
      {
        question: "Which flights are included?",
        answer:
          "The Jaipur to Varanasi flight and the flights from Pokhara back to Delhi via Kathmandu are included, plus the travel from Varanasi into Nepal as per the itinerary. International flights to and from India are not included.",
      },
      {
        question: "Will I see a rhino in Chitwan?",
        answer:
          "Chitwan National Park is one of the best places in Nepal to see the one-horned rhinoceros, but sightings of wild animals can never be guaranteed.",
      },
      {
        question: "Can the itinerary be customised?",
        answer:
          "Yes. We can add nights, change the order or upgrade hotels. Message us on WhatsApp with your dates and we will send you a quotation.",
      },
    ],
  },
]
