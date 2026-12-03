// ─────────────────────────────────────────────────────────────
// EVIBE website copy. Every word on the site lives in this file,
// so text can be changed without touching the design.
// Source: content/EVIBE_Website_content.html (approved client copy).
// ─────────────────────────────────────────────────────────────

export const company = {
  name: 'EVIBE',
  legal: 'EVIBE Mobility Solutions Private Limited',
  tagline: 'Elevating the Electric Experience.',
  phone: '+91 99850 98373',
  phoneHref: 'tel:+919985098373',
  whatsapp: '919985098373',
  email: 'info@evibemobility.com',
  domain: 'evibemobility.com',
  blurb: 'Integrated EV charging solutions, digital management, deployment coordination and support.',
};

export const waLink = (text = 'Hi EVIBE, I would like to know more about your EV charging ecosystem.') =>
  `https://wa.me/${company.whatsapp}?text=${encodeURIComponent(text)}`;

// Pages: path, menu label, browser title and search description.
export const pages = [
  { path: '/', label: 'Home', title: 'EVIBE | Elevating the Electric Experience · EV Charging Ecosystem', desc: 'Not just chargers. An entire EV charging ecosystem: EVIBE charging solutions, digital charging management, deployment coordination and ongoing support under one brand.' },
  { path: '/about', label: 'About', title: 'About EVIBE | Building a Connected Electric Mobility Experience', desc: 'EVIBE is an electric mobility solutions company building an integrated ecosystem for EV charging and customer experiences.' },
  { path: '/services', label: 'Solutions', title: 'EV Charging Solutions | Communities, Hotels, Commercial, Highway, Fleet | EVIBE', desc: 'Charging solutions designed around your location: gated communities, hotels, commercial premises, highway hubs, fleet & logistics and EVIBE experience destinations.' },
  { path: '/franchise', label: 'Franchise', title: 'EVIBE Franchise Opportunities | Starter, Signature, Flagship', desc: 'Choose your EVIBE. Three franchise formats configured around investment capacity, land availability and local market requirements.' },
  { path: '/iq', label: 'EVIBE IQ', title: 'EVIBE IQ | Find the Right Location for EV Charging', desc: 'EVIBE IQ helps identify and assess promising locations for EV charging infrastructure, so better site decisions start with better location insights.' },
  { path: '/pay-and-charge', label: 'Digital CMS', title: 'Digital CMS · EVIBE Digital Charging & CSMS', desc: 'No app. No hassle. Just charge. Scan, pay and charge through WhatsApp and EVIBE CSMS in seven simple steps, with any unused balance refunded to your original payment account.' },
  { path: '/partner', label: 'Partner With Us', title: 'Partner With EVIBE | Landowners & Business Partnerships', desc: 'Have a location with potential? Partner with EVIBE to explore EV charging solutions and EVIBE experience destinations on your property.' },
  { path: '/gallery', label: 'Gallery', title: 'Gallery | EVIBE EV Charging', desc: 'Charging solutions, hubs and electric experiences by EVIBE.' },
  { path: '/faq', label: 'FAQ', title: 'FAQ | EVIBE EV Charging Ecosystem', desc: 'Answers about EVIBE charging solutions, deployment, technology, franchise formats and landowner partnerships.' },
  { path: '/contact', label: 'Contact', title: 'Enquire | Connect with EVIBE', desc: 'For charging solutions, franchise opportunities, landowner partnerships or business collaborations, share a few details and our team will take the discussion forward.' },
];
export const nav = pages;

// ── Home ──────────────────────────────────────────────────────
export const intro = {
  kicker: 'The electric experience destination',
  title: ['Not Just Chargers.', 'An Entire EV Charging Ecosystem.'],
  body: 'EVIBE brings together EV charging solutions, digital charging management, infrastructure deployment coordination and ongoing operational support, under one integrated brand.',
  tagline: 'Charge. Dine. Discover. Experience.',
};

// The circular ecosystem (rotating rings on Home / About)
export const ecosystem = {
  kicker: 'One connected lifecycle',
  title: 'One Ecosystem. Every Step of the EV Journey.',
  body: 'From discovering the right location to charging, customer engagement and ongoing support, each stage connects to the next.',
  centre: { title: ['EV Charging', 'Ecosystem'], body: 'A complete, end-to-end ecosystem from location to charging and ongoing support.' },
  steps: [
    { no: '01', icon: 'pin', title: 'Discover', brand: 'EVIBE IQ', body: 'Property & location identification' },
    { no: '02', icon: 'plan', title: 'Plan', brand: 'EVIBE DEPLOY', body: 'Site planning & design' },
    { no: '03', icon: 'helmet', title: 'Implement', brand: 'EVIBE DEPLOY', body: 'Infrastructure deployment coordination' },
    { no: '04', icon: 'charger', title: 'Charge', brand: 'EVIBE CHARGE', body: 'DC charging solutions' },
    { no: '05', icon: 'chart', title: 'Manage', brand: 'EVIBE DIGITAL', body: 'CSMS & charger monitoring' },
    { no: '06', icon: 'gift', title: 'Engage', brand: 'EVIBE MILES', body: 'Payments, membership & rewards' },
    { no: '07', icon: 'headset', title: 'Support', brand: 'EVIBE CARE', body: 'Operations & customer support' },
  ],
};

