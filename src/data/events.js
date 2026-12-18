import { showDiwali } from './site.js'

// NTUIA events. Dates use ISO format (YYYY-MM-DD).
// Events dated today or later appear under "Upcoming"; earlier ones move to "Past events".
// Optional fields: slug (links to an event page; page: false hides that link), image (poster in public/images/events),
// mapUrl (Google Maps link opened when someone taps the venue), link/linkLabel (external link, e.g. Instagram),
// past: true for a finished event whose exact date is not recorded.
// Leave date as null while the date is not announced; the event then shows
// "Date to be announced" and stays in the upcoming list.
export const events = [
  {
    id: 'same-sound-different-family-2026',
    title: 'Same sound. Different family.',
    date: '2026-12-20',
    time: '10:00 AM',
    location: 'Online on Instagram and Threads',
    description: 'A light-hearted look at words that sound alike across Mandarin and Indian languages, from Didi and Nana to Chechi and Jiejie. Follow along on our social channels.',
    link: 'https://www.instagram.com/ntu_india_association/',
    linkLabel: 'Follow on Instagram',
  },
  {
    id: 'semester-recap-115-1',
    title: '115-1 Semester Recap',
    date: '2026-12-30',
    time: '8:00 PM',
    location: 'Online on Instagram and Threads',
    description: 'A semester of belonging, in seven slides: the Welcome Party, a taste of home, Jashn-e-Diwali 2026 and new friends by the sea. Thank you for this semester.',
    link: 'https://www.instagram.com/ntu_india_association/',
    linkLabel: 'See it on Instagram',
  },
  {
    id: 'buddy-cook-taste-2026',
    title: 'Buddy Program × ESA Cook & Taste',
    date: null,
    past: true,
    location: 'Wanli Beach',
    description: 'BBQ, beach time and good food with NTU ESA: endless conversations, games and new friendships by the sea in December 2026.',
    link: 'https://www.instagram.com/p/DgnFB5qElJD/',
    linkLabel: 'See photos on Instagram',
  },
  {
    id: 'diwali-2026',
    slug: 'jashn-e-diwali-2026',
    page: showDiwali,
    title: 'Jashn-e-Diwali 2026',
    date: '2026-11-15',
    time: '6:00 PM – 9:00 PM',
    location: '103, Boya Building, National Taiwan University, Taipei',
    mapUrl: 'https://maps.app.goo.gl/Q6Mtj1hWCiRwopP56',
    description: 'Our Festival of Lights celebration brought together more than 300 people for diyas, rangoli, cultural performances, mehndi, stalls and Indian food.',
    link: 'https://www.instagram.com/p/DghbpeyEmAE/',
    linkLabel: 'See photos on Instagram',
  },
  {
    id: 'welcome-party-115-1',
    title: 'Welcome Party 115-1',
    date: null,
    past: true,
    location: 'National Taiwan University, Taipei',
    description: 'We kicked off the semester welcoming new students with games, Human Bingo, a Q&A session, throwbacks, laughter and vegetarian and non-vegetarian food.',
    link: 'https://www.instagram.com/p/DhFI_BRk5Uy/',
    linkLabel: 'See photos on Instagram',
  },
  {
    id: 'freshers-2026',
    title: 'Freshers’ Party 2026',
    date: '2026-10-11',
    time: '7:00 PM – 9:00 PM',
    location: 'Room 603, Second Activity Center, NTU',
    description: 'An evening to kick-start the college journey for new students: music, dancing, and the chance to meet a new squad.',
    image: '/images/events/freshers-party-2026.webp',
    imageAlt: 'NTUIA Freshers’ Party poster, 11 October 2026, Room 603, Second Activity Center, 7 to 9 PM',
  },
]
