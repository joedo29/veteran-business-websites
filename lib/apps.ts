// Joe's own apps, shown on /apps. Facts come from each app's page on soldiertomillionaire.com
// (details, support and privacy live there). Screenshots and icons are Joe's, copied from that site into
// public/images/apps/<slug>/. Keep the status honest: only Pocket QR, Lights Out and Habit Muster are on the App Store so far.

export type AppShot = { src: string; alt: string; w: number; h: number }

export type App = {
  slug: string
  name: string
  theme: 'pip' | 'qr' | 'night' | 'muster' | 'habit' | 'scan' | 'tool' | 'photo' | 'plant'
  tagline: string
  description: string
  meta: string[] // audience, platforms, price
  status: 'available' | 'coming'
  appStoreUrl?: string
  detailsUrl: string
  category: string // schema.org applicationCategory
  os: string
  features: string[]
  stage: AppShot[] // three screens fanned out at the top of the section (middle one in front)
  more: AppShot[] // the rest, in the swipeable rail
}

const shot = (slug: string, file: string, alt: string, h = 1564): AppShot => ({ src: `/images/apps/${slug}/${file}`, alt, w: 720, h })

export const apps: App[] = [
  {
    slug: 'money-muster',
    name: 'Money Muster',
    theme: 'muster',
    tagline: 'Know where every dollar goes.',
    description:
      'A free tracker for your income, spending, budgets and net worth. Your entries stay on your iPhone, and the app never connects to your bank.',
    meta: ['For everyone', 'iPhone', 'Free'],
    status: 'coming',
    detailsUrl: 'https://www.soldiertomillionaire.com/apps/money-muster',
    category: 'FinanceApplication',
    os: 'iOS',
    features: [
      'Shows what is left after spending, for the month or the year',
      'Adds an expense, income or investment in a few taps',
      'Monthly budgets, with a bar that turns gold as you get close to the limit',
      'Tracks what you own, what you owe and your net worth, month by month',
      'Adds up your subscriptions and can remind you 3 days before each charge',
      'Locks with Face ID, hides your amounts in public, and exports to PDF or a spreadsheet',
    ],
    stage: [
      shot('money-muster', '3.jpg', 'Money Muster dashboard with spending by category', 1565),
      shot('money-muster', '1.jpg', 'Money Muster home screen: what is left after spending this month', 1565),
      shot('money-muster', '6.jpg', 'Money Muster freedom goal estimate for reaching a net worth goal', 1565),
    ],
    more: [
      shot('money-muster', '2.jpg', 'Money Muster adding an expense with a number pad', 1565),
      shot('money-muster', '4.jpg', 'Money Muster monthly budgets by category', 1565),
      shot('money-muster', '5.jpg', 'Money Muster assets, debt and net worth chart', 1565),
      shot('money-muster', '7.jpg', 'Money Muster monthly summary for the year', 1565),
    ],
  },
  {
    slug: 'habit-muster',
    name: 'Habit Muster',
    theme: 'habit',
    tagline: 'Show up every day. Watch the streak grow.',
    description:
      'Check in on your habits with one tap, see your streaks, and get reminders at the times you pick.',
    meta: ['For everyone', 'iPhone', 'Free'],
    status: 'available',
    appStoreUrl: 'https://apps.apple.com/app/id6854162694',
    detailsUrl: 'https://www.soldiertomillionaire.com/apps/habit-muster',
    category: 'HealthApplication',
    os: 'iOS',
    features: [
      'Lists today\u2019s habits on one screen, with one tap to check in and one to undo',
      'Works for habits you do every day, on certain days, or a number of times a week',
      'Counts your streaks. Days off never break one, and neither does flying to another time zone',
      'Starter habits to pick from, such as drinking water, walking, reading and saving money',
      'Reminds you at the times you set, and stays quiet once you\u2019ve checked in',
      'Home Screen widgets that check in without opening the app, and it works without the internet',
    ],
    stage: [
      shot('habit-muster', '6.jpg', 'Habit Muster progress screen with check-ins for the last 7 days and streaks', 1558),
      shot('habit-muster', '1.jpg', 'Habit Muster today screen: one of three habits done, with streaks', 1558),
      shot('habit-muster', '2.jpg', 'Habit Muster habit detail with a 54-day streak and a calendar', 1558),
    ],
    more: [
      shot('habit-muster', '3.jpg', 'Habit Muster Home Screen widget for checking in', 1558),
      shot('habit-muster', '4.jpg', 'Habit Muster adding a new habit from the starter habits', 1558),
      shot('habit-muster', '5.jpg', 'Habit Muster choosing a drawn icon for a habit', 1558),
      shot('habit-muster', '7.jpg', 'Habit Muster list of habits with schedules and reminder times', 1558),
    ],
  },
  {
    slug: 'scan-muster',
    name: 'Scan Muster',
    theme: 'scan',
    tagline: 'Paper in. Searchable PDFs out.',
    description:
      'Scan paper into PDFs, sign them, and find them later by the words inside. They stay on your iPhone.',
    meta: ['For everyone', 'iPhone', 'Free'],
    status: 'coming',
    detailsUrl: 'https://www.soldiertomillionaire.com/apps/scan-muster',
    category: 'BusinessApplication',
    os: 'iOS',
    features: [
      'Scans several pages in a row. The camera finds the edges and takes each picture by itself',
      'Signs with your finger or a typed name, and saves as many signatures as you need',
      'Finds a document by its name or by the words printed on it',
      'Sorts documents into colored folders, and lets you copy the text from a page',
      'Shares a PDF in one tap, or prints it or saves it to Files',
      'Can lock with Face ID, and works without the internet',
    ],
    stage: [
      shot('scan-muster', '2.jpg', 'Scan Muster signing a lease agreement with a saved signature', 1558),
      shot('scan-muster', '1.jpg', 'Scan Muster documents library with scanned pages and folders', 1558),
      shot('scan-muster', '3.jpg', 'Scan Muster search finding a receipt by the word warranty', 1558),
    ],
    more: [
      shot('scan-muster', '4.jpg', 'Scan Muster colored folders for home, receipts and recipes', 1558),
      shot('scan-muster', '5.jpg', 'Scan Muster viewing a scanned lease with share, sign and text tools', 1558),
      shot('scan-muster', '6.jpg', 'Scan Muster copying the text found on a scanned page', 1558),
      shot('scan-muster', '7.jpg', 'Scan Muster saved signatures', 1558),
    ],
  },
  {
    slug: 'tool-muster',
    name: 'Tool Muster',
    theme: 'tool',
    tagline: 'Measure it. Figure it. Keep it with the job.',
    description:
      'A free toolbox for building and fixing things. Level, measure, work out materials, and keep it all with the job.',
    meta: ['For everyone', 'iPhone', 'Free'],
    status: 'coming',
    detailsUrl: 'https://www.soldiertomillionaire.com/apps/tool-muster',
    category: 'UtilitiesApplication',
    os: 'iOS',
    features: [
      'Level, angle finder, protractor, on-screen ruler and compass',
      'AR tape that estimates length, height and area through the camera',
      'Calculator for feet, inches and fractions, with a history you can reuse',
      'Material calculators for concrete, drywall, paint, flooring, decks, roofing, stairs and more',
      'Jobs that keep measurements, photos you can draw on, notes and hours together',
      'Material lists to send as text or PDF, and it works without the internet',
    ],
    stage: [
      shot('tool-muster', '3.jpg', 'Tool Muster level reading 0.4 degrees', 1565),
      shot('tool-muster', '1.jpg', 'Tool Muster home screen with level, angle finder, AR tape and ruler', 1565),
      shot('tool-muster', '2.jpg', 'Tool Muster concrete calculator showing cubic yards and bags', 1565),
    ],
    more: [
      shot('tool-muster', '5.jpg', 'Tool Muster angle finder with roof pitch and grade', 1565),
      shot('tool-muster', '4.jpg', 'Tool Muster sound level estimate with a hearing protection warning', 1565),
      shot('tool-muster', '6.jpg', 'Tool Muster favorites in dark mode: AR tape, length calculator, jobs and paint', 1565),
    ],
  },
  {
    slug: 'photo-muster',
    name: 'Photo Muster',
    theme: 'photo',
    tagline: 'Free up space. Keep what matters.',
    description:
      'Find the extra copies in your photo library, swipe through the rest, and free up space. You confirm everything before it is deleted.',
    meta: ['For everyone', 'iPhone', 'Free'],
    status: 'coming',
    detailsUrl: 'https://www.soldiertomillionaire.com/apps/photo-muster',
    category: 'UtilitiesApplication',
    os: 'iOS',
    features: [
      'Finds exact duplicates and very similar photos, and suggests the best one to keep',
      'Lists screenshots, screen recordings, blurry photos and your largest videos, each with its size',
      'Reviews a month at a time: swipe left to mark, right to keep, and undo any choice',
      'Quick Clean gathers extra copies and old screenshots in one place. It only marks them',
      'Deletes nothing until you confirm, and then your iPhone asks once more',
      'Deleted items go to Recently Deleted in Photos, where you can bring them back for about 30 days',
    ],
    stage: [
      shot('photo-muster', '3.jpg', 'Photo Muster review screen: swipe left to mark, right to keep', 1558),
      shot('photo-muster', '1.jpg', 'Photo Muster storage screen with space freed and photo library size', 1558),
      shot('photo-muster', '2.jpg', 'Photo Muster swiping through December photos with mark and keep buttons', 1558),
    ],
    more: [
      shot('photo-muster', '4.jpg', 'Photo Muster similar photos grouped with the best one suggested', 1558),
      shot('photo-muster', '5.jpg', 'Photo Muster Quick Clean choosing extra copies and old screenshots', 1558),
      shot('photo-muster', '6.jpg', 'Photo Muster marked items ready to free up 301.3 MB', 1558),
    ],
  },
  {
    slug: 'plant-muster',
    name: 'Plant Muster',
    theme: 'plant',
    tagline: 'Snap a plant. Start your journal.',
    description:
      'Take a photo of a plant, see what it is likely to be, and keep a journal of the plants you find.',
    meta: ['For everyone', 'iPhone', 'Free'],
    status: 'coming',
    detailsUrl: 'https://www.soldiertomillionaire.com/apps/plant-muster',
    category: 'LifestyleApplication',
    os: 'iOS',
    features: [
      'Suggests up to three plants for each photo, with common and scientific names and how sure the match is',
      'Calls a weak match weak, so you know when it is only a guess',
      'Keeps every photo in a journal by month, with your own notes and search',
      'Light, water and soil notes for about 290 common plants, from the North Carolina State University plant guide',
      'Reminds you to water, feed, turn or repot your plants on the days you pick',
      'Asks before any photo is sent to be identified. The journal, notes and reminders work without the internet',
    ],
    stage: [
      shot('plant-muster', '1.jpg', 'Plant Muster identify screen with take photo and choose photo buttons', 1565),
      shot('plant-muster', '2.jpg', 'Plant Muster match result: Swiss cheese plant, 91 percent, strong match', 1565),
      shot('plant-muster', '3.jpg', 'Plant Muster my plants with a watering reminder for today', 1565),
    ],
    more: [
      shot('plant-muster', '4.jpg', 'Plant Muster care notes for light, water, soil and temperature', 1565),
      shot('plant-muster', '5.jpg', 'Plant Muster journal of plant photos by month', 1565),
      shot('plant-muster', '6.jpg', 'Plant Muster tips for taking a photo that can be identified', 1565),
      shot('plant-muster', '7.jpg', 'Plant Muster before you send screen explaining what leaves the iPhone', 1565),
      shot('plant-muster', '8.jpg', 'Plant Muster identify screen in dark mode', 1565),
    ],
  },
  {
    slug: 'hello-pip',
    name: 'Hello Pip',
    theme: 'pip',
    tagline: 'Learning that feels like play.',
    description:
      'A learning app for toddlers. Pip, a friendly shark in a red wagon, teaches animals, letters, colors, numbers and shapes, and reads short stories out loud.',
    meta: ['Ages 2 to 3', 'iPhone, iPad and Mac', 'Free'],
    status: 'coming',
    detailsUrl: 'https://www.soldiertomillionaire.com/apps/hello-pip',
    category: 'EducationalApplication',
    os: 'iOS, iPadOS, macOS',
    features: [
      '44 animals, the letters A to Z, the numbers 1 to 10, 10 colors and 10 shapes',
      'Small games in every lesson: feed the animals, pop bubbles, match, count, paint and trace',
      'No timers, scores or losing, and a new mix of games every time',
      'Ten picture-book stories that Pip reads aloud',
      'Pip says every word out loud, so your child does not need to read',
      'Works without the internet, and parents can record lessons in their own voice',
    ],
    stage: [
      shot('hello-pip', 'v16-1.jpg', 'Hello Pip letters lesson: learn the letters from A to Z'),
      shot('hello-pip', 'v16-4.jpg', 'Hello Pip animals lesson with a cartoon elephant: meet 44 cute animals'),
      shot('hello-pip', 'v16-2.jpg', 'Hello Pip story screen with three bears: listen to ten little stories'),
    ],
    more: [
      shot('hello-pip', 'v16-3.jpg', 'Hello Pip shadow matching game: learn by playing little games'),
      shot('hello-pip', 'v16-5.jpg', 'Hello Pip savanna map of animal lessons'),
      shot('hello-pip', 'v16-6.jpg', 'Hello Pip colors lesson'),
      shot('hello-pip', 'v16-7.jpg', 'Hello Pip numbers lesson: count from one to ten'),
      shot('hello-pip', 'v16-8.jpg', 'Hello Pip shapes lesson with a triangle'),
      shot('hello-pip', 'v16-9.jpg', 'Hello Pip bookshelf of picture-book stories'),
    ],
  },
  {
    slug: 'pocket-qr',
    name: 'Pocket QR',
    theme: 'qr',
    tagline: 'QR signs for your business. Safer scanning for everyone.',
    description:
      'Make QR code signs with your logo and colors, print them, and scan codes knowing where each link goes.',
    meta: ['For everyone', 'iPhone', 'Free'],
    status: 'available',
    appStoreUrl: 'https://apps.apple.com/app/id6851747167',
    detailsUrl: 'https://www.soldiertomillionaire.com/apps/pocket-qr',
    category: 'UtilitiesApplication',
    os: 'iOS',
    features: [
      'Signs to print for Wi-Fi, menus, reviews and payments',
      'Seven sign styles, with your business name, logo and colors',
      'Print a full page, a table card that folds to stand up, or a sheet of stickers',
      'Shows the full web address and asks before opening any link',
      'Warns about common tricks, like misspelled big-brand names and shortened links',
      'Searchable history, favorites and a Home Screen widget that opens the scanner',
    ],
    stage: [
      shot('pocket-qr', 'v12-1.jpg', 'Pocket QR Wi-Fi sign editor with logo and color choices'),
      shot('pocket-qr', 'v11-5.jpg', 'Pocket QR scanning a QR code sign: scan QR codes and barcodes'),
      shot('pocket-qr', 'v11-6.jpg', 'Pocket QR warning about a suspicious link before opening it'),
    ],
    more: [
      shot('pocket-qr', 'v12-3.jpg', 'Pocket QR menu sign printed as a folding table card'),
      shot('pocket-qr', 'v12-2.jpg', 'Pocket QR review sign with style choices'),
      shot('pocket-qr', 'v12-4.jpg', 'Pocket QR saved signs and codes'),
      shot('pocket-qr', 'v11-7.jpg', 'Pocket QR scan history with favorites'),
    ],
  },
  {
    slug: 'lights-out',
    name: 'Lights Out',
    theme: 'night',
    tagline: 'Fall asleep. Wake up. Focus.',
    description:
      'Steady sounds to fall asleep to, an alarm to wake up to, and a focus timer for the daytime.',
    meta: ['For everyone', 'iPhone', 'Free'],
    status: 'available',
    appStoreUrl: 'https://apps.apple.com/app/id6853344668',
    detailsUrl: 'https://www.soldiertomillionaire.com/apps/lights-out',
    category: 'LifestyleApplication',
    os: 'iOS',
    features: [
      '16 sounds, from white, pink and brown noise to rain, ocean, a fan and a train',
      'Mix up to three sounds, each with its own volume',
      'One tap starts your night: your mix, a sleep timer, the alarm and a dim clock',
      'Wakes you with bells, a harp or birdsong, even on silent (iOS 26 or later)',
      '20, 45 and 90 minute naps that end with the alarm',
      'A focus timer with the countdown on your Lock Screen, and no internet needed',
    ],
    stage: [
      shot('lights-out', '1.jpg', 'Lights Out bedtime screen: start bedtime with one tap', 1558),
      shot('lights-out', '4.jpg', 'Lights Out now playing the Rainy Night mix with sleep timer', 1558),
      shot('lights-out', '2.jpg', 'Lights Out sounds library: noise, rain and water', 1558),
    ],
    more: [
      shot('lights-out', '3.jpg', 'Lights Out night screen with a dim clock on black', 1558),
      shot('lights-out', '6.jpg', 'Lights Out saved mixes and starter mixes', 1558),
      shot('lights-out', '5.jpg', 'Lights Out Home Screen widget playing a mix', 1558),
      shot('lights-out', '7.jpg', 'Lights Out focus timer on the Lock Screen', 1558),
    ],
  },
]