// Four pillars of the ecosystem
export const pillars = [
  { no: '01', tag: 'Hardware', name: 'EVIBE CHARGE', body: 'EVIBE-branded DC fast-charging solutions, from 60 to 240 kW, right-sized for each location through a demand-led site study.' },
  { no: '02', tag: 'Software', name: 'EVIBE DIGITAL', body: 'EVIBE-powered charging management, charger monitoring and customer-facing digital experiences, subject to verified platform capabilities.' },
  { no: '03', tag: 'Deployment', name: 'EVIBE DEPLOY', body: 'Site assessment, feasibility, planning, vendor coordination, deployment oversight and commissioning support.' },
  { no: '04', tag: 'Operations', name: 'EVIBE CARE', body: 'Remote monitoring, technical assistance, maintenance coordination, troubleshooting and customer support.' },
];

// Values strip (replaces the old numbers block)
export const values = {
  kicker: 'Why EVIBE',
  title: 'Integrated EV Charging Ecosystem.',
  items: [
    { k: 'Technology-flexible', v: 'Selected charging partners' },
    { k: 'Integrated approach', v: 'Hardware to operations' },
    { k: 'Customer-focused', v: 'Solutions by site and use case' },
    { k: 'Scalable vision', v: 'Multiple business segments' },
  ],
};

// ── About ─────────────────────────────────────────────────────
export const aboutPage = {
  hero: {
    kicker: 'About EVIBE',
    title: ['Building a connected', 'electric mobility', 'experience.'],
    sub: 'EVIBE is an electric mobility solutions company building an integrated ecosystem for EV charging and customer experiences.',
  },
  story: [
    {
      title: 'Who we are',
      body: 'Through EVIBE-branded charging solutions, digital charging management, infrastructure deployment coordination and ongoing operational support, we bring the key elements of an EV charging project together under one brand.',
    },
    {
      title: 'One integrated approach',
      body: 'EVIBE coordinates the project journey and works with specialist partners for the relevant equipment, infrastructure and execution packages. Multiple technology partners, one point of coordination.',
    },
  ],
  checks: ['Selected manufacturing and technology partners', 'Solutions matched to project requirements', 'Coordinated deployment approach', 'Ongoing operational support model'],
};

// Technology & digital experience
export const technology = {
  kicker: 'Technology & digital experience',
  title: 'Smarter charging. Seamless experiences.',
  body: 'Digital capabilities that support charger operations and customer journeys. Availability depends on platform configuration and rollout.',
  items: [
    { name: 'EVIBE CSMS', body: 'Charging Station Management System for charger operations, sessions, status, monitoring and reporting.', status: 'Platform configuration dependent' },
    { name: 'QR / WhatsApp-enabled charging', body: 'A proposed customer journey to scan a charger QR code, access a supported digital experience, make payment and authorise a charging session.', status: 'Subject to validation' },
    { name: 'EVIBE IQ', body: 'Intelligent property and location insights to help identify and evaluate promising locations for EV charging infrastructure.', status: 'Admin-managed capability' },
    { name: 'EVIBE Miles', body: 'Planned membership and loyalty ecosystem for charging rewards, customer engagement and benefits across EVIBE destinations.', status: 'Planned' },
  ],
};

export const evibeIQ = {
  kicker: 'EVIBE IQ · Location intelligence',
  sub: 'Discover · Evaluate · Expand',
  title: 'Find the right location for the right opportunity.',
  body: 'EVIBE IQ supports property and location discovery, location suitability insights, charging ecosystem assessment, infrastructure readiness considerations and preliminary commercial feasibility discussions.',
  points: [
    'Property discovery across selected locations and corridors',
    'Location assessment covering access, connectivity and surrounding activity',
    'Infrastructure considerations including space and power requirements',
    'Expansion planning for charging hubs and destination formats',
  ],
  note: 'Detailed property records, data sources, evaluation methodology, scoring, financial models and operational tools are managed internally by authorised EVIBE administrators.',
};

