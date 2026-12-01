import type {ModelArticle} from '../types';

export const article: ModelArticle = {
  slug: 'seed-audio-1-0',
  release: {
    companyId: 'bytedance-seedance',
    productLineId: 'seed-audio',
    name: 'Seed Audio 1.0',
    date: '2026-07-20',
  },
  logo: {
    modelLabel: 'Seed Audio 1.0',
    modelMark: 'generic',
  },
  eyebrow: 'Unified full-scene audio creation model',
  title: 'Seed Audio 1.0 moved ByteDance from speech models into full-scene audio creation',
  dek: 'ByteDance Seed launched Seed Audio 1.0 on July 20, 2026 as a unified audio creation model that generates speech, sound effects, ambience, and other scene-level audio in one framework, with dialogue timing control and availability through BytePlus.',
  summary:
    'Seed Audio 1.0 treats a sound scene, rather than isolated clips, as the unit of generation. A language model structures creative intent into scene-level controls, and a diffusion-based acoustic generator produces the audio. The model can generate up to two minutes in a single pass with continuation, supports prompt-level dialogue timing at 100 ms intervals, and generates audio in 20+ languages.',
  impact:
    'This is the first Seed Audio card on the public timeline. It records ByteDance Seed’s move from speech-only work into a dedicated audio-creation line, dated from the official July 20, 2026 launch post rather than later third-party mentions.',
  facts: [
    {label: 'Provider', value: 'ByteDance Seed'},
    {label: 'Release date', value: 'July 20, 2026'},
    {label: 'Model family', value: 'Seed Audio'},
    {label: 'Architecture', value: 'Unified generation framework: language model for scene-level controls plus a diffusion-based acoustic generator'},
    {label: 'Output', value: 'Speech, sound effects, ambience, and other scene-level audio; up to two minutes per generation, with continuation'},
    {label: 'Timing control', value: 'Prompt-level dialogue timing at 100 ms intervals'},
    {label: 'Languages', value: '20+ languages, including Chinese, English, Japanese, Korean, Spanish, Indonesian, German, French, Thai, and Vietnamese'},
    {label: 'Availability', value: 'BytePlus'},
  ],
  sections: [
    {
      heading: 'What shipped',
      body: [
        'ByteDance Seed’s July 20, 2026 launch post introduces Seed Audio 1.0 as an audio creation model built around the scene as the unit of generation. Given a prompt, the model can produce coordinated audio with character performance, timing, background texture, and sound design shaped together, rather than assembling isolated speech, effects, and ambience clips.',
        'Creators can shape a voice from a text description, an authorized reference sample, or both, without training a separate model for each speaker. For longer content, Seed Audio 1.0 can generate up to two minutes of audio in a single pass and supports further continuation. Prompt-level timing control for character dialogue is available at 100 ms intervals, which ByteDance says is useful for video dubbing, re-voicing, advertising, and scripted audio.',
      ],
    },
    {
      heading: 'How the model is built and where it ships',
      body: [
        'The official post describes a unified generation framework: a language model helps structure creative intent into scene-level controls, while a diffusion-based acoustic generator produces the final audio in a high-fidelity latent space. That design is meant to model speech, sound effects, ambience, and other elements as parts of the same scene.',
        'Seed Audio 1.0 supports audio generation across 20+ languages, including Chinese, English, Japanese, Korean, Spanish, Indonesian, German, French, Thai, and Vietnamese, and can adapt a character voice across languages while preserving timbre and performance style. The model launched through BytePlus. The official product page is seed.bytedance.com/en/seedaudio1_0.',
      ],
    },
  ],
  sources: [
    {
      label: 'ByteDance Seed: Introducing the Seed Audio 1.0 audio creation model',
      url: 'https://seed.bytedance.com/en/blog/from-speech-to-audio-creation-introducing-the-seed-audio-1-0-audio-creation-model',
    },
    {
      label: 'ByteDance Seed: Seed Audio 1.0 product page',
      url: 'https://seed.bytedance.com/en/seedaudio1_0',
    },
  ],
};
