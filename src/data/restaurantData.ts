import { MenuItem, RestaurantConfig, ReviewItem, StoryBeat } from '../types/restaurant';

export const RESTAURANT_IMAGES = {
  hero: '/src/assets/images/hero_woodfire_dining_1793184664470.jpg',
  hearth: '/src/assets/images/hearth_woodfire_oven_1793184664963.jpg',
  interior: '/src/assets/images/interior_dining_room_1793184666108.jpg',
  octopus: '/src/assets/images/dish_charred_octopus_1793184666588.jpg',
  pasta: '/src/assets/images/dish_mushroom_tagliatelle_1793184667423.jpg',
  burrata: '/src/assets/images/dish_burrata_tomatoes_1793184667119.jpg',
};

export const RESTAURANT_CONFIG: RestaurantConfig = {
  name: 'Ember & Oak',
  tagline: 'Wood-Fired Mediterranean Kitchen',
  cuisine: 'Modern Mediterranean with Pacific Northwest Bounty',
  address: '14 Hearth Lane',
  cityStateZip: 'Example City, OR 97205',
  neighborhood: 'Pearl District Hearth Corridor',
  phone: '(555) 014-0286',
  email: 'hello@emberandoak.example',
  rating: 4.8,
  reviewCount: 320,
  hours: {
    weekday: 'Mon–Thu: 4:00 pm – 9:00 pm',
    weekend: 'Fri–Sat: 4:00 pm – 10:00 pm',
    sunday: 'Sunday: 4:00 pm – 8:00 pm',
  },
  socialLinks: {
    instagram: 'https://instagram.com/emberandoak',
    facebook: 'https://facebook.com/emberandoak',
  },
};

export const STORY_BEATS: StoryBeat[] = [
  {
    id: 'ingredients',
    number: '01',
    title: 'Grown nearby',
    kicker: 'Our Soils & Sea',
    description:
      'Produce from small local family farms, wild-foraged chanterelles from the Cascades, and cold-pressed extra virgin olive oil pressed within hours of harvest.',
    image: RESTAURANT_IMAGES.burrata,
    quote: 'Respect the crop first; the flame only reveals what the soil built.',
  },
  {
    id: 'live-fire',
    number: '02',
    title: 'Cooked over oak',
    kicker: 'The Wood Hearth',
    description:
      'Live fire, slow patience, crisp edges, and wood-smoke depth. Our hearth burns seasoned Pacific white oak, imparting a gentle ember perfume rather than heavy soot.',
    image: RESTAURANT_IMAGES.hearth,
    quote: 'Tending coals is an art of patience. When the embers turn red, the cook begins.',
  },
  {
    id: 'shared-table',
    number: '03',
    title: 'Made to share',
    kicker: 'Gathering Culture',
    description:
      'Family recipes with room to wander. Placed in the center of broad oak tables so everyone reaches across, breaks bread, and pours another glass of wine.',
    image: RESTAURANT_IMAGES.interior,
    quote: 'The finest conversations start with an empty plate passed across the timber.',
  },
];

export const SIGNATURE_DISHES: MenuItem[] = [
  {
    id: 'sig-octopus',
    name: 'Charred octopus',
    category: 'starters',
    price: 19,
    description: 'White bean purée, fresh parsley, wood-grilled Meyer lemon, and a subtle smoked chili heat.',
    tags: ['Kitchen favorite', 'Spicy'],
    allergens: ['Mollusks', 'Legumes'],
    pairing: 'Etna Bianco DOC (Carricante), Sicily 2023',
    image: RESTAURANT_IMAGES.octopus,
    isHouseFavorite: true,
  },
  {
    id: 'sig-burrata',
    name: 'Burrata & late tomatoes',
    category: 'starters',
    price: 17,
    description: 'Heirloom stone fruit, torn garden basil, hearth-grilled sourdough, and 12-year aged balsamic.',
    tags: ['Vegetarian'],
    allergens: ['Dairy', 'Gluten (Sourdough)'],
    pairing: 'Vermentino di Sardegna, Sardinia 2023',
    image: RESTAURANT_IMAGES.burrata,
    isHouseFavorite: true,
  },
  {
    id: 'sig-pasta',
    name: 'Wild mushroom pasta',
    category: 'mains',
    price: 24,
    description: 'Hand-cut tagliatelle ribbons, roasted Pacific chanterelles, thyme butter, and aged pecorino.',
    tags: ['Vegetarian'],
    allergens: ['Dairy', 'Gluten', 'Eggs'],
    pairing: 'Nebbiolo d’Alba, Piedmont 2021',
    image: RESTAURANT_IMAGES.pasta,
    isHouseFavorite: true,
  },
];

