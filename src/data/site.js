// Central site content. Replace placeholder values with real NTUIA details.
export const site = {
  name: 'NTUIA',
  fullName: 'NTU India Association',
  tagline: 'The student association for Indian students, researchers and friends at National Taiwan University.',
  mission: 'We help Indian students settle into life in Taipei, share India’s culture with the NTU community, and build a network that lasts beyond graduation.',
  // FormSubmit form ID (the random string FormSubmit gives after activation).
  // Messages are delivered to the inbox linked to this ID; the address itself
  // never appears on the site.
  contactFormId: '62808c7c31fd21316ee851d571da716b',
  phone: '+886 (placeholder)',
  address: 'National Taiwan University, No. 1, Sec. 4, Roosevelt Rd., Taipei, Taiwan',
  social: [
    { label: 'Instagram', url: 'https://www.instagram.com/ntu_india_association/' },
    { label: 'Facebook', url: 'https://www.facebook.com/groups/564748801460198' },
    { label: 'LinkedIn', url: 'https://www.linkedin.com/groups/16572022/' },
  ],
}

// Diwali pages switch. false hides the home page Diwali banner, the event page,
// the rundown, the registration page and the "Event page" link on the Diwali
// event card; their addresses go to the home page. Set to true to bring it all back.
export const showDiwali = false

export const navLinks = [
  { to: '/', label: 'Home' },
  { to: '/new-students', label: 'New Students' },
  { to: '/about', label: 'About' },
  { to: '/events', label: 'Events' },
  { to: '/news', label: 'News' },
  { to: '/gallery', label: 'Gallery' },
  { to: '/contact', label: 'Contact' },
]
