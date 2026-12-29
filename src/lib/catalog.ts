// Published demo data for PetLuvs Ask. The website and the MCP tools read the same lists, so a
// visitor and the model see the same services, parks, playdates and answers.

export const CATEGORIES = ['grooming', 'training', 'sitting', 'veterinary', 'walking'] as const;
export type Category = (typeof CATEGORIES)[number];

export type Service = {
  id: string;
  name: string;
  category: Category;
  city: string;
  neighborhood: string;
  priceFromUsd: number;
  hours: string;
  phone: string;
  summary: string;
  pets: string[];
};

export type Park = {
  id: string;
  name: string;
  city: string;
  neighborhood: string;
  fenced: boolean;
  hours: string;
  notes: string;
};

export type Playdate = {
  id: string;
  title: string;
  parkId: string;
  when: string;
  size: 'small' | 'medium' | 'large' | 'any';
  notes: string;
};

export type Faq = {
  id: string;
  question: string;
  answer: string;
  tags: string[];
};

export const SERVICES: Service[] = [
  {
    id: 'svc-paws-polish',
    name: 'Paws & Polish Grooming',
    category: 'grooming',
    city: 'Dallas',
    neighborhood: 'Deep Ellum',
    priceFromUsd: 45,
    hours: 'Tue–Sat 9:00–18:00',
    phone: '214-555-0142',
    summary: 'Bath, brush and nail trim for dogs and cats. Same-week slots on weekdays.',
    pets: ['dog', 'cat'],
  },
  {
    id: 'svc-oak-cliff-train',
    name: 'Oak Cliff Kind Trainers',
    category: 'training',
    city: 'Dallas',
    neighborhood: 'Oak Cliff',
    priceFromUsd: 70,
    hours: 'Mon–Fri 8:00–19:00',
    phone: '214-555-0198',
    summary: 'Puppy manners and leash walking. First session includes a home visit.',
    pets: ['dog'],
  },
  {
    id: 'svc-lakewood-sit',
    name: 'Lakewood Stay & Play',
    category: 'sitting',
    city: 'Dallas',
    neighborhood: 'Lakewood',
    priceFromUsd: 35,
    hours: 'Daily 7:00–21:00',
    phone: '214-555-0110',
    summary: 'Drop-in visits and overnight sitting. Photo updates after each visit.',
    pets: ['dog', 'cat'],
  },
  {
    id: 'svc-uptown-vet',
    name: 'Uptown Neighborhood Vet',
    category: 'veterinary',
    city: 'Dallas',
    neighborhood: 'Uptown',
    priceFromUsd: 60,
    hours: 'Mon–Sat 8:00–20:00',
    phone: '214-555-0166',
    summary: 'Wellness exams, vaccines and urgent visits. Cats and dogs welcome.',
    pets: ['dog', 'cat'],
  },
  {
    id: 'svc-bishop-walks',
    name: 'Bishop Arts Dog Walks',
    category: 'walking',
    city: 'Dallas',
    neighborhood: 'Bishop Arts',
    priceFromUsd: 22,
    hours: 'Daily 6:30–19:30',
    phone: '214-555-0177',
    summary: '30 or 60 minute walks. Group walks available for social dogs.',
    pets: ['dog'],
  },
  {
    id: 'svc-plano-groom',
    name: 'Plano Soft Coat Studio',
    category: 'grooming',
    city: 'Plano',
    neighborhood: 'Downtown Plano',
    priceFromUsd: 50,
    hours: 'Wed–Sun 10:00–17:00',
    phone: '972-555-0133',
    summary: 'Quiet grooming room for anxious pets. Cats booked on Thursday mornings.',
    pets: ['dog', 'cat'],
  },
];

export const PARKS: Park[] = [
  {
    id: 'park-browder',
    name: 'Browder Street Dog Park',
    city: 'Dallas',
    neighborhood: 'Downtown',
    fenced: true,
    hours: 'Daily 6:00–22:00',
    notes: 'Separate small-dog area. Water fountain near the gate.',
  },
  {
    id: 'park-white-rock',
    name: 'White Rock Paw Loop',
    city: 'Dallas',
    neighborhood: 'Lakewood',
    fenced: false,
    hours: 'Daily sunrise–sunset',
    notes: 'Leash required on the trail. Best for calm morning walks.',
  },
  {
    id: 'park-kiest',
    name: 'Kiest Park Dog Run',
    city: 'Dallas',
    neighborhood: 'Oak Cliff',
    fenced: true,
    hours: 'Daily 7:00–21:00',
    notes: 'Shaded benches and a rinse station. Busy after 17:00.',
  },
];