export const FULL_MENU: MenuItem[] = [
  // Starters
  {
    id: 'm-sourdough',
    name: 'Wood-fired sourdough',
    category: 'starters',
    price: 8,
    description: 'Whipped cultured butter, rosemary blossom, and smoked Maldon sea salt.',
    tags: ['Vegetarian'],
    allergens: ['Gluten', 'Dairy'],
    pairing: 'House Vermouth Spritz',
  },
  {
    id: 'm-burrata',
    name: 'Burrata & late tomatoes',
    category: 'starters',
    price: 17,
    description: 'Stone fruit, sweet garden basil, grilled sourdough slice, dense balsamic.',
    tags: ['Vegetarian'],
    allergens: ['Dairy', 'Gluten'],
    pairing: 'Assyrtiko, Santorini',
  },
  {
    id: 'm-octopus',
    name: 'Charred octopus',
    category: 'starters',
    price: 19,
    description: 'Cannellini white bean purée, flat-leaf parsley, grilled lemon wheel, Aleppo chili.',
    tags: ['Spicy', 'Kitchen favorite'],
    allergens: ['Mollusks'],
    pairing: 'Greek White or Dry Rosé',
  },
  {
    id: 'm-artichokes',
    name: 'Crispy artichokes',
    category: 'starters',
    price: 14,
    description: 'Meyer lemon aioli, sharp shaved pecorino, wild mountain oregano, sea salt.',
    tags: ['Vegetarian'],
    allergens: ['Eggs', 'Dairy'],
    pairing: 'Prosecco Superiore DOCG',
  },
  {
    id: 'm-skordalia',
    name: 'Garlic skordalia & warm pita',
    category: 'starters',
    price: 11,
    description: 'Almond and crushed potato spread, roasted garlic oil, warm wood-fired flatbread.',
    tags: ['Vegan'],
    allergens: ['Tree Nuts (Almond)', 'Gluten'],
  },

  // Mains
  {
    id: 'm-chicken',
    name: 'Oak-roasted chicken',
    category: 'mains',
    price: 29,
    description: 'Half bird with crackling crisp skin, charred preserved lemon, and roasted rosemary jus.',
    tags: ['Kitchen favorite'],
    allergens: [],
    pairing: 'Frappato, Sicily 2022',
  },
  {
    id: 'm-pasta-main',
    name: 'Wild mushroom tagliatelle',
    category: 'mains',
    price: 24,
    description: 'Hand-cut pasta, roasted chanterelles, mountain thyme, aged pecorino shavings.',
    tags: ['Vegetarian'],
    allergens: ['Gluten', 'Dairy', 'Eggs'],
    pairing: 'Chianti Classico Riserva',
  },
  {
    id: 'm-branzino',
    name: 'Wood-grilled branzino',
    category: 'mains',
    price: 32,
    description: 'Shaved fennel bulb, castelvetrano green olives, charred citrus, and wild herb salsa verde.',
    tags: ['Kitchen favorite'],
    allergens: ['Fish'],
    pairing: 'Gavi di Gavi DOCG',
  },
  {
    id: 'm-eggplant',
    name: 'Smoky hearth eggplant',
    category: 'mains',
    price: 22,
    description: 'Warm spiced chickpeas, whipped sesame tahini, ruby pomegranate seeds, fresh mint.',
    tags: ['Vegetarian', 'Vegan', 'Spicy'],
    allergens: ['Sesame'],
    pairing: 'Syrah / Grenache blend',
  },
  {
    id: 'm-lamb-chops',
    name: 'Hearth ember lamb chops',
    category: 'mains',
    price: 36,
    description: 'Marinated in wild oregano and garlic, grilled over white oak with charred shallots and fig reduction.',
    tags: ['Kitchen favorite'],
    allergens: [],
    pairing: 'Rioja Reserva, Spain',
  },

  // Desserts
  {
    id: 'd-cake',
    name: 'Olive oil cake',
    category: 'desserts',
    price: 12,
    description: 'Blood orange citrus curd, whipped vanilla crème fraîche, toasted Sicilian pistachio.',
    tags: ['Vegetarian'],
    allergens: ['Dairy', 'Eggs', 'Gluten', 'Tree Nuts (Pistachio)'],
  },
  {
    id: 'd-budino',
    name: 'Dark chocolate budino',
    category: 'desserts',
    price: 13,
    description: '70% Valrhona dark chocolate, smoked Maldon sea salt, espresso cream, roasted hazelnut crunch.',
    tags: ['Vegetarian'],
    allergens: ['Dairy', 'Tree Nuts (Hazelnut)'],
  },
  {
    id: 'd-sorbet',
    name: 'Seasonal market sorbet',
    category: 'desserts',
    price: 9,
    description: 'Two scoops made in-house daily from regional ripe berries and orchard fruit.',
    tags: ['Vegan'],
    allergens: [],
  },
  {
    id: 'd-fig-tart',
    name: 'Warm black mission fig tart',
    category: 'desserts',
    price: 14,
    description: 'Flaky pastry crust, honey-roasted figs, rosemary thyme syrup, and sheep’s milk gelato.',
    tags: ['Vegetarian'],
    allergens: ['Gluten', 'Dairy'],
  },

  // Drinks
  {
    id: 'dr-spritz',
    name: 'House vermouth spritz',
    category: 'drinks',
    price: 15,
    description: 'Artisanal bitter orange vermouth, dry sparkling wine, Mediterranean rosemary, soda splash.',
    tags: ['Aperitivo'],
  },
  {
    id: 'dr-shrub',
    name: 'Blood orange shrub',
    category: 'drinks',
    price: 9,
    description: 'Fresh citrus reduction, garden rosemary, sparkling soda bubbles. Zero proof.',
    tags: ['Zero-Proof', 'Vegan'],
  },
  {
    id: 'dr-wine-pour',
    name: 'Seasonal wine pour',
    category: 'drinks',
    price: 16,
    description: 'Rotating biodynamic natural pour from volcanic Mediterranean soils. Ask our sommelier.',
    tags: ['Natural Wine'],
  },
  {
    id: 'dr-espresso',
    name: 'Double espresso & amaretti',
    category: 'drinks',
    price: 5,
    description: 'Single-origin roast from our neighborhood roaster, served with crisp almond biscotto.',
    tags: ['Coffee'],
  },
  {
    id: 'dr-negroni',
    name: 'Oak-aged hearth negroni',
    category: 'drinks',
    price: 17,
    description: 'Botanical gin, sweet vermouth, Campari rested in charred oak barrels with orange peel.',
    tags: ['Cocktail'],
  },
];

