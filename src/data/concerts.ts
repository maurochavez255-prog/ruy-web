// Definimos la "forma" (estructura de tipos en TypeScript) de un concierto individual.
// Esto evita errores si escribimos mal el nombre de una propiedad.
export interface ConcertEvent {
  date: string
  venue: string
  location: string
  withArtist: string
}

// Definimos la "forma" de cada bloque mensual (lo que representa cada pestaña).
export interface MonthGroup {
  month: string
  shortLabel: string
  events: ConcertEvent[]
}

const concertsData: MonthGroup[] = [
  // January 2027
  {
    month: 'January 2027',
    shortLabel: 'JANUARY',
    events: [
      {
        date: 'Fri, Jan 15',
        venue: 'NYC Winter Jazzfest',
        location: 'New York, NY, USA',
        withArtist: 'with Harold López-Nussa',
      },
      {
        date: 'Sat, Jan 16',
        venue: 'De La Luz Soundstage',
        location: 'Holyoke, MA, USA',
        withArtist: 'with Harold López-Nussa',
      },
      {
        date: 'Mon, Jan 18',
        venue: 'Jazzcultural',
        location: 'New York, NY, USA',
        withArtist: 'with Harold López-Nussa',
      },
      {
        date: 'Fri, Jan 22',
        venue: 'Arts Garage',
        location: 'Delray Beach, FL, USA',
        withArtist: 'with Harold López-Nussa',
      },
      {
        date: 'Sat, Jan 23',
        venue: 'Dr. Phillips Center for the Performing Arts',
        location: 'Orlando, FL, USA',
        withArtist: 'with Harold López-Nussa',
      },
      {
        date: 'Sun, Jan 24 - Sat, Jan 30',
        venue: "Journey of Jazz '27 Cruise",
        location: 'From Tampa, FL, USA',
        withArtist: 'with Harold López-Nussa',
      },
    ],
  },
  // February 2027
  {
    month: 'February 2027',
    shortLabel: 'FEBRUARY',
    events: [
      {
        date: 'Thu, Feb 4',
        venue: 'BIX Jazzclub & Lounge',
        location: 'Stuttgart, Germany',
        withArtist: 'with Harold López-Nussa',
      },
      {
        date: 'Sat, Feb 6',
        venue: 'Nikolaisaal Potsdam',
        location: 'Potsdam, Germany',
        withArtist: 'with Harold López-Nussa',
      },
      {
        date: 'Wed, Feb 10',
        venue: '',
        location: 'Copenhagen, Denmark',
        withArtist: 'with Harold López-Nussa',
      },
      {
        date: 'Fri, Feb 19 - Mon, Feb 22',
        venue: 'Half Note Jazz Club',
        location: 'Athens, Greece',
        withArtist: 'with Harold López-Nussa',
      },
      {
        date: 'Thu, Feb 25',
        venue: "Ronnie Scott's",
        location: 'London, United Kingdom',
        withArtist: 'with Adrien Brandeis',
      },
      {
        date: 'Fri, Feb 26',
        venue: '',
        location: 'Montpellier, France',
        withArtist: 'with Matia Levréro',
      },
    ],
  },
  // March 2027
  {
    month: 'March 2027',
    shortLabel: 'MARCH',
    events: [
      {
        date: 'Fri, Mar 5',
        venue: 'Jazz à la Kaz',
        location: 'France',
        withArtist: 'with Traficando',
      },
      {
        date: 'Sat, Mar 6',
        venue: 'La Baie des Singes',
        location: "Cournon-d'Auvergne, France",
        withArtist: 'with Traficando',
      },
      {
        date: 'Tue, Mar 16',
        venue: '',
        location: 'Prague, Czech Republic',
        withArtist: 'with Harold López-Nussa',
      },
      {
        date: 'Sun, Mar 21',
        venue: 'Aucamville Jazz Festival',
        location: 'Aucamville, France',
        withArtist: 'with André Da Silva',
      },
      {
        date: 'Mon, Mar 22',
        venue: 'St Pierre des Cuisines',
        location: 'Toulouse, France',
        withArtist: 'with Traficando',
      },
      {
        date: 'Tue, Mar 23',
        venue: 'St Pierre des Cuisines',
        location: 'Toulouse, France',
        withArtist: 'with Traficando',
      },
      {
        date: 'Sun, Mar 28',
        venue: 'Tastentage Klosters',
        location: 'Klosters, Switzerland',
        withArtist: 'with Harold López-Nussa',
      },
      {
        date: 'Wed, Mar 31',
        venue: 'Le Taquin',
        location: 'Toulouse, France',
        withArtist: 'with André Da Silva',
      },
    ],
  },
  // April 2027
  {
    month: 'April 2027',
    shortLabel: 'APRIL',
    events: [
      {
        date: 'Thu, Apr 1',
        venue: 'Raspail',
        location: 'Paris, France',
        withArtist: 'with Traficando',
      },
      {
        date: 'Thu, Apr 8',
        venue: '',
        location: 'Thorens, France',
        withArtist: 'with Sarah Lancman',
      },
      {
        date: 'Sat, Apr 10',
        venue: 'Jazz Lab',
        location: 'Toulouse, France',
        withArtist: 'with Kacique',
      },
      {
        date: 'Fri, Apr 16',
        venue: '',
        location: 'Champagne, France',
        withArtist: 'with Traficando',
      },
      {
        date: 'Thu, Apr 29',
        venue: 'Nice Club',
        location: 'France',
        withArtist: 'with Traficando',
      },
    ],
  },
  // May 2027
  {
    month: 'May 2027',
    shortLabel: 'MAY',
    events: [
      {
        date: 'Tue, May 4',
        venue: 'Ravenna Jazz',
        location: 'Ravenna, Italy',
        withArtist: 'with Harold López-Nussa',
      },
      {
        date: 'Sat, May 29',
        venue: 'Le Taquin',
        location: 'Toulouse, France',
        withArtist: 'with Traficando',
      },
    ],
  },
]
export default concertsData
