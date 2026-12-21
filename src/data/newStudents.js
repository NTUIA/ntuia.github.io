// Content for the 115-2 new-student welcome page (/new-students).
// Edit checklist items and FAQs here; the page renders from these arrays.

export const arcApplyUrl = 'https://coa.immigration.gov.tw/coa-frontend/student/entry'

export const quickCards = [
  {
    icon: 'exchange',
    title: 'Money for week one.',
    text: '(If direct NTD conversion is not available) INR → USD → NT$ — convert your first week’s money in two steps: rupees to dollars in India, dollars to Taiwan dollars on arrival.',
  },
  {
    icon: 'sim',
    title: 'SIM card, sorted.',
    text: 'Carry your passport + admission letter (if you have no resident visa) to buy a SIM. Get a permanent SIM if you are eligible, or start with a temporary SIM and purchase a permanent one after your ARC.',
  },
  {
    icon: 'card',
    title: 'EasyCard = your wallet.',
    text: 'EasyCard is similar to a Paytm wallet, but it functions like a debit card for MRT, buses, YouBike and convenience stores. Your NTU Student ID also works as an EasyCard — just top it up.',
  },
  {
    icon: 'bike',
    title: 'YouBike, first 30 free.',
    text: 'Download the YouBike app, register with your Taiwan number and link your EasyCard or Student ID. Registered members get the first 30 minutes of each standard YouBike 2.0 ride free in Taipei and New Taipei.',
  },
]

export const checklistGroups = [
  {
    id: 'before',
    icon: 'plane',
    title: 'Before you fly',
    items: [
      { icon: 'passport', title: 'Passport', detail: 'Valid for more than six months, with blank pages. Keep a photo and photocopies separate from the original.' },
      { icon: 'stamp', title: 'Resident visa', detail: 'Apply before you travel if you can — your ARC depends on it. If you arrive without one, carry your admission letter for SIM and other first steps.' },
      { icon: 'letter', title: 'Admission letter', detail: 'Original plus copies. You will show it at immigration, for your SIM, dorm check-in and university registration.' },
      { icon: 'diploma', title: 'Authenticated diploma and transcripts', detail: 'Highest diploma and transcripts authenticated by a Taiwan (ROC) mission. Start early — this can take weeks.' },
      { icon: 'health', title: 'Health certificate and insurance', detail: 'Residence health certificate issued within the last three months, plus insurance cover for your first six months before National Health Insurance begins.' },
      { icon: 'camera', title: 'Passport-size photos', detail: 'Carry several recent 2-inch colour photos with a white background for ARC, student ID and other forms.' },
      { icon: 'money', title: 'Money for the first week', detail: '(If direct NTD conversion is not available) INR → USD → NT$: convert rupees to dollars in India, then dollars to Taiwan dollars on arrival. Also carry a card that works at overseas ATMs.' },
      { icon: 'medicine', title: 'Medicines with prescription', detail: 'Bring medicines you need in hand luggage, with a detailed prescription. Check Taiwan customs rules before packing food or medicines.' },
      { icon: 'plug', title: 'Plug adapter', detail: 'Taiwan uses 110V, 60Hz with Type A/B sockets. Pack an adapter for your Indian chargers.' },
    ],
  },
  {
    id: 'first72',
    icon: 'clock',
    title: 'First 72 hours',
    items: [
      { icon: 'sim', title: 'Buy your SIM card', detail: 'Carry passport + admission letter (if no resident visa). Get a permanent SIM if eligible, or a temporary SIM first and purchase a permanent SIM after your ARC.' },
      { icon: 'card', title: 'Get and top up an EasyCard', detail: 'Similar to a Paytm wallet, functions like a debit card. Your NTU Student ID also works as an EasyCard once you receive it.' },
      { icon: 'bike', title: 'Download the YouBike app', detail: 'Register with your Taiwan number, link your EasyCard/Student ID and complete the free injury-insurance registration. First 30 minutes of each ride are free for registered members in Taipei/New Taipei.' },
      { icon: 'home', title: 'Dorm or housing check-in', detail: 'Carry passport, admission letter and payment receipts. Photograph your room condition on day one.' },
      { icon: 'bed', title: 'Bedding and room basics', detail: 'Pillow, blanket, bedsheet, towel, lamp, hangers and laundry bag. Confirm your exact bed size with your dorm before buying bedding.' },
      { icon: 'university', title: 'Report to NTU and your department', detail: 'Complete registration steps, collect your Student ID and note orientation and health-exam dates.' },
      { icon: 'food', title: 'Find food near campus', detail: 'Locate one vegetarian-friendly and one budget option near your dorm for the first busy days.' },
      { icon: 'people', title: 'Say hello to NTUIA', detail: 'Follow @ntu_india_association and introduce yourself — seniors remember exactly how week one feels.' },
    ],
  },
  {
    id: 'first30',
    icon: 'calendar',
    title: 'First 30 days',
    items: [
      { icon: 'idcard', title: 'Apply for your ARC', detail: 'Apply online through the National Immigration Agency student system within 30 days of entering Taiwan on a resident visa. Fee is NT$1,000 per year of validity.' },
      { icon: 'download', title: 'Download your enrolment letter', detail: 'myNTU → Students → NTU ePortfolio → Basic Information → “Print Enrollment Proof”. You need it for ARC and other applications after tuition is paid.' },
      { icon: 'health', title: 'University health examination', detail: 'Attend the NTU health exam for incoming international students on the date given by OIA/your department.' },
      { icon: 'bank', title: 'Open a bank or post-office account', detail: 'Usually passport, ARC (or application receipt), Student ID and Taiwan phone number. Ask NTUIA seniors which branch is student-friendly.' },
      { icon: 'book', title: 'Course registration', detail: 'Confirm your courses, credits and department requirements before add/drop deadlines.' },
      { icon: 'shield', title: 'Insurance and NHI timeline', detail: 'Keep your first-six-months cover active. National Health Insurance generally starts after six months of residence with a valid ARC.' },
      { icon: 'pin', title: 'Update your address everywhere', detail: 'Keep dorm/housing address, Taiwan phone and emergency contact updated in myNTU and with NTUIA.' },
    ],
  },
  {
    id: 'packbuy',
    icon: 'bag',
    title: 'Pack vs buy in Taipei',
    items: [
      { icon: 'jacket', title: 'Pack: light layers and a warm jacket', detail: 'Taipei winters are damp and chilly rather than snowy. One good jacket beats three bulky ones.' },
      { icon: 'spice', title: 'Pack: small taste of home', detail: 'A few sealed spices/snacks you love — check customs rules first. Never bring meat products.' },
      { icon: 'bottle', title: 'Buy here: toiletries and cleaning items', detail: 'Convenience stores and supermarkets near NTU stock everything; save luggage weight.' },
      { icon: 'utensils', title: 'Buy here: basic utensils', detail: 'Plate, bowl, mug, spoon and a small pan if your housing allows cooking. Share bulk buys with flatmates.' },
      { icon: 'umbrella', title: 'Buy here: umbrella and rain gear', detail: 'Taipei rain arrives without asking. A compact umbrella will become your daily companion.' },
    ],
  },
]