// ── EVIBE IQ page ────────────────────────────────────────────
export const iq = {
  hero: {
    kicker: 'Introducing EVIBE IQ',
    title: ['Find the Right Location.', 'Power the Right Opportunity.'],
    body: 'EVIBE IQ helps identify and assess promising locations for EV charging infrastructure, so better site decisions can start with better location insights.',
    cta: 'Explore a Location with EVIBE',
    tagline: 'Discover. Evaluate. Expand.',
  },
  does: {
    kicker: 'What EVIBE IQ does',
    title: ['Three simple steps.', 'Smarter site decisions.'],
    body: 'We bring important location and property considerations together to help evaluate potential EV charging opportunities.',
    steps: [
      { id: 'discover', title: 'Discover', body: 'Find and shortlist potential properties in selected cities, business areas and highway corridors.' },
      { id: 'evaluate', title: 'Evaluate', body: 'Review access, road connectivity, land suitability, nearby activity and charging infrastructure context.' },
      { id: 'expand', title: 'Expand', body: 'Identify promising opportunities for charging hubs, business locations and EVIBE destinations.' },
    ],
  },
  factors: {
    kicker: 'What we look at',
    title: 'A clearer picture of every location.',
    body: 'EVIBE IQ helps bring these key factors into one structured review.',
    items: [
      { id: 'property', title: 'Property details', body: 'Land area, frontage, dimensions and ownership or lease information.' },
      { id: 'road', title: 'Road access', body: 'Road width, visibility, entry and exit, and vehicle movement.' },
      { id: 'activity', title: 'Surrounding activity', body: 'Nearby homes, offices, hotels, commercial destinations and services.' },
      { id: 'charging', title: 'Charging landscape', body: 'Nearby charging options and the local mobility environment, where information is available.' },
      { id: 'infra', title: 'Infrastructure readiness', body: 'Available space, power-related information and technical checks to be completed.' },
      { id: 'commercial', title: 'Commercial considerations', body: 'Land cost and project assumptions for an initial business discussion.' },
    ],
  },
  how: {
    kicker: 'How it works',
    title: 'From your requirement to a site discussion.',
    body: 'Our team uses EVIBE IQ internally and works with you through the following steps.',
    steps: [
      { tag: 'Tell us', title: 'Share your requirement', body: 'Tell us your preferred location, project type and land requirements.' },
      { tag: 'We review', title: 'Assess potential locations', body: 'Our team reviews available property and location information.' },
      { tag: 'Next steps', title: 'Discuss suitable opportunities', body: 'We share relevant findings and plan further checks or a site visit.' },
    ],
  },
  uses: {
    kicker: 'Where it can help',
    title: 'Location insights for different EV charging needs.',
    body: 'EVIBE IQ can support location discussions across a range of use cases.',
    items: [
      { title: 'Highway charging hubs', body: 'Explore suitable sites along travel corridors and major routes.', to: '/services#svc-highway' },
      { title: 'Gated communities', body: 'Review parking, resident needs, access and available space.', to: '/services#svc-communities' },
      { title: 'Hotels & hospitality', body: 'Consider guest access and charging as an added amenity.', to: '/services#svc-hotels' },
      { title: 'Commercial properties', body: 'Assess offices, retail destinations and business premises.', to: '/services#svc-commercial' },
      { title: 'Fleet & logistics', body: 'Consider routes, depot access, vehicle use and power needs.', to: '/services#svc-fleet' },
      { title: 'EVIBE franchise sites', body: 'Explore land for charging, café, seating and customer facilities.', to: '/franchise' },
    ],
  },
  outputs: {
    kicker: 'Designed for better decisions',
    title: 'Useful insights. Clear next steps.',
    body: 'Depending on the information available, EVIBE may prepare:',
    items: [
      { title: 'Property shortlist', body: 'Potential sites and their key details.' },
      { title: 'Location review', body: 'A simple summary of access, land and surrounding factors.' },
      { title: 'Feasibility discussion', body: 'Initial opportunities, constraints and questions to verify.' },
      { title: 'Next-step plan', body: 'Site visit, technical checks and project discussion.' },
    ],
  },
  private: {
    title: 'How EVIBE IQ works behind the scenes',
    body: 'The detailed property database, maps, analysis, evaluation methods and commercial tools are managed privately by authorised EVIBE administrators. Customers can request an assessment through the EVIBE team; there is no public login or property database access.',
  },
  cta: { title: 'Have a location in mind?', body: 'Tell us where you want to establish EV charging. We’ll discuss the next steps.', button: 'Talk to EVIBE' },
  form: {
    kicker: 'Get in touch',
    title: 'Start with your location.',
    body: 'Share a few details and the EVIBE team can take the conversation forward.',
    roles: ['Landowner', 'Franchise investor', 'Business owner', 'Fleet operator', 'Other'],
    status: ['Owned', 'Available for lease', 'Looking for property', 'Not yet identified'],
  },
};

