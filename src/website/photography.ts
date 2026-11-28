export type Photo = {
  image: string;
  width: number;
  height: number;
  alt: string;
  photographer: string;
  source: string;
};

export const photographs = {
  monument: {
    image: 'monument', width: 1800, height: 2400,
    alt: 'A massive angular concrete building seen from below against a black sky, with deep shadows in its central recess.',
    photographer: 'Aram Ramazyan', source: 'https://unsplash.com/photos/kHG5d5g8Dvo',
  },
  mass: {
    image: 'mass', width: 1800, height: 1350,
    alt: 'Heavy concrete beams cast sharp diagonal shadows across a stone-faced building.',
    photographer: 'Aram Ramazyan', source: 'https://unsplash.com/photos/xiDKBSSRzt8',
  },
  lightwell: {
    image: 'lightwell', width: 1800, height: 1200,
    alt: 'Diagonal strips of daylight fall across raw concrete walls and a deep, dark opening.',
    photographer: 'Johnny Ho', source: 'https://unsplash.com/photos/r0ygFqpjFro',
  },
  stair: {
    image: 'stair', width: 1800, height: 2700,
    alt: 'Curving timber stairs rise through a bright interior beneath a glazed roof.',
    photographer: 'Emil Widlund', source: 'https://unsplash.com/photos/IlCHR6Pb5KY',
  },
  colonnade: {
    image: 'colonnade', width: 1800, height: 2700,
    alt: 'Tall concrete columns frame a sheltered walkway beside a glass-fronted building.',
    photographer: 'Jonathan Lim', source: 'https://unsplash.com/photos/VQbpgDEstfU',
  },
} satisfies Record<string, Photo>;