export const GALLERY_ITEMS = [
  {
    id: 'g-1',
    title: 'Room for one more',
    subtitle: 'Banquettes bathed in evening firelight',
    category: 'Atmosphere',
    image: RESTAURANT_IMAGES.interior,
  },
  {
    id: 'g-2',
    title: 'Our favorite kind of heat',
    subtitle: 'Red-hot coals and white oak smoke',
    category: 'Kitchen',
    image: RESTAURANT_IMAGES.hearth,
  },
  {
    id: 'g-3',
    title: 'Charred, bright, and made to share',
    subtitle: 'Wood-grilled octopus with lemon & herbs',
    category: 'Plates',
    image: RESTAURANT_IMAGES.octopus,
  },
  {
    id: 'g-4',
    title: 'Handmade in the pasta room',
    subtitle: 'Rolled daily with farm-fresh egg yolks',
    category: 'Craft',
    image: RESTAURANT_IMAGES.pasta,
  },
  {
    id: 'g-5',
    title: 'Late summer on a plate',
    subtitle: 'Creamy burrata and heirloom vine tomatoes',
    category: 'Seasonal',
    image: RESTAURANT_IMAGES.burrata,
  },
  {
    id: 'g-6',
    title: 'A table worth staying for',
    subtitle: 'Wine poured and plates in the middle',
    category: 'Experience',
    image: RESTAURANT_IMAGES.hero,
  },
];