export const PLAYDATES: Playdate[] = [
  {
    id: 'pd-saturday-small',
    title: 'Small-dog Saturday meetup',
    parkId: 'park-browder',
    when: 'Saturday 10:00',
    size: 'small',
    notes: 'Dogs under 25 lb. Bring water and waste bags.',
  },
  {
    id: 'pd-sunday-social',
    title: 'Sunday social walk',
    parkId: 'park-white-rock',
    when: 'Sunday 8:30',
    size: 'any',
    notes: 'Leashed group walk around the lake loop. All friendly dogs welcome.',
  },
  {
    id: 'pd-weekday-puppies',
    title: 'Weekday puppy hour',
    parkId: 'park-kiest',
    when: 'Wednesday 17:30',
    size: 'medium',
    notes: 'Puppies 4–12 months. Owners stay in the fenced run.',
  },
];

export const FAQS: Faq[] = [
  {
    id: 'faq-own-ai',
    question: 'Who pays for the AI answers?',
    answer: 'Each answer runs on the visitor\'s own ChatGPT, Claude, Gemini or OpenRouter account through TensorPass. PetLuvs Ask holds no provider key and pays nothing per answer.',
    tags: ['ai', 'billing', 'tensorpass'],
  },
  {
    id: 'faq-book',
    question: 'Can I book a service from this site?',
    answer: 'This demo lists services and hours. Booking stays in the PetLuvs mobile app. Call the provider if you need a slot today.',
    tags: ['booking', 'services'],
  },
  {
    id: 'faq-playdate',
    question: 'What should I bring to a playdate?',
    answer: 'Bring water, waste bags and a leash. Keep vaccinations current. Leave if your dog is stressed or the park is overcrowded.',
    tags: ['playdate', 'parks'],
  },
  {
    id: 'faq-phone',
    question: 'How do I use this site on a phone?',
    answer: 'Open the site in Safari or Chrome, tap Ask PetLuvs, then connect with the TensorPass app. On a computer, use the AI Wallet browser extension.',
    tags: ['phone', 'wallet', 'tensorpass'],
  },
];

function matchesQuery(haystack: string, query?: string) {
  if (!query) {
    return true;
  }
  return haystack.toLowerCase().includes(query.trim().toLowerCase());
}

export function listCategories() {
  return CATEGORIES.map((category) => ({
    category,
    serviceCount: SERVICES.filter((service) => service.category === category).length,
  }));
}

export function searchServices({
  query,
  category,
  city,
  maxPriceUsd,
}: {
  query?: string;
  category?: Category;
  city?: string;
  maxPriceUsd?: number;
}) {
  return SERVICES.filter((service) => {
    const text = `${service.name} ${service.summary} ${service.neighborhood} ${service.pets.join(' ')}`;
    return matchesQuery(text, query)
      && (!category || service.category === category)
      && (!city || service.city.toLowerCase() === city.trim().toLowerCase())
      && (maxPriceUsd === undefined || service.priceFromUsd <= maxPriceUsd);
  });
}

export function getService(id: string) {
  return SERVICES.find((service) => service.id === id) ?? null;
}

export function searchParks({ query, city, fenced }: { query?: string; city?: string; fenced?: boolean }) {
  return PARKS.filter((park) => {
    const text = `${park.name} ${park.neighborhood} ${park.notes}`;
    return matchesQuery(text, query)
      && (!city || park.city.toLowerCase() === city.trim().toLowerCase())
      && (fenced === undefined || park.fenced === fenced);
  });
}

export function listPlaydates({ size }: { size?: Playdate['size'] } = {}) {
  return PLAYDATES.filter((playdate) => !size || playdate.size === size || playdate.size === 'any').map((playdate) => ({
    ...playdate,
    park: PARKS.find((park) => park.id === playdate.parkId)?.name ?? playdate.parkId,
  }));
}

export function searchFaqs(query?: string) {
  return FAQS.filter((faq) => matchesQuery(`${faq.question} ${faq.answer} ${faq.tags.join(' ')}`, query));
}
