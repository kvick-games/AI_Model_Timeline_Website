import type {ModelArticle} from '../types';

export const article: ModelArticle = {
  slug: 'seedance-2-6',
  release: {
    companyId: 'bytedance-seedance',
    productLineId: 'seedance-video',
    name: 'Seedance 2.6',
    date: '2026-12-18',
  },
  logo: {
    modelLabel: 'Seedance 2.6',
    modelMark: 'generic',
  },
  eyebrow: 'Multimodal reference video generation, editing, and extension',
  title: 'Seedance 2.6 became publicly available on BytePlus ModelArk and in Dreamina',
  dek: 'ByteDance’s Dreamina-Seedance-2.6 became publicly available on December 18, 2026, on the BytePlus ModelArk API with online trials, and in Dreamina. It generates videos up to 30 seconds long in a single request.',
  summary:
    'Seedance 2.6 supports text-to-video, first-frame and first-last-frame video generation, and video generation, editing, and extension with omni reference assets, including image, video, and audio references.',
  impact:
    'Seedance 2.6 is the next Seedance video card after Seedance 2.0 on the ByteDance line. It continues the family’s move toward director-style control through mixed references, editing, and extension.',
  facts: [
    {label: 'Provider', value: 'ByteDance'},
    {label: 'Model name', value: 'Dreamina-Seedance-2.6'},
    {label: 'Public availability', value: 'December 18, 2026'},
    {label: 'Model family', value: 'Seedance'},
    {label: 'Capabilities', value: 'Text-to-video; first-frame and first-last-frame generation; omni-reference generation, editing, and extension'},
    {label: 'Reference inputs', value: 'Image, video, and audio references'},
    {label: 'Output length', value: 'Up to 30 seconds in a single request'},
    {label: 'Availability', value: 'BytePlus ModelArk API with online trials, and Dreamina'},
  ],
  sections: [
    {
      heading: 'What shipped',
      body: [
        'BytePlus ModelArk’s Dreamina-Seedance-2.6 and 2.5 series tutorial, updated December 18, 2026, says Dreamina-Seedance-2.6 “is now publicly available and supports online trials and API calls.” It lists text-to-video, first-frame and first-last-frame video generation, and video generation, editing, and extension with omni reference assets, with videos up to 30 seconds long in a single request.',
        'Omni reference tasks take image, video, and audio references, and the tutorial splits them by prompt intent into reference-to-video, video editing, and video extension. For editing, it says the source video must be 4 to 30 seconds long.',
      ],
    },
    {
      heading: 'Where it sits in the Seedance line',
      body: [
        'Seedance 2.6 follows Seedance 2.0, which introduced unified multimodal audio-video generation with references, editing, and continuation. Seedance 2.6 carries that control further with omni-reference generation, editing, and extension, and longer single-request videos.',
      ],
    },
  ],
  sources: [
    {
      label: 'BytePlus ModelArk: Dreamina-Seedance-2.6 and 2.5 series tutorial',
      url: 'https://ai.byteplus.com/ark/region:ap-southeast-1/docs/seedance-2-5-and-2-6',
    },
  ],
};
