import type {ModelArticle} from '../types';

export const article: ModelArticle = {
  slug: 'gpt-live-1-2',
  release: {
    companyId: 'openai',
    productLineId: 'openai-voice',
    name: 'GPT-Live-1.2',
    date: '2026-12-18',
  },
  logo: {
    modelLabel: 'GPT-Live-1.2',
    modelMark: 'gpt',
  },
  eyebrow: 'Full-duplex voice model with live video',
  title: 'GPT-Live-1.2 brought full-duplex video to OpenAI’s voice models',
  dek: 'OpenAI introduced GPT-Live-1.2 on December 18, 2026 as its smartest and most natural-sounding voice model yet, with native support for full-duplex video. It is now the default voice model in ChatGPT, Codex, and Dots for Plus, Pro, Business, and Enterprise users, and it is available in the OpenAI API.',
  summary:
    'GPT-Live-1.2 extends the full-duplex audio architecture introduced with GPT-Live-1 to live video, so the model can listen, speak, and see all at once. It continuously processes speech and video frames from the camera or a shared phone screen, and decides when to speak or delegate more complex reasoning to OpenAI’s frontier models.',
  impact:
    'GPT-Live-1.2 is the next OpenAI voice card after GPT-Live on the OpenAI voice line. It moves GPT-Live from full-duplex audio to full-duplex audio and video.',
  facts: [
    {label: 'Provider', value: 'OpenAI'},
    {label: 'Release date', value: 'December 18, 2026'},
    {label: 'Model family', value: 'GPT-Live'},
    {label: 'Key capability', value: 'Native full-duplex video: listens, speaks, and sees at the same time'},
    {label: 'ChatGPT default', value: 'Default voice model for Plus, Pro, Business, and Enterprise; GPT-Live-1.2 Quip is the default for Free and Go'},
    {label: 'Live video and screen sharing', value: 'ChatGPT on iOS and Android for Plus, Pro, Business, and Enterprise'},
    {label: 'API', value: 'Available in the OpenAI API, including full-duplex video; new speech_eagerness parameter'},
    {label: 'New voices', value: '15 new voices in ChatGPT (41 unique voices across 11 languages); 10 new voices in the API (40 total)'},
  ],
  sections: [
    {
      heading: 'What shipped',
      body: [
        'OpenAI’s December 18, 2026 announcement introduces GPT-Live-1.2 as “our smartest and most natural-sounding voice model yet, with native support for full-duplex video.” With it, ChatGPT can listen, speak, and see all at once, with the same natural back-and-forth as earlier GPT-Live models. Users can point the camera at the world around them or share their phone screen and talk through what is visible.',
        'OpenAI says GPT-Live-1.2 is much better at reasoning through what users say and following instructions, and that conversations feel more natural and expressive, with more consistent accents across languages. Even in noisy environments, it can distinguish between speakers, keep track of who said what, and recognize when it is being addressed.',
      ],
    },
    {
      heading: 'Availability',
      body: [
        'GPT-Live-1.2 is now the default voice model in ChatGPT, Codex, and Dots for all Plus, Pro, Business, and Enterprise users, and GPT-Live-1.2 Quip is now the default voice model for Free and Go users in ChatGPT. Live video and screen sharing are available in ChatGPT on iOS and Android for Plus, Pro, Business, and Enterprise users.',
        'Developers can build with GPT-Live-1.2 in the OpenAI API, including full-duplex video, and can adjust how quickly the model responds with the new speech_eagerness parameter.',
      ],
    },
  ],
  sources: [
    {
      label: 'OpenAI: Introducing GPT-Live-1.2 with full-duplex video',
      url: 'https://openai.com/index/introducing-gpt-live-1-2',
    },
  ],
};
