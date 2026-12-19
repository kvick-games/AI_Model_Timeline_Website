import type {ModelArticle} from '../types';

export const article: ModelArticle = {
  slug: 'lyria-4',
  release: {
    companyId: 'google',
    productLineId: 'google-lyria',
    name: 'Lyria 4',
    date: '2026-12-15',
  },
  logo: {
    modelLabel: 'Lyria 4',
    modelMark: 'generic',
  },
  eyebrow: 'Music generation and co-production',
  title: 'Lyria 4 moved Google’s music generation toward studio co-production',
  dek: 'Google DeepMind introduced Lyria 4 on December 15, 2026 as its newest music model, designed to work like a collaborator in the studio. It is rolling out in Google Flow Music, the Gemini API, Google AI Studio, and the Gemini app.',
  summary:
    'Lyria 4 plans a song before it generates, builds around a user’s own recordings, and lets users change a single section or instrument while keeping everything that already works. It supports audio references, section and stem editing, genre swaps, lyric translation, and tracks up to five minutes long, rendered in 48kHz audio.',
  impact:
    'Lyria 4 is the first Lyria card on the timeline, on a new Google Lyria music line in the audio-generation class. It marks Google DeepMind’s music models moving from prompt-to-clip generation toward editing and collaboration.',
  facts: [
    {label: 'Provider', value: 'Google DeepMind'},
    {label: 'Release date', value: 'December 15, 2026'},
    {label: 'Primary domain', value: 'Music generation, editing, and co-production'},
    {label: 'Track length', value: '45 seconds up to five minutes'},
    {label: 'Audio quality', value: '48kHz'},
    {label: 'Editing', value: 'Section editing, prompt-controlled stem editing, genre swaps, and covers'},
    {label: 'References', value: 'Uploaded stems, hummed melodies, style clips, and voice recordings (varies by product)'},
    {label: 'Availability', value: 'Flow Music, AI Studio, the Gemini API, and early preview in the Gemini app for eligible Ultra subscribers'},
    {label: 'Provenance', value: 'Imperceptible SynthID audio watermark'},
  ],
  sections: [
    {
      heading: 'What shipped',
      body: [
        'Google’s December 15, 2026 announcement introduces Lyria 4 as its newest music model, built to work like a collaborator in the studio. Before generating audio, Lyria 4 maps out a structured, timestamped song plan defining BPM, instrumentation, transitions, and lyrics for every section, for tracks from 45 seconds up to five minutes.',
        'With audio references, users can upload a single stem and layer new instruments or vocals around it, or generate a full track anchored to that clip. Section editing reworks a specific window while keeping the rest of the song unchanged, stem editing extracts, swaps, or re-orchestrates instruments, and genre flips move an entire track into a new style. Lyric translation works across languages including English, Spanish, French, Italian, Portuguese, and Japanese.',
      ],
    },
    {
      heading: 'Availability',
      body: [
        'Starting December 15, Lyria 4 is rolling out in Google Flow Music, the Gemini API, Google AI Studio, and the Gemini app for eligible Google AI Ultra subscribers, with broader access and feature availability coming. In the Gemini app it is an early preview. It is also in private preview in Gemini for business via the API, and is rolling out now in YouTube Shorts through Dream Track.',
      ],
    },
  ],
  sources: [
    {
      label: 'Google: Lyria 4 – Evolving music generation into co-production',
      url: 'https://blog.google/innovation-and-ai/models-and-research/google-deepmind/lyria-4/',
    },
  ],
};
