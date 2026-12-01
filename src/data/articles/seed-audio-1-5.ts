import type {ModelArticle} from '../types';

export const article: ModelArticle = {
  slug: 'seed-audio-1-5',
  release: {
    companyId: 'bytedance-seedance',
    productLineId: 'seed-audio',
    name: 'Seed Audio 1.5',
    date: '2026-11-30',
  },
  logo: {
    modelLabel: 'Seed Audio 1.5',
    modelMark: 'generic',
  },
  eyebrow: 'Professional production audio creation model',
  title: 'Seed Audio 1.5 added video references, multi-track stems, and six-minute generations',
  dek: 'ByteDance Seed launched Seed Audio 1.5 on November 30, 2026 as its next-generation audio creation model for professional production, adding video references, flexible multi-track separation, and up to six minutes of audio per generation.',
  summary:
    'Seed Audio 1.5 can generate a complete soundtrack from text, audio, and video references, including up to six audio clips in a single request, and supports video dubbing in 30+ languages. It can output voices, sound effects, and ambience as separate tracks, with further separation by speaker or sound category. A single generation can run up to six minutes, and timestamp controls now cover music, sound effects, and ambience as well as dialogue. The model is available on Dreamina and other platforms.',
  impact:
    'This is the first major follow-up in the Seed Audio line after the July 20, 2026 Seed Audio 1.0 launch. It records the shift from full-scene generation toward production workflows that need visual alignment, stem-level editing, and longer, more tightly timed output.',
  facts: [
    {label: 'Provider', value: 'ByteDance Seed'},
    {label: 'Release date', value: 'November 30, 2026'},
    {label: 'Model family', value: 'Seed Audio'},
    {label: 'Inputs', value: 'Text, audio, and video references, individually or combined; up to six audio clips per request'},
    {label: 'Output length', value: 'Up to six minutes per generation, extended from two minutes in Seed Audio 1.0'},
    {label: 'Timing control', value: 'Timestamps for dialogue, music, sound effects, and ambience'},
    {label: 'Post-production', value: 'Multi-track separation of voices, sound effects, and ambience, including by speaker or sound category'},
    {label: 'Video dubbing', value: '30+ languages'},
    {label: 'Availability', value: 'Dreamina and other platforms'},
  ],
  sections: [
    {
      heading: 'What shipped',
      body: [
        'ByteDance Seed’s November 30, 2026 launch post introduces Seed Audio 1.5 as a next-generation audio creation model designed for professional production in film, advertising, audiobooks, and podcasts. The post highlights three upgrades: generation from text, audio, and video references; flexible multi-track separation for post-production; and longer generations with broader timestamp control.',
        'Seed Audio 1.5 can generate dialogue, sound effects, and music directly from a reference video, and creators can supply up to six audio clips in a single request. A prompt-optimization Skill can expand a simple text prompt with instructions for performance, music, ambience, sound effects, and timing while preserving dialogue and explicit requirements. The model also supports video dubbing in 30+ languages, adapting translated lines and pauses to the original speaking intervals.',
      ],
    },
    {
      heading: 'Longer generations and production control',
      body: [
        'A single generation can now run up to six minutes, extended from two minutes in Seed Audio 1.0. Timestamp controls, which in 1.0 applied to dialogue, now cover music, sound effects, and ambience as well, so creators can place lines, transients, evolving ambience, and musical passages on a shared timeline.',
        'For post-production, Seed Audio 1.5 can output voices, sound effects, and ambience as separate tracks, with further separation by character or sound type, or in requested combinations such as voices plus effects. ByteDance says the model is now available on Dreamina and other platforms.',
      ],
    },
  ],
  sources: [
    {
      label: 'ByteDance Seed: Introducing Seed Audio 1.5',
      url: 'https://seed.bytedance.com/en/blog/introducing-seed-audio-1-5-audio-creation-for-professional-production',
    },
    {
      label: 'ByteDance Seed: Seed Audio 1.5 product page',
      url: 'https://seed.bytedance.com/en/seedaudio1_5',
    },
  ],
};
