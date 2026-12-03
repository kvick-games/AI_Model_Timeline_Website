import type {ModelArticle} from '../types';

export const article: ModelArticle = {
  slug: 'gemini-4-live',
  release: {
    companyId: 'google',
    productLineId: 'google-voice',
    name: 'Gemini 4 Live',
    date: '2026-12-02',
  },
  logo: {
    modelLabel: 'Gemini 4 Live',
    modelMark: 'gemini',
  },
  eyebrow: 'Real-time native audio model',
  title: 'Gemini 4 Live cut first-audio latency to 0.39 seconds and added high thinking',
  dek: 'Google announced Gemini 4 Live on December 2, 2026 as its next real-time native audio model, cutting time to first audio to 0.39 seconds—over 3x faster than Gemini 3.8 Live—and adding an optional high thinking level, custom voice replication, and proactive video.',
  summary:
    'Gemini 4 Live is a real-time voice and audio model built for faster, more natural conversations. Google reports a 79.6% Tau Voice v2 score, up from 65.1% on Gemini 3.8 Live. The model is in preview in Google AI Studio and the Gemini Live API, already available in the Gemini app and Antigravity, and rolling out in Search.',
  impact:
    'This is the first Gemini 4 card on Google’s voice line. It records the jump from Gemini 3.8 Live to a faster live-audio model with adjustable thinking, rather than a new Gemini 4 text flagship.',
  facts: [
    {label: 'Provider', value: 'Google DeepMind'},
    {label: 'Release date', value: 'December 2, 2026'},
    {label: 'Latency', value: 'Time to first audio of 0.39 seconds; over 3x faster than Gemini 3.8 Live'},
    {label: 'Thinking', value: 'Adjustable thinking levels, including an optional high thinking level for multi-step reasoning'},
    {label: 'Tau Voice v2', value: '79.6%, up from 65.1% on Gemini 3.8 Live'},
    {label: 'New capabilities', value: 'Custom voice replication and proactive video, plus more than 2,000 preset voices'},
    {label: 'Availability', value: 'Preview in Google AI Studio and the Gemini Live API; already in the Gemini app and Antigravity; rolling out in Search'},
  ],
  sections: [
    {
      heading: 'What shipped',
      body: [
        'Google’s December 2, 2026 blog post introduces Gemini 4 Live as a faster real-time audio model built on the capabilities of Gemini 3.8 Live. Google says it cuts time to first audio by over 3x compared with Gemini 3.8 Live, from over a second in the previous generation down to 0.39 seconds.',
        'Developers can adjust thinking levels to keep simple turns faster and raise thinking for harder tasks. At high thinking, Google says Gemini 4 Live sits on the Pareto frontier of speed and reasoning quality, and reports a 79.6% Tau Voice v2 score, up from 65.1% on Gemini 3.8 Live. The post also adds custom voice replication, proactive video for live camera or screen feeds, real-time visual responses, and more than 2,000 preset voices in Google AI Studio and the Gemini Live API. Custom voice replication is available to Tier 3 projects in the Gemini API.',
      ],
    },
    {
      heading: 'Where it is available',
      body: [
        'Google says Gemini 4 Live is already available in Antigravity and the Gemini app, and is rolling out in Search. It is in preview in Google AI Studio and the Gemini Live API. The later “Start using” list also places Antigravity under developer preview, and lists Gemini Live in the Gemini app, Search Live, and intelligent eyewear among consumer surfaces. Gemini for business access is listed as coming soon.',
        'The same announcement also introduced Gemini 4 Live Translate. That model is a separate product and is not added as its own timeline card here.',
      ],
    },
  ],
  sources: [
    {
      label: 'Google: Introducing Gemini 4 Live and Gemini 4 Live Translate',
      url: 'https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-4-live-gemini-4-live-translate/',
    },
  ],
};
