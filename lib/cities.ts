// City landing pages for local search ("web design in <city>, CO"), served at /web-design/<slug>
// and listed on /service-area. Every city needs its own facts and copy: Google treats near-identical
// city pages as doorway pages, so never add a city by only swapping the name.
// Facts must be checkable (county, landmarks, nearby installations). No invented clients, stats or offices.
// Dogtag Sites works remotely: never imply an office or in-person presence in a city.

export type City = {
  slug: string
  name: string
  county: string
  region: 'Denver Metro' | 'Pikes Peak' | 'Northern Colorado'
  intro: string[]
  military?: string
  ideas: { title: string; body: string }[]
  nearby: string[] // slugs of other city pages
}

export const state = { name: 'Colorado', abbr: 'CO' }

export const regions: City['region'][] = ['Denver Metro', 'Northern Colorado', 'Pikes Peak']

export const cities: City[] = [
  {
    slug: 'denver-co',
    name: 'Denver',
    county: 'City and County of Denver',
    region: 'Denver Metro',
    intro: [
      'Denver is the state capital and the center of the largest metro area in Colorado, which means a customer searching for a plumber, a CPA or a restaurant has plenty of options. Your website is often the thing that decides whether they call you or the next result.',
      'Neighborhood matters here. Someone in RiNo, Capitol Hill or South Broadway usually searches for what is close to them, so your site should say clearly which parts of the city you serve and how to reach you.',
    ],
    military:
      'Buckley Space Force Base and the Rocky Mountain Regional VA Medical Center are next door in Aurora, so Denver has a large community of service members, veterans and military families who like to buy from their own.',
    ideas: [
      { title: 'Neighborhoods you serve', body: 'A short list of the Denver neighborhoods and suburbs you cover, written the way customers search for them.' },
      { title: 'Hours and parking', body: 'For a shop or restaurant: hours, parking and the nearest light rail stop, right on the home page.' },
      { title: 'Licenses up front', body: 'For trades and professional services: license and insurance details where a careful customer looks for them.' },
    ],
    nearby: ['aurora-co', 'lakewood-co', 'lone-tree-co', 'highlands-ranch-co', 'parker-co', 'longmont-co'],
  },
  {
    slug: 'colorado-springs-co',
    name: 'Colorado Springs',
    county: 'El Paso County',
    region: 'Pikes Peak',
    intro: [
      'Colorado Springs sits at the foot of Pikes Peak and is one of the most military cities in the country. Fort Carson, Peterson and Schriever Space Force Bases, Cheyenne Mountain and the U.S. Air Force Academy are all here.',
      'That makes it a natural home for veteran-owned businesses, and a place where customers often look for one on purpose. If you are a veteran, your website is the first place to say so.',
    ],
    military:
      'With Fort Carson, the Air Force Academy and three Space Force installations in the area, many of your customers are service members and families who arrive on PCS orders and search for everything online first.',
    ideas: [
      { title: 'Veteran-owned, said clearly', body: 'Your service history and any VetCert status (the SBA veteran small business certification) where customers see it.' },
      { title: 'Built for PCS season', body: 'New arrivals search from their phones before they know the city. A fast mobile site with your service area answers their first questions.' },
      { title: 'Military discounts', body: 'If you offer one, put it on the site with the details, so nobody has to call to ask.' },
    ],
    nearby: ['castle-rock-co', 'parker-co', 'denver-co'],
  },
  {
    slug: 'lone-tree-co',
    name: 'Lone Tree',
    county: 'Douglas County',
    region: 'Denver Metro',
    intro: [
      'Lone Tree is a small city with a big daytime population. Park Meadows, the RidgeGate area, Sky Ridge Medical Center and the office parks along I-25 and C-470 bring people in from across the south metro every day.',
      'Many of those customers find a business during a lunch break or between meetings, on a phone. Your site needs to load fast and show the essentials without making them dig.',
    ],
    ideas: [
      { title: 'One-tap contact', body: 'Call, text and directions buttons at the top of every page for customers searching on the go.' },
      { title: 'Health and professional services', body: 'For clinics and offices near Sky Ridge or the business parks: services, insurance notes and how to book.' },
      { title: 'South metro coverage', body: 'Many Lone Tree businesses also serve Highlands Ranch, Centennial and Parker. Your site can say that plainly.' },
    ],
    nearby: ['highlands-ranch-co', 'parker-co', 'castle-rock-co', 'denver-co'],
  },
  {
    slug: 'parker-co',
    name: 'Parker',
    county: 'Douglas County',
    region: 'Denver Metro',
    intro: [
      'Parker started as a stagecoach stop on the Smoky Hill Trail and has grown into one of the larger towns in the south metro, with a historic Mainstreet, the PACE Center and neighborhoods full of families.',
      'Families here hire local: landscapers, contractors, tutors, dentists and restaurants. They also ask neighbors and check reviews, and the next step is almost always a look at your website.',
    ],
    ideas: [
      { title: 'Show your work', body: 'For home services: a gallery of real projects, with the neighborhood or town where you did them.' },
      { title: 'Easy to book', body: 'A short request form or a booking link, so busy parents can reach you after the kids are in bed.' },
      { title: 'Mainstreet details', body: 'For shops and restaurants on or near Mainstreet: hours, events and parking in one place.' },
    ],
    nearby: ['aurora-co', 'lone-tree-co', 'castle-rock-co', 'highlands-ranch-co', 'colorado-springs-co'],
  },
  {
    slug: 'castle-rock-co',
    name: 'Castle Rock',
    county: 'Douglas County',
    region: 'Denver Metro',
    intro: [
      'Castle Rock is the Douglas County seat and sits on I-25 halfway between Denver and Colorado Springs, named for the butte that overlooks downtown. The town has grown quickly, with new neighborhoods on every side.',
      'New residents search for everything: a dentist, an electrician, a place for dinner. A business with a clear, current website is easy to choose when you are new in town.',
    ],
    military:
      'Its spot between Denver and Colorado Springs puts Castle Rock within driving distance of Fort Carson, the Air Force Academy and Buckley Space Force Base, and plenty of military families and veterans live here.',
    ideas: [
      { title: 'Service area, both directions', body: 'If you work up and down I-25, list the towns you cover from Castle Pines to Monument.' },
      { title: 'Welcome new residents', body: 'A simple "new to Castle Rock?" section for the services newcomers look for first.' },
      { title: 'Current hours and prices', body: 'Hours, menus and prices that stay up to date, because I make the updates for you every month.' },
    ],
    nearby: ['parker-co', 'lone-tree-co', 'colorado-springs-co', 'highlands-ranch-co'],
  },
  {
    slug: 'highlands-ranch-co',
    name: 'Highlands Ranch',
    county: 'Douglas County',
    region: 'Denver Metro',
    intro: [
      'Highlands Ranch is a large master-planned community in Douglas County. It is unincorporated, so it is not a city on paper, but it is one of the biggest communities in the south metro and people search for it by name.',
      'Residents here expect a polished experience, from the recreation centers to Town Center. Home service companies, health providers and tutors who serve the area need a site that looks just as put together.',
    ],
    ideas: [
      { title: 'Name the community', body: 'Customers type "Highlands Ranch" into Google. Your site should use the name where it fits, along with nearby Littleton and Lone Tree.' },
      { title: 'Trust signals', body: 'Licenses, insurance and photos of real work. Add reviews when you have real ones to share.' },
      { title: 'Fast on every phone', body: 'A site that loads quickly on a phone, since that is where most local searches start.' },
    ],
    nearby: ['lone-tree-co', 'parker-co', 'castle-rock-co', 'denver-co'],
  },
  {
    slug: 'fort-collins-co',
    name: 'Fort Collins',
    county: 'Larimer County',
    region: 'Northern Colorado',
    intro: [
      'Fort Collins is the Larimer County seat and home to Colorado State University. Old Town, the breweries and a steady flow of students, families and visitors keep local businesses busy all year.',
      'A college town turns over every year: new students and their parents arrive every August and search for everything from bike shops to apartments to dentists.',
    ],
    military:
      'F.E. Warren Air Force Base is just across the Wyoming line in Cheyenne, and Colorado State University has its own office for student veterans.',
    ideas: [
      { title: 'Old Town visitors', body: 'For shops and restaurants: hours, a menu or product highlights, and directions that work for visitors.' },
      { title: 'Student-friendly', body: 'If students are your customers, say so: discounts, walking distance from campus, how to order.' },
      { title: 'Northern Colorado reach', body: 'List the towns you serve beyond Fort Collins, like Windsor, Timnath and Loveland.' },
    ],
    nearby: ['loveland-co', 'greeley-co', 'longmont-co'],
  },
  {
    slug: 'loveland-co',
    name: 'Loveland',
    county: 'Larimer County',
    region: 'Northern Colorado',
    intro: [
      'Loveland is known as the Sweetheart City for its valentine remailing program, and for public art like the Benson Sculpture Garden. It is also the gateway to Big Thompson Canyon and Estes Park.',
      'That mix brings in both locals and visitors on their way to the mountains, and both groups find businesses the same way: a quick search on a phone.',
    ],
    military:
      'Northern Colorado is a short drive from F.E. Warren Air Force Base in Cheyenne, and many veterans settle along the Front Range between Loveland and Fort Collins.',
    ideas: [
      { title: 'Catch the visitors', body: 'For shops, galleries and restaurants: a page that answers what a visitor heading to Estes Park needs to know.' },
      { title: 'Show the craft', body: 'For artists, makers and contractors: a clean gallery that does your work justice.' },
      { title: 'Seasonal updates', body: 'Holiday hours, February events and summer schedules, updated for you each month.' },
    ],
    nearby: ['fort-collins-co', 'greeley-co', 'longmont-co'],
  },
  {
    slug: 'greeley-co',
    name: 'Greeley',
    county: 'Weld County',
    region: 'Northern Colorado',
    intro: [
      'Greeley is the Weld County seat and home to the University of Northern Colorado. Agriculture, food processing and energy have shaped the local economy, and the trades and service businesses that support them are a big part of town.',
      'Customers here are practical. They want to know what you do, where you work and how to reach you, without a lot of extra clicks.',
    ],
    ideas: [
      { title: 'Straight to the point', body: 'Services, service area and a phone number on the first screen. No clutter.' },
      { title: 'Rural service area', body: 'If you drive out to Evans, Windsor, Eaton or farther, a clear map or list of the areas you cover.' },
      { title: 'Bilingual option', body: 'If you serve Spanish-speaking customers, we can plan a Spanish version of your key pages on the briefing call.' },
    ],
    nearby: ['fort-collins-co', 'loveland-co', 'longmont-co'],
  },
  {
    slug: 'longmont-co',
    name: 'Longmont',
    county: 'Boulder County',
    region: 'Northern Colorado',
    intro: [
      'Longmont sits on the St. Vrain River in Boulder County, with a historic Main Street and a mix of tech companies, breweries, farms and family businesses.',
      'It runs its own city-owned fiber internet service, so residents are used to fast connections. A slow, outdated website stands out here, and not in a good way.',
    ],
    ideas: [
      { title: 'Fast by default', body: 'Sites built on modern hosting that load quickly, so you do not lose a customer to a spinning wheel.' },
      { title: 'Main Street presence', body: 'For downtown shops and restaurants: hours, events and what is new this month.' },
      { title: 'Boulder County and beyond', body: 'If you also serve Boulder, Niwot, Berthoud or Firestone, your site can say so.' },
    ],
    nearby: ['fort-collins-co', 'loveland-co', 'greeley-co', 'denver-co'],
  },
  {
    slug: 'aurora-co',
    name: 'Aurora',
    county: 'Arapahoe, Adams and Douglas Counties',
    region: 'Denver Metro',
    intro: [
      'Aurora is the third-largest city in Colorado and stretches across three counties on the east side of the metro. It is home to the University of Colorado Anschutz Medical Campus and some of the most diverse neighborhoods in the state.',
      'Along East Colfax and Havana Street you will find restaurants, markets and shops run by owners from all over the world. Customers there search in more than one language, and a clear website helps them find you and trust you before they walk in.',
    ],
    military:
      'Buckley Space Force Base is in Aurora, and so is the Rocky Mountain Regional VA Medical Center, so the city has a large community of service members, veterans and their families.',
    ideas: [
      { title: 'More than one language', body: 'If your customers speak Spanish, Korean, Amharic or another language, we can plan translated versions of your key pages on the briefing call.' },
      { title: 'Near the medical campus', body: 'For clinics, pharmacies and services near Anschutz or the VA: hours, parking and how to book, easy to find on a phone.' },
      { title: 'Military-friendly, said clearly', body: 'If you serve the Buckley community or offer a military discount, put it on the site with the details.' },
    ],
    nearby: ['denver-co', 'parker-co', 'lone-tree-co', 'lakewood-co'],
  },
  {
    slug: 'lakewood-co',
    name: 'Lakewood',
    county: 'Jefferson County',
    region: 'Denver Metro',
    intro: [
      'Lakewood is the largest city in Jefferson County and sits between Denver and the foothills. It is home to the Belmar shopping district, Bear Creek Lake Park and the Denver Federal Center, a large campus of federal agencies.',
      'Its location puts local businesses on the edge of two markets: the city to the east and the foothill towns to the west. Contractors, landscapers and home service companies here often cover both.',
    ],
    ideas: [
      { title: 'City and foothills', body: 'If you work in Golden, Morrison, Evergreen or up the canyons, list those areas so customers there know you come to them.' },
      { title: 'Belmar shops and restaurants', body: 'Hours, menus, events and parking for businesses in and around Belmar, kept current every month.' },
      { title: 'Before and after photos', body: 'For remodelers, roofers and landscapers: a gallery of real projects that shows the quality of your work.' },
    ],
    nearby: ['denver-co', 'aurora-co', 'highlands-ranch-co'],
  },
]

// Other Colorado cities served (remote service covers the whole state). No page yet; the weekly
// improvement job adds pages for these over time, moving each one into `cities` above.
export const plannedCities = [
  'Thornton', 'Arvada', 'Westminster', 'Pueblo', 'Centennial', 'Boulder',
  'Broomfield', 'Littleton', 'Englewood', 'Castle Pines', 'Commerce City', 'Brighton', 'Erie',
  'Windsor', 'Monument', 'Fountain', 'Grand Junction', 'Durango', 'Golden', 'Evergreen',
]

export const getCity = (slug: string) => cities.find((c) => c.slug === slug)
