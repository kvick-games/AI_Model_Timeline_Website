import type {ModelArticle} from '../types';

export const article: ModelArticle = {
  slug: 'gpt-6-3-astra',
  release: {
    companyId: 'openai',
    productLineId: 'openai-gpt',
    name: 'GPT-6.3 Astra',
    date: '2026-12-11',
  },
  logo: {
    modelLabel: 'GPT-6.3 Astra',
    modelMark: 'gpt',
  },
  eyebrow: 'OpenAI’s new flagship for the hardest work',
  title: 'GPT-6.3 Astra became OpenAI’s new flagship model',
  dek: 'OpenAI introduced GPT-6.3 Astra on December 11, 2026 as its new flagship model for the hardest work, describing it as smarter, faster, and a better collaborator. It began rolling out the same day in ChatGPT, Codex, and the API.',
  summary:
    'GPT-6.3 Astra (`gpt-6.3-astra`) follows GPT-6.2 Astra in the GPT-6 line. For the first time, Astra can perceive motion and sound directly, processing audio and video rather than relying on transcripts or still frames. API prices are unchanged from GPT-6.2 Astra at $8 per million input tokens, $0.40 per million cached input tokens, and $40 per million output tokens.',
  impact:
    'GPT-6.3 Astra is the next OpenAI flagship on the timeline after GPT-6.2 Astra and GPT-6.2 Sol. It adds native audio and video understanding to the Astra line while keeping Astra-class API prices.',
  facts: [
    {label: 'Provider', value: 'OpenAI'},
    {label: 'Release date', value: 'December 11, 2026'},
    {label: 'API model', value: 'gpt-6.3-astra'},
    {label: 'Role', value: 'New flagship model for the hardest work'},
    {label: 'New capability', value: 'Direct perception of motion and sound (audio and video understanding)'},
    {label: 'API pricing', value: '$8/M input; $0.40/M cached input; $40/M output (unchanged from GPT-6.2 Astra)'},
    {label: 'Initial availability', value: 'ChatGPT and Codex for Plus, Pro, Business, Edu, and Enterprise; API'},
  ],
  sections: [
    {
      heading: 'What shipped',
      body: [
        'OpenAI’s December 11, 2026 launch post introduces GPT-6.3 Astra as “our new flagship model for your hardest work,” calling it smarter, faster, and a better collaborator. OpenAI says it sets a new frontier across coding, visual design, and professional work, and that on Terminal-Bench 4.1 it scores higher than both Gemini 4 Neon and Claude Fable 5.2, at one-tenth of Fable’s cost per task.',
        'OpenAI says it is increasing GPT-6.3 Astra usage by 3x compared with GPT-6.2 Astra for ChatGPT Plus, Pro, and Business users, and increasing the speeds at which it serves both standard and fast modes in the API by 25%, making GPT-6.3 Astra its fastest frontier model to date.',
      ],
    },
    {
      heading: 'Audio and video understanding',
      body: [
        'For the first time, Astra can perceive motion and sound directly. OpenAI says GPT-6.3 Astra can process sound directly as tokens, much as it does text and images, and in video can pick up on movements too subtle to notice in still frames and understand how sounds line up with the action on screen. Audio and video understanding is rolling out with GPT-6.3 Astra in ChatGPT and Codex, and developers can access it through the Responses API and the Agents API.',
      ],
    },
    {
      heading: 'Pricing and availability',
      body: [
        'GPT-6.3 Astra began rolling out on December 11, 2026 in ChatGPT and Codex for all Plus, Pro, Business, Edu, and Enterprise users, and in the API as gpt-6.3-astra. API prices per million tokens are unchanged from GPT-6.2 Astra: $8 for input, $0.40 for cached input, and $40 for output.',
      ],
    },
  ],
  sources: [
    {
      label: 'OpenAI: Introducing GPT-6.3 Astra',
      url: 'https://openai.com/index/introducing-gpt-6-3-astra/',
    },
  ],
};
