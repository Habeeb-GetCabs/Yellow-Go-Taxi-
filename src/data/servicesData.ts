import type { TripMode } from '../utils/fareCalculator';

export interface ServicePageData {
  id: string;
  slug: string;
  path: string;
  tripType: TripMode;
  title: string;
  shortDescription: string;
  metaTitle: string;
  metaDescription: string;
  h1: string;
  introParagraph: string;
  imageFilename: string;
  imageAlt: string;
  vehicleModel?: string;
  idealFor: string[];
  howItWorksNotes: string[];
  bookingDefaults: {
    tripType: TripMode;
    pickup?: string;
    drop?: string;
    hours?: number;
    days?: number;
  };
  faqs: Array<{ question: string; answer: string }>;
}

export const TAXI_SERVICES: ServicePageData[] = [
  {
    id: 'local-taxi',
    slug: 'local-taxi',
    path: '/services/local-taxi/',
    tripType: 'local',
    title: 'Local Taxi',
    vehicleModel: '2026 Maruti Suzuki Dzire (Sedan)',
    shortDescription: 'Comfortable city rides and local point-to-point transportation across Coimbatore.',
    metaTitle: 'Coimbatore Local Taxi Service | Point-to-Point City Rides | Yellow Go Taxi',
    metaDescription:
      'Book a Coimbatore local taxi for airport transfers, railway station pickups, hospital visits, and city point-to-point travel with clear upfront fare estimates.',
    h1: 'Coimbatore Local Taxi Service',
    introParagraph:
      'Whether you are travelling between Coimbatore International Airport (CJB), Coimbatore Junction Railway Station, Gandhipuram, R.S. Puram, or Saravanampatti IT Park, our Local Taxi service provides direct point-to-point city transfers with upfront estimated fares.',
    imageFilename: 'service-local.webp',
    imageAlt: 'Brand new 2026 Maruti Suzuki Dzire sedan with Yellow Go Taxi branding on doors for local city rides in Coimbatore',
    idealFor: [
      'Coimbatore International Airport (CJB) pickups and drops',
      'Coimbatore Junction and Podanur Railway Station transfers',
      'Point-to-point commutes between R.S. Puram, Peelamedu, Race Course, and Saravanampatti',
      'Direct rides to hospitals, colleges, and convention venues within city limits',
    ],
    howItWorksNotes: [
      'Select "Local" in the trip estimator and choose your pickup and destination hubs.',
      'Our route estimator calculates the road distance along Coimbatore city corridors and displays a single estimated trip fare.',
      'Send your trip details directly via WhatsApp or the enquiry form to confirm vehicle availability.',
    ],
    bookingDefaults: {
      tripType: 'local',
      pickup: 'Coimbatore International Airport (CJB)',
      drop: 'R.S. Puram (D.B. Road)',
    },
    faqs: [
      {
        question: 'How is the Local Taxi fare estimated?',
        answer:
          'Local taxi estimates are calculated from the verified road distance between your pickup and drop point using our configured city tariff. You see the total estimated trip fare upfront before submitting your booking request.',
      },
      {
        question: 'Should I choose Local Taxi or Hourly Rental for multiple stops?',
        answer:
          'Choose Local Taxi for a direct point-to-point transfer. If you plan to visit multiple locations and need the cab to wait with you across several hours, our Hourly Rental option is more suitable.',
      },
    ],
  },
  {
    id: 'airport-taxi',
    slug: 'airport-taxi',
    path: '/services/airport-taxi/',
    tripType: 'local',
    title: 'Airport Taxi',
    shortDescription: 'Pre-booked airport pickups and drop-offs between Coimbatore International Airport and destinations across the city.',
    metaTitle: 'Coimbatore Airport Taxi | Airport Pickup & Drop | Yellow Go Taxi',
    metaDescription:
      'Arrange a Coimbatore airport taxi for arrivals and departures, with direct pickup and drop-off enquiries, route-based fare estimates, and WhatsApp booking.',
    h1: 'Coimbatore Airport Taxi Service',
    introParagraph:
      'Plan your airport transfer between Coimbatore International Airport and your home, hotel, office, railway station, or another city destination. Share your flight-related pickup plan, passenger count, and luggage requirements when you enquire so dispatch can confirm vehicle availability and the suitable pickup arrangement.',
    imageFilename: 'service-local.webp',
    imageAlt: 'Comfortable sedan prepared for a Coimbatore airport taxi pickup or drop-off',
    idealFor: [
      'Airport arrivals travelling to Gandhipuram, Peelamedu, R.S. Puram, and other Coimbatore areas',
      'Departures from homes, hotels, offices, and railway station connections',
      'Families and business travellers who prefer to arrange a cab before travel',
      'Visitors needing a direct transfer from the airport to an outstation destination',
    ],
    howItWorksNotes: [
      'Choose Airport Taxi and enter your pickup and destination details in the trip estimator.',
      'For an arrival pickup, include your flight arrival details and a reachable contact number in your enquiry.',
      'Send the estimate by WhatsApp or call the dispatch team to confirm vehicle availability and the final pickup arrangement.',
    ],
    bookingDefaults: {
      tripType: 'local',
      pickup: 'Coimbatore International Airport (CJB)',
      drop: 'Gandhipuram, Coimbatore',
    },
    faqs: [
      {
        question: 'Can I pre-book an airport pickup?',
        answer:
          'Yes. Send your expected arrival date, flight details, passenger count, luggage requirements, and destination so the dispatch team can check availability and confirm the pickup.',
      },
      {
        question: 'Can I book a taxi to Coimbatore Airport?',
        answer:
          'Yes. Enter your pickup address and Coimbatore International Airport as the destination, then contact dispatch to confirm the booking and pickup time.',
      },
      {
        question: 'Is the online fare estimate a confirmed booking?',
        answer:
          'No. The calculator provides an estimate only. Your trip is confirmed after the dispatch team checks availability and agrees the final fare and pickup details.',
      },
    ],
  },
  {
    id: 'hourly-rental',
    slug: 'hourly-rental',
    path: '/services/hourly-rental/',
    tripType: 'hourly',
    title: 'Hourly Rental',
    vehicleModel: '2026 Hyundai Aura (Sedan)',
    shortDescription: 'Flexible hourly rental packages for business meetings, shopping, and city sightseeing.',
    metaTitle: 'Hourly Taxi Rental in Coimbatore | Flexible City Packages | Yellow Go Taxi',
    metaDescription:
      'Hire a taxi by the hour in Coimbatore for business meetings, wedding shopping, temple visits, or local sightseeing. Clear hourly package fare estimates.',
    h1: 'Hourly Taxi Rental in Coimbatore',
    introParagraph:
      'When your schedule involves multiple stops across Coimbatore—such as corporate visits along Avinashi Road, shopping in Cross Cut Road and R.S. Puram, or half-day local temple visits—our Hourly Rental service keeps a dedicated vehicle and driver at your disposal for your chosen duration.',
    imageFilename: 'service-hourly.webp',
    imageAlt: '2026 Hyundai Aura sedan with Yellow Go Taxi branding on doors for flexible hourly taxi rental in Coimbatore',
    idealFor: [
      'Corporate executives attending back-to-back meetings across Peelamedu, Saravanampatti, and Race Course',
      'Family shopping trips across Cross Cut Road, Town Hall, and R.S. Puram',
      'Half-day or full-day local sightseeing (Marudhamalai Temple, Perur Pateeswarar Temple, GD Naidu Museum)',
      'Guest transportation for weddings, conferences, and family events',
    ],
    howItWorksNotes: [
      'Select "Hourly Rental" in the booking calculator and enter your primary pickup hub, final drop point, and required hours.',
      'Each booked hour includes a set distance allowance, with any extra kilometres factored transparently into the single estimated total.',
      'Partial hours are rounded according to our configured hourly rule (subject to final booking confirmation).',
    ],
    bookingDefaults: {
      tripType: 'hourly',
      pickup: 'Gandhipuram Central Bus Stand',
      drop: 'Marudhamalai Murugan Temple Foothills',
      hours: 4,
    },
    faqs: [
      {
        question: 'What happens if my trip exceeds the initially booked hours?',
        answer:
          'If your schedule extends on the day of travel, additional hours and kilometres are calculated according to the configured hourly tariff. Please inform dispatch if you need to extend your booking.',
      },
      {
        question: 'Can I use Hourly Rental for hill station trips like Ooty?',
        answer:
          'Hourly Rental is designed for local Coimbatore and suburban usage. For hill stations and inter-district travel, please select Outstation Drop or Round Trip.',
      },
    ],
  },
  {
    id: 'outstation-drop',
    slug: 'outstation-drop',
    path: '/services/outstation-drop/',
    tripType: 'outstation_drop',
    title: 'Outstation Drop',
    vehicleModel: '2026 Maruti Suzuki Ertiga (MPV)',
    shortDescription: 'Point-to-point outstation drop bookings to hill stations, temples, and cities across South India.',
    metaTitle: 'Coimbatore Outstation Drop Taxi | Point-to-Point Intercity Cabs | Yellow Go Taxi',
    metaDescription:
      'Book an Outstation Drop taxi from Coimbatore to Ooty, Kodaikanal, Munnar, Palani, Valparai, Salem, or Bengaluru. Transparent point-to-point fare estimates.',
    h1: 'Outstation Drop Taxi Service from Coimbatore',
    introParagraph:
      'Travelling from Coimbatore to another city, hill station, or pilgrimage town without requiring a return journey on the same booking? Our Outstation Drop service offers direct door-to-door transfers from Coimbatore to destinations across Tamil Nadu, Kerala, and Karnataka.',
    imageFilename: 'service-outstation.webp',
    imageAlt: '2026 Maruti Suzuki Ertiga with Yellow Go Taxi branding on doors for outstation drop journeys from Coimbatore',
    idealFor: [
      'Direct point-to-point transfers from Coimbatore Airport or Junction to Ooty, Coonoor, or Kotagiri',
      'Intercity drops to Kodaikanal, Munnar, Valparai, Palani, Yercaud, or Madurai',
      'Relocation, college reporting, or resort check-in drops where return dates are open-ended',
      'Pilgrimage drops to Palani Dhandayuthapani Temple or Isha Yoga Center',
    ],
    howItWorksNotes: [
      'Select "Outstation Drop" in the booking form and choose your Coimbatore pickup point and outstation destination.',
      'The calculator determines the highway road distance and computes a single estimated trip fare.',
      'Toll, forest checkpost, and parking charges (where applicable on the route) are confirmed clearly before dispatch.',
    ],
    bookingDefaults: {
      tripType: 'outstation_drop',
      pickup: 'Coimbatore International Airport (CJB)',
      drop: 'Ooty (Udhagamandalam)',
    },
    faqs: [
      {
        question: 'Is Outstation Drop different from Round Trip?',
        answer:
          'Yes. Outstation Drop is for a single point-to-point transfer to your destination without keeping the vehicle for return travel or multi-day sightseeing.',
      },
      {
        question: 'Are interstate permits or forest checkpost fees included in the online estimate?',
        answer:
          'The online calculator provides the estimated trip fare based on route distance. Statutory toll charges, interstate permits (for Kerala or Karnataka routes), and forest checkpost fees are confirmed based on your exact route prior to booking confirmation.',
      },
    ],
  },
  {
    id: 'round-trip',
    slug: 'round-trip',
    path: '/services/round-trip/',
    tripType: 'round_trip',
    title: 'Round Trip',
    vehicleModel: 'Toyota Innova Hycross (SUV/MPV)',
    shortDescription: 'Return journeys with configurable multi-day duration for hill station holidays and tours.',
    metaTitle: 'Coimbatore Round Trip Taxi Service | Multi-Day Outstation Tours | Yellow Go Taxi',
    metaDescription:
      'Plan a multi-day round-trip taxi journey from Coimbatore to Ooty, Kodaikanal, Valparai, Munnar, or Chikmagalur with clear return-distance fare estimates.',
    h1: 'Round Trip Outstation Taxi Service from Coimbatore',
    introParagraph:
      'For weekend getaways, family hill-station vacations, and multi-temple circuits starting and ending in Coimbatore, our Round Trip service keeps the same vehicle and driver with you throughout your itinerary.',
    imageFilename: 'service-round-trip.webp',
    imageAlt: 'Toyota Innova Hycross with Yellow Go Taxi branding on doors for multi-day round trips from Coimbatore',
    idealFor: [
      '2-to-5 day hill station holidays to Ooty, Kodaikanal, Valparai, Munnar, Yercaud, or Chikmagalur',
      'Same-day return excursions to Isha Yoga Center, Topslip, or Palani Temple',
      'Wildlife safari road trips to Masinagudi and Mudumalai Tiger Reserve',
      'Custom multi-city South India family itineraries starting and returning to Coimbatore',
    ],
    howItWorksNotes: [
      'Select "Round Trip" in the booking calculator, choose your pickup and destination, and specify the number of chargeable days.',
      'The calculator uses the actual return-journey road distance (without double-counting) and the number of trip days to display your estimated total fare.',
      'If your itinerary includes local sightseeing loops at the destination, share your stops on WhatsApp so we can provide an updated total distance estimate.',
    ],
    bookingDefaults: {
      tripType: 'round_trip',
      pickup: 'Coimbatore Junction Railway Station',
      drop: 'Kodaikanal Lake & Town Center',
      days: 3,
    },
    faqs: [
      {
        question: 'How are chargeable days counted on a Round Trip?',
        answer:
          'Chargeable days are based on calendar days from pickup to return in Coimbatore (subject to owner tariff approval). You can select the exact number of days or enter your pickup and return dates in the calculator.',
      },
      {
        question: 'Does the Round Trip estimate include local sightseeing kilometres at the destination?',
        answer:
          'The instant calculator estimates the highway return distance between your pickup and primary destination. If you wish to include local sightseeing points, mention them in your WhatsApp enquiry so the expected sightseeing kilometres can be included in your final quote.',
      },
    ],
  },
];

export function getServiceBySlug(slug: string): ServicePageData | undefined {
  const direct = TAXI_SERVICES.find((s) => s.slug === slug);
  if (direct) return direct;

  const aliases: Record<string, string> = {
    'coimbatore-local-taxi': 'local-taxi',
    'outstation-taxi-coimbatore': 'outstation-drop',
    'outstation-cabs': 'outstation-drop',
    'outstation-taxi': 'outstation-drop',
    'hourly-car-rental-coimbatore': 'hourly-rental',
    'hourly-rental-coimbatore': 'hourly-rental',
    'round-trip-taxi': 'round-trip',
  };
  const target = aliases[slug];
  if (target) {
    return TAXI_SERVICES.find((s) => s.slug === target);
  }
  return undefined;
}