// ── EVIBE CHARGE · DC design (Solutions page) ────────────────
export const dc = {
  kicker: 'EVIBE CHARGE · DC fast charging solutions',
  title: 'The right charging capacity for the right location.',
  body: 'Every location has a different customer profile, traffic pattern, energy requirement and grid constraint. EVIBE follows a demand-led approach to determine the appropriate DC charger configuration, rather than defaulting to the highest available capacity.',
  options: {
    kicker: 'DC capacity options',
    title: 'Four capacity options. One evidence-led decision.',
    body: 'EVIBE considers DC charger configurations across these capacity classes. The final recommendation depends on the site study, equipment specifications and available electrical supply.',
    items: [
      { kw: 60, title: 'Moderate-demand locations', body: 'Considered where the expected charging load, vehicle mix and site economics support this capacity.' },
      { kw: 120, title: 'Medium-to-higher demand', body: 'Considered where stronger throughput is justified by expected sessions, energy delivery and grid readiness.' },
      { kw: 180, title: 'High-demand locations', body: 'Considered where forecast demand and electrical infrastructure can make the additional capacity viable.' },
      { kw: 240, title: 'High-throughput locations', body: 'Considered selectively for sites with evidence of sustained demand and adequate power infrastructure.' },
    ],
  },
  assess: {
    kicker: 'Scientific site assessment',
    title: 'We study demand before recommending capacity.',
    body: 'Charger selection is based on multiple measurable inputs. No single factor, including road traffic or charger nameplate rating, is enough on its own.',
    items: [
      { title: 'Traffic and accessibility', body: 'Vehicle movement, road access, entry and exit convenience, visibility and likely stop behaviour.' },
      { title: 'Local EV demand', body: 'EV population, vehicle categories, fleet activity, nearby destinations and expected charging use.' },
      { title: 'Charging behaviour', body: 'Expected sessions, energy per session, arrival patterns, dwell time, peak periods and simultaneous demand.' },
      { title: 'Competitive landscape', body: 'Nearby charging points, their capacity, availability, pricing and the service gap the proposed site may address.' },
      { title: 'Power infrastructure', body: 'Sanctioned load, supply reliability, transformer and HT/LT requirements, electrical losses and utility feasibility.' },
      { title: 'Commercial viability', body: 'Equipment and infrastructure cost, electricity tariff, demand charges, operating costs, expected utilization and sensitivity scenarios.' },
    ],
  },
  process: {
    kicker: 'EVIBE evaluation process',
    title: 'A structured process from site data to charger recommendation.',
    body: 'The study should produce a documented recommendation with assumptions, constraints and alternatives.',
    steps: [
      { title: 'Collect data', body: 'Site details, traffic observations, local EV indicators, competitor mapping and utility information.' },
      { title: 'Forecast demand', body: 'Estimate sessions, kWh demand, arrival peaks, dwell time and concurrent charging needs.' },
      { title: 'Model configurations', body: 'Compare 60, 120, 180 and 240 kW options, charger count and power-sharing behaviour.' },
      { title: 'Test feasibility', body: 'Check grid capacity, electrical scope, site layout, capital cost and operating economics.' },
      { title: 'Recommend & phase', body: 'Recommend a suitable initial configuration and identify evidence-based expansion triggers.' },
    ],
  },
  principle: {
    kicker: 'EVIBE principle',
    title: 'Right-sized today. Ready to scale tomorrow.',
    body: 'We aim to avoid unnecessary upfront capacity while preserving a practical path to expansion as local demand grows.',
  },
  note: 'These are capacity categories, not a recommendation for any particular site. Actual charger output may be limited by vehicle acceptance, connector ratings, battery state, temperature, charger design and dynamic power sharing. A 240 kW unit does not guarantee every connected vehicle receives 240 kW simultaneously. Final configuration requires site-specific demand analysis, charger technical review, utility confirmation and electrical engineering approval. Forecasts are estimates, not guarantees of utilization or returns.',
};

// ── Payment process · EVIBE Digital CMS (WhatsApp & CSMS) ──────
export const payment = {
  kicker: 'Digital CMS · EVIBE Digital',
  eyebrow: 'Connected charging management & customer journey',
  title: ['No app. No hassle.', 'Just charge.'],
  body: 'Scan. Pay. Charge. All through WhatsApp and EVIBE Digital CMS. A simple, guided charging journey with real-time CSMS monitoring and unused balance refunded to your original payment account.',
  perks: ['Quick & Easy', 'Secure Payments', 'Real-Time Updates', 'Unused Balance Refund'],
  flow: {
    title: 'Your charging journey, step by step.',
    body: 'Seven connected steps, shown as a visual workflow: from scanning the charger QR code to completing your session and receiving any unused balance back.',
    note: 'Illustrative workflow visual. Payment options, live controls and charger details depend on the services enabled at each EVIBE location.',
  },
  steps: [
    { id: 'scan', title: 'Scan the QR code', body: 'Scan the QR displayed on the EVIBE charger to begin.' },
    { id: 'details', title: 'Get charger details', body: 'View the station, charger, connector and available charging information in WhatsApp.' },
    { id: 'amount', title: 'Choose your amount', body: 'Select a preset amount or enter your preferred amount or energy, where enabled.' },
    { id: 'pay', title: 'Make secure payment', body: 'Complete payment using the digital payment options available at checkout.' },
    { id: 'start', title: 'Start charging', body: 'Receive confirmation when the charging session starts.' },
    { id: 'track', title: 'Track and control', body: 'Follow live charging progress and use top-up or stop controls where supported.' },
    { id: 'done', title: 'Complete and get refunded', body: 'Receive your session summary and digital receipt. Any unused balance is refunded to the original payment account.' },
  ],
  explain: { title: 'Every step, clearly explained.', body: 'A simple experience for first-time and returning EV drivers.' },
  refund: {
    title: 'Pay for what you use. Get the unused amount back.',
    body: 'Any unused balance from the charging session is refunded to the customer’s original payment account after session completion, rather than being left as a balance for the next visit.',
  },
  difference: ['No separate app download required', 'Pay only for what you use', 'Unused balance automatically refunded to your account'],
  tagline: 'Charge · Relax · Connect',
};

// ── Solutions (services) ──────────────────────────────────────
export const solutionsIntro = {
  kicker: 'Solutions for every setting',
  title: 'Charging solutions designed around your location.',
  body: 'Different locations have different charging needs. EVIBE works with selected technology and execution partners to coordinate solutions around each site’s requirements.',
};

