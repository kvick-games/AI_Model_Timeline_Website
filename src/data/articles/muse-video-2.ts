import type {ModelArticle} from '../types';

export const article: ModelArticle = {
  slug: 'muse-video-2',
  release: {
    companyId: 'meta-ai',
    productLineId: 'meta-muse-video',
    name: 'Muse Video 2',
    date: '2026-12-16',
  },
  logo: {
    modelLabel: 'Muse Video 2',
    modelMark: 'generic',
  },
  eyebrow: 'Meta video generation with synchronized audio',
  title: 'Muse Video 2 brought clips up to 30 seconds with synchronized audio to Muse',
  dek: 'Meta introduced Muse Video 2 on December 16, 2026 alongside Muse Image 2 as one of its most capable models for creating and editing video. It generates individual clips up to 30 seconds long with audio synchronized to what is happening on screen, and costs $0.08 per second through the Meta API.',
  summary:
    'Muse Video 2 generates video from a prompt and can use images, video, or audio as references. In Muse, users can extend a clip with new footage that carries forward the motion, lighting, and audio, and use image or video references to keep characters and style consistent across scenes.',
  impact:
    'Muse Video 2 is the first video card on Meta’s Muse lines, on a new Muse video product line beside the Muse Spark language models. It was released the same day as Muse Image 2.',
  facts: [
    {label: 'Provider', value: 'Meta'},
    {label: 'Release date', value: 'December 16, 2026'},
    {label: 'Primary domain', value: 'Video generation and editing'},
    {label: 'Clip length', value: 'Up to 30 seconds'},
    {label: 'Audio', value: 'Synchronized to what is happening on screen'},
    {label: 'References', value: 'Images, video, or audio'},
    {label: 'API pricing', value: '$0.08 per second (input and output video)'},
    {label: 'Availability', value: 'Muse, the Meta Model API, and Muse Code'},
  ],
  sections: [
    {
      heading: 'What shipped',
      body: [
        'Meta’s December 16, 2026 newsroom post says Muse Video 2 can generate individual clips up to 30 seconds long, with audio synchronized to what is happening on screen. For a longer story, Muse can turn a single request into a video by creating clips for multiple scenes and putting them together.',
        'With Muse Video 2, users can extend a clip in Muse, generating new footage that carries forward the motion, lighting, and audio. When asking Muse for a new scene, users can give it an image or video as a reference to help keep the same characters and style. Meta’s research blog describes generation from a prompt using images, video, or audio as references.',
      ],
    },
    {
      heading: 'Availability',
      body: [
        'Muse Video 2 powers video creation in Muse, and developers can use it through the Meta Model API and Muse Code. Meta’s research blog lists Muse Video 2 at $0.08 per second for input and output video.',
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
