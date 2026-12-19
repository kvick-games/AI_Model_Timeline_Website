import type {ModelArticle} from '../types';

export const article: ModelArticle = {
  slug: 'gemini-helium',
  release: {
    companyId: 'google',
    productLineId: 'google-gemini',
    name: 'Gemini Helium',
    date: '2026-12-18',
  },
  logo: {
    modelLabel: 'Gemini Helium',
    modelMark: 'gemini',
  },
  eyebrow: 'Fast, efficient Gemini model for high-volume workloads',
  title: 'Gemini Helium became generally available as Google’s fast, efficient successor to Gemini 4 Hydrogen',
  dek: 'Google DeepMind released Gemini Helium on December 18, 2026, and the Gemini API lists it as generally available. It is built for speed, efficiency, and high-volume workloads, and it succeeds Gemini 4 Hydrogen.',
  summary:
    'Gemini Helium (gemini-helium) is Google’s model for fast, cost-effective, multi-step everyday tasks, parallel subagents, computer use, and coding. At its default thinking setting, Google says it matches Hydrogen’s top intelligence score while using over 40% fewer output tokens. It has a 1M-token context window, five thinking levels from minimal through xhigh, and API pricing of $1.50 per million input tokens and $7.50 per million output tokens.',
  impact:
    'Helium is the next Gemini model on the main Gemini line after Gemini 4 Neon, and it replaces Gemini 4 Hydrogen as the speed-focused option. It is the efficiency tier of the family, not a new flagship.',
  facts: [
    {label: 'Provider', value: 'Google DeepMind'},
    {label: 'Release and general availability', value: 'December 18, 2026'},
    {label: 'Developer model ID', value: 'gemini-helium (GA)'},
    {label: 'Predecessor', value: 'Gemini 4 Hydrogen'},
    {label: 'Context window', value: '1M tokens (unified; 64K-token per-request default)'},
    {label: 'Thinking levels', value: 'Minimal, low, medium, high (default), xhigh'},
    {label: 'Efficiency', value: 'Over 40% fewer output tokens than Hydrogen at matching intelligence'},
    {label: 'API pricing', value: '$1.50/M input; $7.50/M output'},
    {label: 'Intelligence Index', value: '55 on the Artificial Analysis Intelligence Index v5.1 at xhigh, up from 50 for Hydrogen'},
    {label: 'Availability', value: 'Gemini API, AI Studio, Antigravity, the Gemini app, and AI Mode in Search for Pro and Ultra'},
  ],
  sections: [
    {
      heading: 'What shipped',
      body: [
        'Google’s December 18, 2026 announcement introduces Gemini Helium as its newest model “built for speed, efficiency, and high-volume workloads, parallel subagents, and complex everyday tasks.” The Gemini API release notes for the same day list gemini-helium as generally available on the free and paid tiers in Google AI Studio and the Gemini API, and say it succeeds gemini-4-hydrogen.',
        'The release notes describe a unified 1M-token context window with a 64K-token per-request default, and five configurable thinking levels: minimal for near-off thinking, low, medium, high as the default, and xhigh. Helium is priced at $1.50 per million input tokens and $7.50 per million output tokens.',
      ],
    },
    {
      heading: 'How Google positions it',
      body: [
        'Compared with Gemini Hydrogen, Google says Helium delivers stronger performance with lower latency and cost. At its default thinking setting, it matches Hydrogen’s top intelligence score while using over 40% fewer output tokens. Google also says Helium leads its class on the updated Artificial Analysis Intelligence Index v5.1 with a score of 55 at xhigh, up from 50 for Hydrogen, and behind only larger frontier models. These are first-party launch claims.',
        'Helium is rolling out in the Gemini API, Google AI Studio, Google Antigravity, Gemini for business, and the Gemini app, and for Google AI Pro and Ultra subscribers in AI Mode in Google Search.',
      ],
    },
  ],
  sources: [
    {
      label: 'Google: Introducing Gemini Helium',
      url: 'https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-helium/',
    },
    {
      label: 'Gemini API release notes (December 18, 2026)',
      url: 'https://ai.google.dev/gemini-api/docs/changelog',
    },
  ],
};
