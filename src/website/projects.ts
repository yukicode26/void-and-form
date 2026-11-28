import { photographs, type Photo } from './photography';

export const categories = ['All', 'Residential', 'Interiors', 'Commercial'] as const;
export type Category = (typeof categories)[number];

export type Project = Photo & {
  slug: string;
  title: string;
  category: Exclude<Category, 'All'>;
  location: string;
  year: string;
  summary: string;
  idea: string;
  approach: string;
  materials: string;
};

export const projects: Project[] = [
  {
    slug: 'stone-house', title: 'Stone House', category: 'Residential',
    location: 'Warrandyte', year: '2026', ...photographs.mass,
    summary: 'A home imagined as a composition of solid walls, deep openings and hard light.',
    idea: 'How can a home have the presence of a sculpture? This fictional brief explores the weight of stone, the depth of a threshold and the sharp edge where light meets shadow.',
    approach: 'The proposed plan arranges living spaces around a series of thick walls. Recessed glazing and a sheltered court would bring daylight into the home without losing its sense of enclosure. The reference photograph is a material study, not a photograph of the proposed house.',
    materials: 'Cut stone, raw concrete, deep shadow.',
  },
  {
    slug: 'timber-fold', title: 'Timber Fold', category: 'Interiors',
    location: 'Collingwood', year: '2026', ...photographs.stair,
    summary: 'An interior study in movement, warm timber and borrowed light.',
    idea: 'A stair can be more than a route between floors. This fictional interior brief asks how one continuous surface could bring people together around a shared space.',
    approach: 'The concept pairs a curved timber stair with open landings and a bright central void. Places to pause would sit beside the route, keeping movement and conversation close.',
    materials: 'Pale timber, white plaster, clear glass.',
  },
  {
    slug: 'public-threshold', title: 'Public Threshold', category: 'Commercial',
    location: 'Carlton', year: '2026', ...photographs.colonnade,
    summary: 'A sheltered meeting place between the building and the city.',
    idea: 'Where does a public building begin? This fictional commercial study considers the space before the front door: a place to wait, meet and find a moment of shade.',
    approach: 'A repeated line of columns would frame a covered walk. The concept leaves the ground level open and legible, with clear entrances and a direct, step-free route.',
    materials: 'Exposed concrete, stone paving, recessed glass.',
  },
  {
    slug: 'still-room', title: 'Still Room', category: 'Interiors',
    location: 'Northcote', year: '2026', ...photographs.lightwell,
    summary: 'An interior shaped by the passage of light across concrete.',
    idea: 'This fictional interior brief treats light as a building material. A deep opening and a high strip of daylight would give a simple room a changing sense of depth.',
    approach: 'The concept holds the plan clear and gives one wall to the sun. Heavy surfaces would frame the bright opening, making the room feel both grounded and open. The reference image explores this relationship; it is not a completed interior by the studio.',
    materials: 'Concrete planes, dark recesses, direct light.',
  },
];