export const faqs = [
  {
    icon: 'question',
    q: 'Do I need a resident visa before I fly?',
    a: 'Yes, apply for a resident visa before travelling if you can. Your Alien Resident Certificate (ARC) is issued on the basis of a resident visa, so arriving with one makes your first month much smoother.',
  },
  {
    icon: 'question',
    q: 'When and where do I apply for the ARC?',
    a: 'Apply online through the National Immigration Agency student system within 30 days of entering Taiwan. You will need your passport and resident visa, a recent 2-inch photo, proof of enrolment and proof of residence. The fee is NT$1,000 per year of validity.',
  },
  {
    icon: 'question',
    q: 'Where do I get my enrolment letter?',
    a: 'After paying tuition, log in to myNTU → Students → NTU ePortfolio → Basic Information, then click “Print Enrollment Proof” to download your Certificate of Enrollment. During vacations it may not be downloadable — ask the Office of Academic Affairs.',
  },
  {
    icon: 'question',
    q: 'How should I carry money for the first week?',
    a: '(If direct NTD conversion is not available) INR → USD → NT$ — convert your first week’s money in two steps: rupees to dollars in India, dollars to Taiwan dollars on arrival. Keep some cash for transport, SIM and food, and a card that works at overseas ATMs as backup.',
  },
  {
    icon: 'question',
    q: 'What documents do I need for a SIM card?',
    a: 'Carry your passport + admission letter (especially if you have no resident visa yet). Get a permanent SIM if you are eligible; otherwise take a temporary SIM first, then purchase a permanent SIM after your ARC is issued. Keep the same number for bank, YouBike and university records.',
  },
  {
    icon: 'question',
    q: 'What is an EasyCard?',
    a: 'EasyCard is similar to a Paytm wallet, but it functions like a debit card: top it up with cash and tap to pay for MRT, buses, YouBike and convenience-store purchases. Your NTU Student ID also works as an EasyCard.',
  },
  {
    icon: 'question',
    q: 'How do I get free YouBike rides?',
    a: 'Download the YouBike app, register with your Taiwan mobile number, link your EasyCard or Student ID and complete the free public bicycle injury-insurance registration. Registered members get the first 30 minutes of each standard YouBike 2.0 ride free in Taipei and New Taipei.',
  },
  {
    icon: 'question',
    q: 'When does National Health Insurance start?',
    a: 'Generally after you have lived in Taiwan for six months with a valid ARC. Until then, keep the student/group or private insurance cover arranged for your first six months active.',
  },
  {
    icon: 'question',
    q: 'SIM first or bank account first?',
    a: 'SIM first. Your Taiwan phone number is needed for bank/post-office accounts, YouBike registration, delivery apps and university records — so get connected on day one, then open the account once your ARC process is underway.',
  },
  {
    icon: 'question',
    q: 'Will I find Indian and vegetarian food near NTU?',
    a: 'Yes. Taipei has Indian restaurants and plenty of vegetarian options around Gongguan and the NTU campus, plus supermarkets stocking rice, dal and spices. Ask in the NTUIA community for current favourites — seniors keep the list updated.',
  },
]