export const services = [
  {
    id: 'communities',
    no: '01',
    title: 'Gated Communities & Apartments',
    lead: 'Charging residents can count on.',
    body: 'Charging infrastructure planned around resident demand, parking layouts, available electrical capacity and future growth.',
    tags: ['Resident demand', 'Parking layouts', 'Capacity & growth'],
    cta: 'Request a Site Assessment',
    img: 'charge-03',
  },
  {
    id: 'hotels',
    no: '02',
    title: 'Hotels & Hospitality',
    lead: 'A reason for guests to stay.',
    body: 'EV charging as a guest amenity for hotels, resorts, business hotels and serviced apartments.',
    tags: ['Hotels & resorts', 'Business hotels', 'Serviced apartments'],
    cta: 'Partner With EVIBE',
    img: 'charge-06',
  },
  {
    id: 'commercial',
    no: '03',
    title: 'Commercial & Corporate',
    lead: 'Turn parking into a perk.',
    body: 'Charging for offices, IT parks, malls, retail destinations and commercial premises.',
    tags: ['Offices & IT parks', 'Malls & retail', 'Commercial premises'],
    cta: 'Discuss Your Project',
    img: 'charge-08',
  },
  {
    id: 'highway',
    no: '04',
    title: 'Highway Charging',
    lead: 'Fast charging where the road goes.',
    body: 'DC fast-charging hubs for highways, travel corridors and roadside destinations.',
    tags: ['DC fast-charging hubs', 'Travel corridors', 'Roadside destinations'],
    cta: 'Explore Hub Development',
    img: 'charge-04',
  },
  {
    id: 'fleet',
    no: '05',
    title: 'Fleet & Logistics',
    lead: 'Ready for the next run.',
    body: 'Charging infrastructure planning for fleet operators and logistics businesses.',
    tags: ['Fleet operators', 'Logistics businesses'],
    cta: 'Enquire for Fleet Charging',
    img: 'charge-09',
  },
  {
    id: 'destinations',
    no: '06',
    title: 'EVIBE Experience Destinations',
    lead: 'Charge. Dine. Discover. Experience.',
    body: 'Integrated charging, café, food outlets, seating and customer amenities, bringing more to every charging stop.',
    tags: ['Charging + café', 'Food outlets & seating', 'Customer amenities'],
    cta: 'Explore Destinations',
    img: 'charge-07',
  },
];

// Infrastructure & project coordination
export const process = [
  { no: '01', tag: 'Understand', title: 'Requirement assessment', body: 'Understand location, usage, budget and expected charging demand.' },
  { no: '02', tag: 'Assess', title: 'Site feasibility', body: 'Review site layout, parking, electrical capacity and deployment conditions.' },
  { no: '03', tag: 'Select', title: 'Technology selection', body: 'Evaluate suitable DC charging equipment from multiple technology partners.' },
  { no: '04', tag: 'Plan', title: 'Infrastructure planning', body: 'Coordinate civil, electrical and charging infrastructure requirements with specialist partners.' },
  { no: '05', tag: 'Coordinate', title: 'Project execution', body: 'Coordinate procurement, installation and associated EPC activities with the appointed vendors.' },
  { no: '06', tag: 'Hand over', title: 'Commissioning & handover', body: 'Coordinate testing, commissioning and operational handover.' },
];
export const processIntro = {
  kicker: 'Infrastructure & project coordination',
  title: 'One integrated approach. Multiple technology partners.',
  body: 'EVIBE coordinates the project journey and works with specialist partners for the relevant equipment, infrastructure and execution packages.',
  note: 'Project scope is defined individually. Charger supply and installation, electrical infrastructure, transformer and HT/LT works, civil works and other specialist activities may be delivered by appointed partners. EVIBE’s role and each partner’s responsibility will be made clear in the project scope.',
};

