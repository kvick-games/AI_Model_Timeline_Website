import type {ModelArticle} from '../types';

export const article: ModelArticle = {
  slug: 'flux-3-1-image',
  release: {
    companyId: 'black-forest-labs',
    productLineId: 'flux-image',
    name: 'FLUX 3.1 Image',
    date: '2026-12-03',
  },
  logo: {
    modelLabel: 'FLUX 3.1 Image',
    modelMark: 'generic',
  },
  eyebrow: 'Fast frontier image generation and editing',
  title: 'FLUX 3.1 Image arrived as BFL’s fastest frontier image model',
  dek: 'Black Forest Labs released FLUX 3.1 Image on December 3, 2026, calling it the fastest frontier image model in the world. It generates and edits images from 1 MP in about 3 seconds to 16 MP (4K) in under 15 seconds, and is available in Image Studio and the BFL API.',
  summary:
    'FLUX 3.1 Image is a generation and editing model with fast and quality API modes priced at $0.015 and $0.030 per 1 MP image. Black Forest Labs says third-party Elo rankings move it up 14 places from FLUX 3 Image and put it above Nano Banana 2.1. The launch post highlights mask-based editing, multi-reference consistency, and text rendering and editing.',
  impact:
    'This is the first FLUX 3.1 card on the public timeline, following FLUX 3 Image on the Black Forest Labs image line. It records a speed-focused follow-up that BFL positions ahead of Nano Banana 2.1, rather than a new model family.',
  facts: [
    {label: 'Provider', value: 'Black Forest Labs'},
    {label: 'Release date', value: 'December 3, 2026'},
    {label: 'Model family', value: 'FLUX 3.1'},
    {label: 'Primary domain', value: 'Image generation and editing'},
    {label: 'Speed', value: 'About 3 seconds at 1 MP; under 15 seconds at 16 MP (4K)'},
    {label: 'Rankings', value: 'Moves up 14 places from FLUX 3 Image in third-party Elo rankings, and scores above Nano Banana 2.1'},
    {label: 'API modes', value: 'Fast at $0.015 and quality at $0.030 per 1 MP image'},
    {label: 'Editing', value: 'Mask-based editing, multi-reference consistency, and text rendering and editing'},
    {label: 'Availability', value: 'Image Studio and the BFL API'},
  ],
  sections: [
    {
      heading: 'What shipped',
      body: [
        'Black Forest Labs’ December 3, 2026 launch post introduces FLUX 3.1 Image as “the fastest frontier image model in the world.” It generates and edits images, from 1 MP in about 3 seconds to 16 MP (4K) in under 15 seconds.',
        'Developers can choose fast or quality API modes, priced at $0.015 and $0.030 per 1 MP image. The post highlights mask-based editing, multi-reference consistency, and text rendering and editing. FLUX 3.1 Image is available today in Image Studio and through the BFL API.',
      ],
    },
    {
      heading: 'How BFL positions it',
      body: [
        'In third-party Elo rankings, Black Forest Labs says FLUX 3.1 Image moves up 14 places from FLUX 3 Image and scores above Nano Banana 2.1. Those figures are first-party launch claims about third-party rankings, not independently reproduced here.',
      ],
    },
  ],
  sources: [
    {
      label: 'Black Forest Labs: Introducing FLUX 3.1 Image',
      url: 'https://bfl.ai/blog/flux-3-1',
    },
  ],
};