export const REVIEWS: ReviewItem[] = [
  {
    id: 'rev-1',
    quote: 'The chicken had that perfect crackle, and we almost ordered a second dessert.',
    author: 'Alex R.',
    location: 'Sample guest note',
    rating: 5,
  },
  {
    id: 'rev-2',
    quote: 'Thoughtful food without the fuss. It already feels like our neighborhood place.',
    author: 'Jamie L.',
    location: 'Sample guest note',
    rating: 5,
  },
  {
    id: 'rev-3',
    quote: 'Come hungry, order for the middle, and let the evening take its time.',
    author: 'Morgan T.',
    location: 'Sample guest note',
    rating: 5,
  },
];

export const CONCIERGE_FAQS = [
  {
    triggers: ['menu', 'food', 'dishes', 'starters', 'mains', 'pasta', 'octopus'],
    title: 'Exploring the Menu',
    answer:
      'Our kitchen centers on seasonal Mediterranean dishes cooked over white oak. Highlights include our Charred Octopus ($19), Wild Mushroom Tagliatelle ($24), and Oak-Roasted Chicken ($29). Everything is crafted for sharing in the middle of the table.',
    actionLabel: 'View Full Menu',
    actionTarget: '#menu',
  },
  {
    triggers: ['allergy', 'allergies', 'dietary', 'celiac', 'gluten', 'dairy', 'vegan', 'vegetarian', 'nuts'],
    title: 'Dietary & Allergies',
    answer:
      'We welcome dietary preferences and mark Vegetarian, Vegan, and Spicy dishes clearly. Please note our kitchen utilizes open flour, nuts, dairy, and shellfish. Cross-contact is minimized with care, but please inform your server upon seating so our chefs can curate for you.',
    actionLabel: 'See Dietary Options',
    actionTarget: '#menu',
  },
  {
    triggers: ['hours', 'location', 'address', 'directions', 'open', 'parking', 'where'],
    title: 'Hours & Location',
    answer:
      'Find us at 14 Hearth Lane, Example City, OR 97205. We are open Monday–Thursday 4–9 pm, Friday–Saturday 4–10 pm, and Sunday 4–8 pm. Street parking and an adjacent covered garage on Hearth Lane are available.',
    actionLabel: 'View Location & Map',
    actionTarget: '#visit',
  },
  {
    triggers: ['reserve', 'reservation', 'table', 'booking', 'party', 'seat'],
    title: 'Reservations & Seating',
    answer:
      'We accept online reservation requests for parties up to 6 guests. Choose between Hearthside, Main Dining, Oak Booth, or Chef’s Counter. For gatherings of 7 or more, please call our host directly at (555) 014-0286.',
    actionLabel: 'Book a Table',
    actionTarget: '#reservations',
  },
  {
    triggers: ['wine', 'drink', 'cocktail', 'spritz', 'corkage'],
    title: 'Wines & Corkage',
    answer:
      'Our wine cellar highlights small-producer, low-intervention European and Pacific Northwest labels with volcanic and coastal origins. Corkage is $30 per 750ml bottle (up to two bottles), waived for each bottle purchased from our list.',
    actionLabel: 'Explore Drinks Menu',
    actionTarget: '#menu',
  },
  {
    triggers: ['dress', 'code', 'vibe', 'kids', 'private'],
    title: 'Atmosphere & Dress Code',
    answer:
      'We embrace casual elegance — warm, relaxed, and comfortable. Come as you are, whether for a spontaneous aperitivo at the hearth counter or a celebratory multi-course supper.',
    actionLabel: 'About the Experience',
    actionTarget: '#story',
  },
];