// ── Franchise ─────────────────────────────────────────────────
export const franchise = {
  kicker: 'EVIBE Franchise Opportunities',
  title: ['Build the Next', 'Electric Experience', 'Destination.'],
  body: 'Bring EV charging, food and beverage, customer amenities and a welcoming stopover experience together with the EVIBE ecosystem.',
  tagline: 'Charge. Dine. Discover. Experience.',
  choose: {
    kicker: 'Choose your format',
    title: 'Three ways to build your EVIBE destination.',
    body: 'Choose a format based on your site, investment capacity, customer opportunity and expansion plans. Final scope is defined after site and feasibility discussions.',
  },
  tiers: [
    {
      id: 'starter',
      format: 'Compact format',
      name: 'EVIBE STARTER',
      tagline: 'Start Electric. Start Smart.',
      lead: 'A compact EV charging destination with a combined mini café and customer waiting room of approximately 10 ft × 10 ft.',
      features: ['EV DC charging setup', 'Combined mini café and customer waiting room', 'Approx. 10 ft × 10 ft combined space', 'Compact, practical site layout'],
      type: 'EVIBE Starter Franchise',
      color: 'teal',
      cta: 'Enquire About Starter',
    },
    {
      id: 'signature',
      format: 'Experience format',
      name: 'EVIBE SIGNATURE',
      tagline: 'More Than a Stop. An Experience.',
      lead: 'A more engaging destination combining multi-point charging with food, seating and customer amenities.',
      features: ['Multiple DC charging points', 'Café and F&B options', 'Indoor customer seating', 'Premium canopy and site identity', 'Customer amenities and office space'],
      type: 'EVIBE Signature Franchise',
      color: 'blue',
      cta: 'Enquire About Signature',
    },
    {
      id: 'flagship',
      format: 'Premium format',
      name: 'EVIBE FLAGSHIP',
      tagline: 'The Ultimate Electric Experience.',
      lead: 'A larger destination concept designed for high-visibility locations and a broader customer experience.',
      features: ['High-capacity charging concept', 'Multiple café and F&B outlets', 'Premium indoor and outdoor seating', 'Lounge and customer amenities', 'Integrated digital and membership experience'],
      type: 'EVIBE Flagship Franchise',
      color: 'gold',
      cta: 'Enquire About Flagship',
    },
  ],
  models: {
    kicker: 'Partnership structures',
    title: 'Choose how you want to participate.',
    body: 'Operating responsibilities, asset ownership, fees and revenue arrangements are agreed and documented for each project.',
    items: [
      { id: 'FOFO', name: 'Franchise Owned, Franchise Operated.', body: 'You invest in and own the agreed project assets, and manage day-to-day operations under the agreed EVIBE brand and operating standards.', own: 'Franchise', run: 'Franchise' },
      { id: 'FOCO', name: 'Franchise Owned, Company Operated.', body: 'You invest in and own the agreed project assets, while EVIBE manages operations under a mutually agreed commercial arrangement.', own: 'Franchise', run: 'EVIBE' },
      { id: 'COCO', name: 'Company Owned, Company Operated.', body: 'EVIBE develops and operates the destination directly, subject to project approval and the agreed investment structure.', own: 'EVIBE', run: 'EVIBE' },
    ],
  },
  path: {
    kicker: 'From enquiry to launch',
    title: 'A clear path to your EVIBE opportunity.',
    body: 'Every opportunity begins with understanding the location, the partner’s objectives and the right operating format.',
    steps: [
      { title: 'Share your interest', body: 'Tell us about your preferred city, site and partnership goals.' },
      { title: 'Initial evaluation', body: 'EVIBE reviews the site, access, space and broad infrastructure considerations.' },
      { title: 'Proposal & planning', body: 'Discuss the suitable format, project scope, responsibilities and commercial structure.' },
      { title: 'Agreement & execution', body: 'Proceed through due diligence, definitive agreements, approvals and project delivery.' },
    ],
  },
  partner: {
    kicker: 'Partner with EVIBE',
    title: 'Your location could power the next destination.',
    body: 'Share your interest and the EVIBE team can discuss the franchise format and partnership structure that may suit your plans.',
  },
  form: {
    title: 'Request a franchise discussion',
    formats: ['EVIBE Starter', 'EVIBE Signature', 'EVIBE Flagship', 'Need guidance'],
    models: ['FOFO', 'FOCO', 'COCO', 'Need guidance'],
  },
  note: 'All franchise formats and partnership structures are subject to site assessment, technical and commercial due diligence, approvals and definitive agreements. Investment amounts, returns, timelines and operating responsibilities are not guaranteed and will be discussed only through an approved project proposal.',
};

// ── Partner with us ──────────────────────────────────────────
export const partner = {
  hero: {
    kicker: 'Partner With EVIBE',
    title: ['Let’s build the', 'electric experience', 'together.'],
    sub: 'Landowners, property owners, hospitality and commercial sites, and technology or business partners: tell us what you are exploring and the EVIBE team will discuss the next steps.',
  },
  types: [
    { id: 'land', title: 'Landowners', body: 'Have a location with potential? Explore whether your property may be suitable for an EV charging solution or an EVIBE experience destination.', type: 'Landowner Partnership', cta: 'Submit Property Details' },
    { id: 'host', title: 'Site hosts', body: 'Gated communities, hotels, offices, malls and roadside destinations: offer EV charging to residents, guests, staff and customers.', type: 'EV Charging Solution', cta: 'Request a Site Assessment' },
    { id: 'biz', title: 'Technology & business partners', body: 'EVIBE works with selected manufacturing, technology and execution partners across hardware, infrastructure and operations.', type: 'Technology / Business Partnership', cta: 'Start a Conversation' },
  ],
  landowner: {
    kicker: 'Landowner partnerships',
    title: 'Have a location with potential?',
    body: 'Partner with EVIBE to explore whether your property may be suitable for an EV charging solution or an EVIBE experience destination.',
    assessTitle: 'What helps us assess a property?',
    assess: ['Location and road connectivity', 'Land area and frontage', 'Access and vehicle movement', 'Power availability or feasibility information', 'Ownership / lease status and expected terms'],
  },
};

// ── Enquiry form ─────────────────────────────────────────────
export const enquiry = {
  kicker: 'Connect with EVIBE',
  title: ['Let’s explore the', 'right opportunity.'],
  body: 'For charging solutions, franchise opportunities, landowner partnerships or business collaborations, share a few details and our team can take the discussion forward.',
  types: [
    'EV Charging Solution',
    'Gated Communities & Apartments',
    'Hotels & Hospitality',
    'Commercial & Corporate',
    'Highway Charging',
    'Fleet & Logistics',
    'EVIBE Experience Destinations',
    'EVIBE Starter Franchise',
    'EVIBE Signature Franchise',
    'EVIBE Flagship Franchise',
    'Landowner Partnership',
    'Technology / Business Partnership',
  ],
  land: ['Owned property', 'Leased property', 'Looking for a property', 'Not applicable'],
};
// Back-compat for older components
export const contact = { ...enquiry, types: enquiry.types };

