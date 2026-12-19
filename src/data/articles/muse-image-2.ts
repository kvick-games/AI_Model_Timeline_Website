import type {ModelArticle} from '../types';

export const article: ModelArticle = {
  slug: 'muse-image-2',
  release: {
    companyId: 'meta-ai',
    productLineId: 'meta-muse-image',
    name: 'Muse Image 2',
    date: '2026-12-16',
  },
  logo: {
    modelLabel: 'Muse Image 2',
    modelMark: 'generic',
  },
  eyebrow: 'Meta image generation and editing',
  title: 'Muse Image 2 upgraded image generation and editing across Meta’s apps',
  dek: 'Meta introduced Muse Image 2 on December 16, 2026 alongside Muse Video 2 as one of its most capable models for creating and editing images. It is available in Muse and Meta AI, and developers can use it through the Meta Model API at $0.01 per image.',
  summary:
    'Muse Image 2 powers new and improved image generation and editing in Muse and Meta AI, creating portraits, products, posters, places, and illustrations with improved realism.',
  impact:
    'Muse Image 2 is the first image card on Meta’s Muse lines, on a new Muse image product line beside the Muse Spark language models. It was released the same day as Muse Video 2.',
  facts: [
    {label: 'Provider', value: 'Meta'},
    {label: 'Release date', value: 'December 16, 2026'},
    {label: 'Primary domain', value: 'Image generation and editing'},
    {label: 'API pricing', value: '$0.01 per image'},
    {label: 'Availability', value: 'Muse, Meta AI, the Meta Model API, and Muse Code'},
  ],
  sections: [
    {
      heading: 'What shipped',
      body: [
        'Meta’s December 16, 2026 newsroom post introduces new ways to create with Muse, powered by Muse Video 2 and Muse Image 2, described as Meta’s most capable models for creating and editing video and images. Image generation and editing are new and improved in Muse and Meta AI, powered by Muse Image 2, with portraits, products, posters, places, and illustrations created with improved realism.',
        'Meta’s research blog lists Muse Image 2 at $0.01 per image through the API. Developers can use Muse Image 2 through the Meta Model API and Muse Code.',
      ],
    },
  ],
  sources: [
    {
      label: 'Meta AI Research: Introducing Muse Video 2 and Muse Image 2',
      url: 'https://research.meta.ai/blog/muse-video2-and-image2',
    },
    {
      label: 'Meta Newsroom: Tell Your Story With New Muse Image and Video Features',
      url: 'https://about.fb.com/news/2026/12/introducing-muse-image-2-muse-video-2-new-ai-features/',
    },
  ],
};
