import { diwaliForms, performersOpen, stallsOpen, volunteersOpen } from './diwaliForms.js'

// NTUIA news posts, newest first.
// Optional: image (+ imageAlt, imageTone 'plum' | 'marigold') and link { href, label }.
export const news = [
  {
    id: 'semester-recap-115-1',
    title: '115-1 Semester Recap: A Semester of Belonging',
    date: '2026-12-18',
    category: 'Community',
    excerpt: 'What a semester it has been. From welcoming new students at our Welcome Party, to making jalebi and finding a little taste of home, to celebrating Jashn-e-Diwali 2026 with more than 300 people, to cooking, laughing and making new friends at our Buddy Program Cook & Taste day with NTU ESA at Wanli Beach, every moment reminded us why this community is so special. Thank you to our performers, volunteers, partners and everyone who joined us, supported us and celebrated with us throughout the semester. Thank you for making NTU feel a little more like home. See you next semester.',
    link: { href: 'https://www.instagram.com/ntu_india_association/', label: 'See the recap on Instagram' },
  },
  {
    id: 'call-for-stalls-2026',
    title: `Call for Stalls: Registration ${stallsOpen ? 'Open' : 'Closed'}`,
    date: '2026-10-27',
    category: 'Stalls',
    excerpt: 'Set up your own stall at Jashn-e-Diwali 2026 on 15 November! NTU students, non-NTU participants and business owners are all welcome, whether it is Indian food, snacks, mehndi, handicrafts, traditional accessories, cultural items or any other creative idea. Stall registration is free for NTU students. ' + (stallsOpen ? 'Slots are first come, first served, and we have room for only 4 to 5 stalls, so register early.' : 'Stall registration is now closed. Thank you to everyone who signed up!'),
    image: '/images/news/call-for-stalls-2026.webp',
    imageAlt: 'NTU India Association, Jashn-e-Diwali 2026: Call for Stalls banner with five students holding food, crafts and gifts',
    imageTone: 'banner',
    link: stallsOpen ? { href: diwaliForms.stalls, label: 'Register a stall' } : undefined,
  },
  {
    id: 'call-for-performers-2026',
    title: `Call for Performers: Registration ${performersOpen ? 'Open' : 'Closed'}`,
    date: '2026-10-24',
    category: 'Performers',
    excerpt: 'Share your talent and be a part of Jashn-e-Diwali 2026! We welcome classical dance, fusion performances, singing, music and open cultural acts. Performances inspired by Indian and/or Taiwanese culture are highly welcome. ' + (performersOpen ? 'Performer registration is now open.' : 'Performer registration is now closed. Thank you to everyone who signed up!'),
    image: '/images/news/call-for-performers-2026.webp',
    imageAlt: 'NTU India Association, Jashn-e-Diwali 2026: Call for Performers banner with dancing and singing students',
    imageTone: 'banner',
    link: performersOpen ? { href: diwaliForms.performers, label: 'Register to perform' } : undefined,
  },
  {
    id: 'volunteers-for-diwali-2026',
    title: `Volunteers for Diwali: Registration ${volunteersOpen ? 'Open' : 'Closed'}`,
    date: '2026-10-22',
    category: 'Volunteers',
    excerpt: 'Be the spark behind NTU’s Diwali celebration. Join the Jashn-e-Diwali 2026 team and bring the energy, colour and joy. ' + (volunteersOpen ? 'Volunteer registration is now open.' : 'Volunteer registration is now closed. Thank you to everyone who signed up!'),
    image: '/images/news/call-for-volunteers-2026.webp',
    imageAlt: 'NTU India Association, Jashn-e-Diwali 2026: Call for Volunteers banner with six cheering students',
    imageTone: 'banner',
    link: volunteersOpen ? { href: diwaliForms.volunteers, label: 'Volunteer sign-up' } : undefined,
  },
  {
    id: 'diwali-2026-is-coming',
    title: 'Jashn-e-Diwali 2026 Is Coming',
    date: '2026-10-11',
    category: 'Festival',
    excerpt: 'Our Festival of Lights returns to NTU with diyas, rangoli, music, dance, and food. Everyone is welcome. Details coming soon.',
  },
  {
    id: 'executive-committee-2026',
    title: 'New Executive Committee Announced',
    date: '2026-09-15',
    category: 'Announcement',
    excerpt: 'We are pleased to introduce the new executive committee who will lead NTUIA for the coming year.',
  },
]