// ── Gallery ──────────────────────────────────────────────────
export const galleryTags = ['All', 'Highway & public', 'Commercial', 'Communities', 'Fleet'];
export const gallery = [
  { img: 'charge-07', alt: 'Electric car beside a public charging station on a city street', span: 'tall', tag: 'Highway & public' },
  { img: 'charge-06', alt: 'Electric car with headlights on at dusk', span: 'wide', tag: 'Highway & public' },
  { img: 'charge-04', alt: 'Row of fast-charging pillars with electric cars plugged in', span: 'sq', tag: 'Highway & public' },
  { img: 'charge-08', alt: 'Car connected to a charging kiosk showing a battery icon', span: 'sq', tag: 'Commercial' },
  { img: 'charge-03', alt: 'Wall-mounted chargers in a covered car park', span: 'wide', tag: 'Communities' },
  { img: 'charge-09', alt: 'Top view of six electric cars charging side by side', span: 'tall', tag: 'Fleet' },
  { img: 'charge-02', alt: 'Electric cars charging at a row of pillars beside a lawn', span: 'sq', tag: 'Commercial' },
  { img: 'charge-05', alt: 'Close-up of an open charging port on a white car', span: 'sq', tag: 'Communities' },
  { img: 'charge-01', alt: 'White electric car plugged into a charging station', span: 'wide', tag: 'Highway & public' },
];

// ── FAQ ──────────────────────────────────────────────────────
export const faqs = [
  { q: 'What does EVIBE do?', a: 'EVIBE is an electric mobility solutions company building an integrated EV charging ecosystem: EVIBE-branded charging solutions, digital charging management, infrastructure deployment coordination and ongoing operational support, under one brand.' },
  { q: 'Which locations do you work with?', a: 'Gated communities and apartments, hotels and hospitality, commercial and corporate premises, highway charging hubs, fleet and logistics businesses, and EVIBE experience destinations.' },
  { q: 'What charging technology does EVIBE use?', a: 'EVIBE CHARGE covers DC fast-charging solutions sourced and configured with selected manufacturing partners. We are technology-flexible and evaluate suitable equipment for each project.' },
  { q: 'Who carries out the installation and infrastructure works?', a: 'EVIBE coordinates the project journey. Charger supply and installation, electrical infrastructure, transformer and HT/LT works, civil works and other specialist activities may be delivered by appointed partners. Each party’s responsibility is made clear in the project scope.' },
  { q: 'How do the franchise formats work?', a: 'There are three formats: EVIBE Starter, EVIBE Signature and EVIBE Flagship, configured around investment capacity, land availability and local market requirements. Final scope and commercial terms are discussed after understanding the proposed site.' },
  { q: 'I own land. Can it become an EVIBE location?', a: 'Possibly. Share your property details: location and road connectivity, land area and frontage, access, power availability and ownership or lease status. The EVIBE team will assess its suitability.' },
  { q: 'Is QR / WhatsApp charging available?', a: 'QR / WhatsApp-enabled charging is a proposed customer journey and is subject to validation. EVIBE CSMS capabilities depend on platform configuration and rollout.' },
  { q: 'How do I start?', a: 'Use the enquiry form or message us on WhatsApp. Tell us what you are exploring and our team will take the discussion forward.' },
];

// Legacy exports still referenced by some sections
export const marquee = [];
export const testimonials = [];
export const hero = { primary: 'Explore Solutions', secondary: 'Partner With Us' };
export const about = { pillars: [] };
export const impact = values;
export const manifesto = intro.body;

