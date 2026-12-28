// City landing pages for local search ("web design in <city>, CO"), served at /web-design/<slug>
// and listed on /service-area. Every city needs its own facts and copy: Google treats near-identical
// city pages as doorway pages, so never add a city by only swapping the name.
// Facts must be checkable (county, landmarks, nearby installations). No invented clients, stats or offices.
// Dogtag Sites works remotely: never imply an office or in-person presence in a city.

export type City = {
  slug: string
  name: string
  county: string
  region: 'Denver Metro' | 'Pikes Peak' | 'Southern Colorado' | 'Northern Colorado'
  intro: string[]
  military?: string
  ideas: { title: string; body: string }[]
  nearby: string[] // slugs of other city pages
}

export const state = { name: 'Colorado', abbr: 'CO' }

export const regions: City['region'][] = ['Denver Metro', 'Pikes Peak', 'Southern Colorado', 'Northern Colorado']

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
    nearby: ['englewood-co', 'arvada-co', 'westminster-co', 'aurora-co', 'lakewood-co', 'lone-tree-co'],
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
    nearby: ['fountain-co', 'monument-co', 'manitou-springs-co', 'security-widefield-co', 'pueblo-co', 'castle-rock-co'],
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
    nearby: ['castle-pines-co', 'centennial-co', 'highlands-ranch-co', 'parker-co', 'castle-rock-co', 'denver-co'],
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
    nearby: ['castle-pines-co', 'monument-co', 'parker-co', 'lone-tree-co', 'colorado-springs-co', 'highlands-ranch-co'],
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
    nearby: ['littleton-co', 'centennial-co', 'lone-tree-co', 'parker-co', 'castle-rock-co', 'denver-co'],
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
    nearby: ['boulder-co', 'broomfield-co', 'fort-collins-co', 'loveland-co', 'greeley-co', 'denver-co'],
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
  {
    slug: 'arvada-co',
    name: 'Arvada',
    county: 'Jefferson and Adams Counties',
    region: 'Denver Metro',
    intro: [
      'Arvada sits northwest of Denver, with Olde Town Arvada at its heart: a walkable historic district of shops, restaurants and breweries, now with its own stop on the G Line commuter train.',
      'The Arvada Center brings in crowds for theater and concerts, and the neighborhoods stretch west toward the foothills. Families here look for local contractors, dentists, tutors and places to eat, usually starting with a search on their phone.',
    ],
    ideas: [
      { title: 'Olde Town foot traffic', body: 'For shops and restaurants in Olde Town: hours, menus, events and the nearest parking or train stop.' },
      { title: 'Before a show', body: 'If you are near the Arvada Center, a dinner-before-the-show note or special can bring in theatergoers.' },
      { title: 'West side coverage', body: 'Home service companies can list the areas they cover, from Westminster and Wheat Ridge to the foothills.' },
    ],
    nearby: ['westminster-co', 'lakewood-co', 'broomfield-co', 'denver-co'],
  },
  {
    slug: 'westminster-co',
    name: 'Westminster',
    county: 'Adams and Jefferson Counties',
    region: 'Denver Metro',
    intro: [
      'Westminster sits along US 36 between Denver and Boulder, with Standley Lake on its west side and a commuter rail station on the B Line. It mixes established neighborhoods with newer development around the Downtown Westminster area.',
      'Commuters pass through every day in both directions. A business here can reach customers on both ends of the corridor if its website says where it works.',
    ],
    ideas: [
      { title: 'US 36 corridor', body: 'List the towns you serve between Denver and Boulder, so customers along the corridor know you cover them.' },
      { title: 'Outdoor and recreation', body: 'For businesses tied to Standley Lake, trails or sports: seasons, rentals and what to bring.' },
      { title: 'Quick quotes', body: 'For home services: a short quote request form that works well on a phone.' },
    ],
    nearby: ['thornton-co', 'arvada-co', 'broomfield-co', 'denver-co', 'longmont-co'],
  },
  {
    slug: 'broomfield-co',
    name: 'Broomfield',
    county: 'City and County of Broomfield',
    region: 'Denver Metro',
    intro: [
      'Broomfield became its own city and county in 2001, which makes it the newest county in Colorado. It sits on US 36 between Denver and Boulder, with the FlatIron Crossing shopping area and a large base of office and tech employers.',
      'Many residents work nearby and shop close to home. A business that shows up clearly on a phone search, with its hours and location up front, has an easy edge.',
    ],
    ideas: [
      { title: 'Lunch-hour customers', body: 'For restaurants and services near the office parks: hours, online ordering links and how fast you can fit someone in.' },
      { title: 'Between two cities', body: 'If you also serve Boulder, Westminster, Louisville or Thornton, your site can say so plainly.' },
      { title: 'Professional polish', body: 'For consultants, accountants and agencies: a clean, credible site that matches the clients you want.' },
    ],
    nearby: ['boulder-co', 'westminster-co', 'arvada-co', 'longmont-co', 'denver-co'],
  },
  {
    slug: 'centennial-co',
    name: 'Centennial',
    county: 'Arapahoe County',
    region: 'Denver Metro',
    intro: [
      'Centennial incorporated in 2001 and is one of the larger cities in the south metro. It includes part of the Denver Tech Center area and Centennial Airport, one of the busiest general aviation airports in the country.',
      'Office workers, aviation businesses and established neighborhoods all sit within a few miles of each other, so local customers range from corporate clients to families.',
    ],
    military:
      'The Colorado National Guard has its joint force headquarters in Centennial, and Buckley Space Force Base is a short drive northeast in Aurora.',
    ideas: [
      { title: 'Business-to-business', body: 'For companies that serve other businesses near the Tech Center: services, credentials and a fast way to request a quote.' },
      { title: 'Aviation services', body: 'For flight schools, mechanics and charters near the airport: what you offer, ratings and how to book.' },
      { title: 'South metro coverage', body: 'Many Centennial businesses also serve Littleton, Lone Tree, Highlands Ranch and Aurora.' },
    ],
    nearby: ['littleton-co', 'englewood-co', 'lone-tree-co', 'highlands-ranch-co', 'aurora-co', 'parker-co'],
  },
  {
    slug: 'monument-co',
    name: 'Monument',
    county: 'El Paso County',
    region: 'Pikes Peak',
    intro: [
      'Monument is a small town on I-25 north of Colorado Springs, up on the Palmer Divide. Together with Palmer Lake it makes up the Tri-Lakes area, with a historic downtown and fast-growing neighborhoods around it.',
      'Residents often split their week between Monument and the Springs or the Denver metro, so they look for local businesses that are easy to find and quick to reach.',
    ],
    military:
      'The north gate of the U.S. Air Force Academy is just south of town, and many Academy staff, active-duty families and retirees live in the Tri-Lakes area.',
    ideas: [
      { title: 'Tri-Lakes service area', body: 'List Monument, Palmer Lake, Woodmoor and Gleneagle so customers across the area know you serve them.' },
      { title: 'Winter-ready updates', body: 'The Palmer Divide gets snow. Closures, delays and snow-removal services can go on your site the same day you text me.' },
      { title: 'Veteran-owned, front and center', body: 'If you served, say so. Many neighbors here did too.' },
    ],
    nearby: ['palmer-lake-co', 'colorado-springs-co', 'castle-rock-co', 'woodland-park-co'],
  },
  {
    slug: 'manitou-springs-co',
    name: 'Manitou Springs',
    county: 'El Paso County',
    region: 'Pikes Peak',
    intro: [
      'Manitou Springs sits at the foot of Pikes Peak, known for its natural mineral springs, a historic downtown, the Manitou Incline and the depot for the Pikes Peak Cog Railway.',
      'It is a small town with a lot of visitors. Many of the people walking down Manitou Avenue found their lunch spot, gallery or tour on a phone that morning.',
    ],
    ideas: [
      { title: 'Built for visitors', body: 'Hours, location and what makes you worth the stop, readable on a phone from the parking lot.' },
      { title: 'Seasonal hours', body: 'Summer and winter schedules change. Text me and your site is updated the same week.' },
      { title: 'Tours and bookings', body: 'For guides, lodging and experiences: a clear booking link or request form on every page.' },
    ],
    nearby: ['colorado-springs-co', 'woodland-park-co', 'fountain-co'],
  },
  {
    slug: 'woodland-park-co',
    name: 'Woodland Park',
    county: 'Teller County',
    region: 'Pikes Peak',
    intro: [
      'Woodland Park is the largest city in Teller County, nicknamed the City Above the Clouds at about 8,500 feet. It sits on US 24 west of Colorado Springs, surrounded by Pike National Forest.',
      'Local businesses serve both year-round residents and travelers heading to the mountains, and many residents drive down to the Springs for work.',
    ],
    ideas: [
      { title: 'Mountain service area', body: 'If you work in Divide, Florissant, Cripple Creek or down the pass, list those areas clearly.' },
      { title: 'Road and weather updates', body: 'Closures and changed hours during storms, posted fast because you just text me.' },
      { title: 'Cabins and outdoor trades', body: 'For builders, well and septic, firewood and outdoor outfitters: real photos of your work in the high country.' },
    ],
    nearby: ['cripple-creek-co', 'manitou-springs-co', 'colorado-springs-co', 'monument-co', 'fairplay-co'],
  },
  {
    slug: 'fountain-co',
    name: 'Fountain',
    county: 'El Paso County',
    region: 'Pikes Peak',
    intro: [
      'Fountain sits along Fountain Creek just south of Colorado Springs on I-25. It started as a small farming town and has grown quickly with new neighborhoods on its east side.',
      'Its location right next to Fort Carson shapes the community: many households are military families, and they look for local businesses they can trust while they are stationed here.',
    ],
    military:
      'Fort Carson borders Fountain, and many soldiers and their families live in Fountain and nearby Security-Widefield.',
    ideas: [
      { title: 'Ready for PCS season', body: 'Families arriving on orders search for everything at once. Clear services, prices and a phone number help them pick you.' },
      { title: 'Military discount details', body: 'If you offer one, spell it out on the site so nobody has to call to ask.' },
      { title: 'Veteran-owned, said clearly', body: 'Your service and any VetCert status, where military customers will see it.' },
    ],
    nearby: ['security-widefield-co', 'colorado-springs-co', 'pueblo-co'],
  },
  {
    slug: 'security-widefield-co',
    name: 'Security-Widefield',
    county: 'El Paso County',
    region: 'Pikes Peak',
    intro: [
      'Security-Widefield is an unincorporated community south of Colorado Springs, made up of the neighborhoods of Security and Widefield. It is not a city on paper, but tens of thousands of people live here and search for it by name.',
      'It sits between Colorado Springs, Fountain and Fort Carson, so local businesses serve a mix of long-time residents and military families.',
    ],
    military:
      'Fort Carson is minutes away, and Peterson Space Force Base and Schriever Space Force Base are a short drive to the north and east.',
    ideas: [
      { title: 'Use the names people search', body: 'Security, Widefield and Security-Widefield, used naturally on your site along with Fountain and south Colorado Springs.' },
      { title: 'Fast quotes for families', body: 'A short request form for movers, cleaners, lawn care and repairs, built for a phone.' },
      { title: 'Military-friendly', body: 'Discounts, flexible scheduling around duty hours, or a note that you understand PCS moves.' },
    ],
    nearby: ['fountain-co', 'colorado-springs-co', 'pueblo-co'],
  },
  {
    slug: 'pueblo-co',
    name: 'Pueblo',
    county: 'Pueblo County',
    region: 'Southern Colorado',
    intro: [
      'Pueblo is the Pueblo County seat and the largest city in southern Colorado. Its steel mill history, the Historic Arkansas Riverwalk and its famous Pueblo chile give it a character all its own.',
      'Local businesses range from restaurants and chile farms to trades, medical offices and shops downtown and along the Riverwalk.',
    ],
    military:
      'Pueblo calls itself the Home of Heroes because four Medal of Honor recipients lived here. The city has a strong veteran community and its own VA clinic.',
    ideas: [
      { title: 'Riverwalk and downtown', body: 'For restaurants and shops: hours, menus, events and where to park, all easy to find on a phone.' },
      { title: 'Chile season', body: 'For farms and markets: what is in season, where to buy and how to order, updated as the harvest changes.' },
      { title: 'Serve southern Colorado', body: 'If you cover Cañon City, Penrose or beyond, list it so customers outside Pueblo find you too.' },
    ],
    nearby: ['canon-city-co', 'penrose-co', 'fountain-co', 'colorado-springs-co'],
  },
  {
    slug: 'canon-city-co',
    name: 'Cañon City',
    county: 'Fremont County',
    region: 'Southern Colorado',
    intro: [
      'Cañon City is the Fremont County seat, just east of the Royal Gorge Bridge and Park on the Arkansas River. Rafting, hiking and the Royal Gorge Route Railroad bring visitors in every season.',
      'It is also home to many of the state prisons in Colorado, with the federal prison complex in nearby Florence, and corrections is a major local employer. The Museum of Colorado Prisons tells that story downtown.',
    ],
    ideas: [
      { title: 'Royal Gorge visitors', body: 'For outfitters, lodging and restaurants: what you offer, seasons and how to book, ready for visitors searching on the road.' },
      { title: 'Shift-friendly hours', body: 'Many locals work shifts. Clear hours and an easy request form help them reach you when they are off.' },
      { title: 'Fremont County coverage', body: 'If you also serve Florence, Penrose and the surrounding area, list those towns on your site.' },
    ],
    nearby: ['florence-co', 'penrose-co', 'pueblo-co', 'colorado-springs-co'],
  },
  {
    slug: 'penrose-co',
    name: 'Penrose',
    county: 'Fremont County',
    region: 'Southern Colorado',
    intro: [
      'Penrose is a small unincorporated community in Fremont County on US 50, between Cañon City and Pueblo. It has a long history of fruit orchards and is now known for rural acreage and small farms.',
      'Small towns run on word of mouth, but people still check online before they call. A simple, current website makes a small business look as established as it is.',
    ],
    ideas: [
      { title: 'Farm and ranch', body: 'For orchards, farm stands and ranches: what you sell, when, and how to buy or pick up.' },
      { title: 'Rural service area', body: 'If you drive to customers, list the towns and roads you cover, from Florence to Pueblo West.' },
      { title: 'Simple and current', body: 'A small site with your services, photos and phone number, kept up to date every month.' },
    ],
    nearby: ['florence-co', 'canon-city-co', 'pueblo-co', 'colorado-springs-co'],
  },
  {
    slug: 'fairplay-co',
    name: 'Fairplay',
    county: 'Park County',
    region: 'Southern Colorado',
    intro: [
      'Fairplay is the Park County seat, a mountain town in the South Park basin at nearly 10,000 feet. It began as a gold mining camp, and the South Park City museum preserves that history.',
      'Ranching, tourism and travelers on US 285 and Highway 9 keep local businesses going, and many customers are passing through on their way to the mountains or the ski areas.',
    ],
    ideas: [
      { title: 'Catch the travelers', body: 'Hours, location and what you offer, easy to read on a phone from a car on US 285.' },
      { title: 'Seasons and weather', body: 'Winter closures and summer hours, updated the same week you text me.' },
      { title: 'Wide service area', body: 'If you cover Alma, Jefferson, Hartsel or the rest of Park County, list it on your site.' },
    ],
    nearby: ['woodland-park-co', 'colorado-springs-co', 'castle-rock-co'],
  },
  {
    slug: 'palmer-lake-co',
    name: 'Palmer Lake',
    county: 'El Paso County',
    region: 'Pikes Peak',
    intro: [
      'Palmer Lake is a small town tucked against the foothills just north of Monument, at the top of the Palmer Divide. Every winter since the 1930s, a lighted star on the mountainside above town has been visible for miles.',
      'Hikers head up to the Palmer Lake reservoirs, and cyclists and runners use the Santa Fe Trail that runs through town. Local businesses serve residents and these weekend visitors alike.',
    ],
    military:
      'Palmer Lake is part of the Tri-Lakes area with Monument, a short drive north of the U.S. Air Force Academy, and home to many Academy staff, active-duty families and retirees.',
    ideas: [
      { title: 'Trail traffic', body: 'For cafes, bike shops and outfitters: hours and what you offer, readable on a phone at the trailhead.' },
      { title: 'Tri-Lakes coverage', body: 'If you also serve Monument, Woodmoor and Larkspur, list those areas so customers there find you.' },
      { title: 'Small-town events', body: 'Seasonal events and holiday hours, posted the same week you text me.' },
    ],
    nearby: ['monument-co', 'colorado-springs-co', 'castle-rock-co'],
  },
  {
    slug: 'florence-co',
    name: 'Florence',
    county: 'Fremont County',
    region: 'Southern Colorado',
    intro: [
      'Florence is a small city in Fremont County between Cañon City and Pueblo. Its historic Main Street is lined with antique shops, galleries and cafes, and the town promotes itself as the Antique Capital of Colorado.',
      'It grew up around coal mining and one of the earliest oil fields in the West. Today the federal prison complex just south of town is a major employer alongside the shops downtown.',
    ],
    ideas: [
      { title: 'Antique and gallery shoppers', body: 'Hours, what you carry and photos of the shop, so visitors can plan a Main Street day before they arrive.' },
      { title: 'Shift-friendly hours', body: 'Many locals work shifts. Clear hours and a simple request form help them reach you on their schedule.' },
      { title: 'Fremont County reach', body: 'If you also serve Cañon City, Penrose and Rockvale, list those towns on your site.' },
    ],
    nearby: ['canon-city-co', 'penrose-co', 'pueblo-co'],
  },
  {
    slug: 'cripple-creek-co',
    name: 'Cripple Creek',
    county: 'Teller County',
    region: 'Pikes Peak',
    intro: [
      'Cripple Creek is the Teller County seat, a historic gold mining town at about 9,500 feet on the back side of Pikes Peak. Its 1890s gold rush made it one of the richest mining districts in the country, and a large gold mine still operates between Cripple Creek and Victor.',
      'Since 1991 the town has also allowed limited-stakes casinos, and visitors come for the casinos, the Mollie Kathleen Gold Mine tour, the narrow gauge railroad and the historic Bennett Avenue.',
    ],
    ideas: [
      { title: 'For day-trippers', body: 'Visitors drive up from Colorado Springs for the day. Hours, location and what makes you worth the stop, readable on a phone.' },
      { title: 'Lodging and tours', body: 'For inns, guides and attractions: a booking link or request form on every page, with seasonal hours.' },
      { title: 'High-country trades', body: 'For contractors and services covering Teller County: the towns you reach, from Victor to Divide and Woodland Park.' },
    ],
    nearby: ['woodland-park-co', 'colorado-springs-co', 'manitou-springs-co'],
  },
  {
    slug: 'castle-pines-co',
    name: 'Castle Pines',
    county: 'Douglas County',
    region: 'Denver Metro',
    intro: [
      'Castle Pines sits on I-25 between Lone Tree and Castle Rock. The city incorporated in 2008 as Castle Pines North and later shortened its name, and it borders the gated Village at Castle Pines, home of the Castle Pines Golf Club, which hosted a PGA Tour event for two decades.',
      'New neighborhoods in The Canyons on the east side are growing fast, and families moving in look for nearly every local service at once.',
    ],
    ideas: [
      { title: 'Two communities, one search', body: 'Customers search for both the city and the Village. Your site can name both, along with Castle Rock and Lone Tree.' },
      { title: 'Home services for new builds', body: 'For landscapers, window coverings, fencing and cleaners: a gallery of finished work and a quick quote form.' },
      { title: 'Polished and professional', body: 'For financial advisors, health providers and consultants: a clean, credible site that matches the neighborhood.' },
    ],
    nearby: ['castle-rock-co', 'lone-tree-co', 'highlands-ranch-co', 'parker-co'],
  },
  {
    slug: 'littleton-co',
    name: 'Littleton',
    county: 'Arapahoe, Douglas and Jefferson Counties',
    region: 'Denver Metro',
    intro: [
      'Littleton is the Arapahoe County seat, a southwest suburb of Denver with a historic Main Street that still feels like a small town. Two light rail stations, Hudson Gardens and the South Platte River trail bring people downtown and along the river.',
      'Many residents and businesses use a Littleton address even when they sit outside the city limits, so customers searching "Littleton" can mean anywhere from the river to the foothills.',
    ],
    ideas: [
      { title: 'Main Street shops and restaurants', body: 'Hours, menus, events and parking near the downtown light rail stop, kept current every month.' },
      { title: 'Say which Littleton', body: 'If you serve Ken Caryl, Columbine or Highlands Ranch too, name those areas so customers know you come to them.' },
      { title: 'Family services', body: 'For dentists, tutors, pediatric clinics and coaches: services, how to book and what to expect at the first visit.' },
    ],
    nearby: ['englewood-co', 'highlands-ranch-co', 'centennial-co', 'lakewood-co'],
  },
  {
    slug: 'englewood-co',
    name: 'Englewood',
    county: 'Arapahoe County',
    region: 'Denver Metro',
    intro: [
      'Englewood borders Denver to the south, with a busy stretch of South Broadway lined with local shops, bars and restaurants, and CityCenter Englewood around its light rail station.',
      'It is also a medical hub: Swedish Medical Center and Craig Hospital, known for spinal cord and brain injury rehabilitation, are both here, along with the clinics and offices that grow up around them.',
    ],
    ideas: [
      { title: 'South Broadway foot traffic', body: 'For shops, bars and restaurants on Broadway: hours, what is on this week and how to find you.' },
      { title: 'Near the hospitals', body: 'For clinics, therapists and medical suppliers: services, insurance notes and directions from the medical campus.' },
      { title: 'City-adjacent', body: 'Many Englewood businesses also serve south Denver, Sheridan and Littleton. Your site can list them.' },
    ],
    nearby: ['denver-co', 'littleton-co', 'centennial-co', 'aurora-co'],
  },
  {
    slug: 'thornton-co',
    name: 'Thornton',
    county: 'Adams County',
    region: 'Denver Metro',
    intro: [
      'Thornton is one of the larger cities in the north metro, stretching along I-25 from the edge of Denver toward the Weld County line. It started as a planned suburb in the 1950s and has kept growing north ever since.',
      'The N Line commuter train now links Thornton to downtown Denver, and new neighborhoods on the north side bring in families who need nearly every local service at once.',
    ],
    ideas: [
      { title: 'New neighborhoods', body: 'For landscapers, fencing, window coverings and cleaners: real photos of your work and a quick quote form for new homeowners.' },
      { title: 'North metro coverage', body: 'If you also serve Northglenn, Westminster, Brighton or Commerce City, list them so customers there find you.' },
      { title: 'Family services', body: 'For dentists, daycares, tutors and youth sports: hours, ages served and how to sign up, easy to find on a phone.' },
    ],
    nearby: ['westminster-co', 'broomfield-co', 'denver-co', 'arvada-co'],
  },
  {
    slug: 'boulder-co',
    name: 'Boulder',
    county: 'Boulder County',
    region: 'Northern Colorado',
    intro: [
      'Boulder is the Boulder County seat, set against the Flatirons and home to the University of Colorado Boulder, the Pearl Street Mall and federal research labs including NIST, NOAA and the National Center for Atmospheric Research.',
      'It is known for startups, natural and organic food brands and outdoor companies. Customers here research carefully before they buy, and your website is often where that research starts.',
    ],
    ideas: [
      { title: 'Pearl Street and downtown', body: 'For shops, galleries and restaurants: hours, menus and events, with photos that match the care you put into the place.' },
      { title: 'Explain what makes you different', body: 'Sourcing, materials, certifications and process, laid out clearly for customers who read before they buy.' },
      { title: 'Students and visitors', body: 'Move-in season, graduation weekends and summer visitors: seasonal hours and offers, updated when you text me.' },
    ],
    nearby: ['longmont-co', 'broomfield-co', 'westminster-co'],
  },
]

// Other Colorado cities served (remote service covers the whole state). No page yet; the weekly
// improvement job adds pages for these over time, moving each one into `cities` above.
export const plannedCities = [
  'Golden', 'Evergreen', 'Commerce City', 'Brighton', 'Erie', 'Windsor', 'Grand Junction', 'Durango',
]

export const getCity = (slug: string) => cities.find((c) => c.slug === slug)