// Header hover preview data (Apple-style mega preview)
export const navPreviews = {
  '/about': {
    eyebrow: 'About EVIBE',
    headline: 'A better experience for every electric journey.',
    summary: 'Connecting charging infrastructure, digital management, deployment coordination and ongoing operational support under one brand.',
    links: [
      { label: 'Who we are & approach', to: '/about' },
      { label: 'Four Ecosystem Pillars', to: '/about' },
      { label: 'Technology & EVIBE CSMS', to: '/about#technology' },
      { label: 'One Ecosystem Lifecycle', to: '/#ecosystem' },
    ],
    chips: ['EVIBE CHARGE', 'EVIBE DIGITAL', 'EVIBE DEPLOY', 'EVIBE CARE'],
    stat: { k: '7 Stages', v: 'Discover to Support' },
    visual: 'ecosystem',
    img: 'charge-07',
  },
  '/services': {
    eyebrow: 'EVIBE Solutions & DC Design',
    headline: 'Charging solutions designed around your location.',
    summary: 'From gated communities, hotels, corporate parks and highway hubs to fleet depots and EVIBE experience destinations.',
    links: [
      { label: 'Gated Communities & Apartments', to: '/services#svc-communities' },
      { label: 'Hotels & Commercial Premises', to: '/services#svc-hotels' },
      { label: 'Highway & Fleet Charging', to: '/services#svc-highway' },
      { label: 'EVIBE DC Design (60–240 kW)', to: '/services#dc' },
    ],
    chips: ['60 kW', '120 kW', '180 kW', '240 kW'],
    stat: { k: '6 Settings', v: 'Demand-led DC sizing' },
    visual: 'formats',
    img: 'charge-04',
  },
  '/franchise': {
    eyebrow: 'EVIBE Franchise Opportunities',
    headline: 'Build the next electric experience destination.',
    summary: 'Starter, Signature and Flagship formats combining DC fast charging with café, dining, lounges and digital convenience.',
    links: [
      { label: 'EVIBE Starter (Compact)', to: '/franchise#starter' },
      { label: 'EVIBE Signature (Experience)', to: '/franchise#signature' },
      { label: 'EVIBE Flagship (Premium)', to: '/franchise#flagship' },
      { label: 'FOFO · FOCO · COCO Models', to: '/franchise#enquiry' },
    ],
    chips: ['EVIBE Starter', 'EVIBE Signature', 'EVIBE Flagship'],
    stat: { k: '3 Formats', v: 'FOFO · FOCO · COCO' },
    visual: 'franchise',
    img: 'charge-06',
  },
  '/iq': {
    eyebrow: 'Location Intelligence',
    headline: 'Find the right location. Power the right opportunity.',
    summary: 'Property discovery, road access evaluation, surrounding activity and infrastructure readiness insights before you invest.',
    links: [
      { label: 'Discover · Evaluate · Expand', to: '/iq' },
      { label: 'Six Site Assessment Factors', to: '/iq' },
      { label: 'Use Cases & Outputs', to: '/iq' },
      { label: 'Request a Site Review', to: '/iq#iq-enquiry' },
    ],
    chips: ['Property Details', 'Road Access', 'Grid Readiness'],
    stat: { k: 'EVIBE IQ', v: 'Site Intelligence' },
    visual: 'radar',
    img: 'charge-02',
  },
  '/pay-and-charge': {
    eyebrow: 'Digital CMS & WhatsApp Charging',
    headline: 'No app. No hassle. Just charge.',
    summary: 'QR-led access, WhatsApp interactions, CSMS charger monitoring and automatic refund of unused charging balance.',
    links: [
      { label: '7-Step WhatsApp Journey', to: '/pay-and-charge#journey' },
      { label: 'EVIBE CSMS Monitoring', to: '/about#technology' },
      { label: 'Instant Balance Refund', to: '/pay-and-charge' },
      { label: 'Ask on WhatsApp', to: '/contact' },
    ],
    chips: ['QR Scan', 'WhatsApp Flow', 'CSMS Live', 'Auto Refund'],
    stat: { k: 'Zero App', v: '7-Step Digital Flow' },
    visual: 'cms',
    img: 'charge-08',
  },
  '/partner': {
    eyebrow: 'Landowners & Partners',
    headline: 'Turn your property into a mobility opportunity.',
    summary: 'Collaborate with EVIBE as a landowner, site host, or manufacturing and execution partner across India.',
    links: [
      { label: 'Landowner Partnerships', to: '/partner' },
      { label: 'Site Hosts (Hotels & Retail)', to: '/partner' },
      { label: 'Technology & EPC Partners', to: '/partner' },
      { label: 'Submit Property Details', to: '/partner#enquiry' },
    ],
    chips: ['Landowners', 'Site Hosts', 'EPC & Tech'],
    stat: { k: 'Turnkey', v: 'End-to-End Coordination' },
    visual: 'partner',
    img: 'charge-09',
  },
  '/gallery': {
    eyebrow: 'EVIBE Showcase',
    headline: 'Where the electric charge happens.',
    summary: 'Explore highway fast-charging hubs, commercial parking installations, community bays and fleet depots.',
    links: [
      { label: 'All Installations', to: '/gallery' },
      { label: 'Highway & Public Hubs', to: '/gallery' },
      { label: 'Commercial & Communities', to: '/gallery' },
      { label: 'Fleet Depots', to: '/gallery' },
    ],
    chips: ['Highway Hubs', 'Commercial', 'Communities', 'Fleet'],
    stat: { k: '9+ Views', v: 'Real EV Deployments' },
    visual: 'gallery',
    img: 'charge-01',
  },
  '/faq': {
    eyebrow: 'Knowledge Base',
    headline: 'Everything about the EVIBE ecosystem.',
    summary: 'Clear answers on charging technology, EPC coordination, franchise formats, landowner eligibility and Digital CMS.',
    links: [
      { label: 'About EVIBE & Locations', to: '/faq' },
      { label: 'DC Charging Technology', to: '/faq' },
      { label: 'Franchise & Landowners', to: '/faq' },
      { label: 'Digital Charging & CSMS', to: '/faq' },
    ],
    chips: ['Technology', 'Franchise', 'Landowners', 'Digital CMS'],
    stat: { k: '8 Topics', v: 'Instant Answers' },
    visual: 'faq',
    img: 'charge-03',
  },
  '/contact': {
    eyebrow: 'Connect With Us',
    headline: 'Start a conversation with EVIBE.',
    summary: 'Share your site, franchise goal or charging requirement. Our team connects directly via enquiry form, phone or WhatsApp.',
    links: [
      { label: 'Project & Site Enquiry', to: '/contact' },
      { label: 'Franchise Discussion', to: '/franchise#enquiry' },
      { label: 'Landowner Property Review', to: '/partner' },
      { label: 'EVIBE IQ Assessment', to: '/iq#iq-enquiry' },
    ],
    chips: ['+91 99850 98373', 'WhatsApp', 'info@evibemobility.com'],
    stat: { k: 'Direct', v: 'Fast Response Team' },
    visual: 'contact',
    img: 'charge-05',
  },
};
