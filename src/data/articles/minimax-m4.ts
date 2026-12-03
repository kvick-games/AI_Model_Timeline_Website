import type {ModelArticle} from '../types';

export const article: ModelArticle = {
  slug: 'minimax-m4',
  release: {
    companyId: 'minimax',
    productLineId: 'minimax-models',
    name: 'MiniMax M4',
    date: '2026-12-03',
  },
  logo: {
    modelLabel: 'MiniMax M4',
    modelMark: 'generic',
  },
  eyebrow: 'Natively multimodal open-weight flagship',
  title: 'MiniMax M4 arrived as a 2.74T multimodal flagship with weights still to come',
  dek: 'MiniMax introduced MiniMax M4 on December 3, 2026 as a natively multimodal mixture-of-experts flagship with 2.74 trillion total parameters, 66 billion active parameters per token, and a 1-million-token context window. MiniMax calls it its most intelligent model and places it at the intelligence frontier of Chinese and open-source models, but the weights are not downloadable yet.',
  summary:
    'MiniMax M4 is a natively multimodal MoE model. The official launch post and technical-report repository describe it as an open-weight flagship, while also stating that the weights will be open-sourced after internal and third-party safety evaluations, with MiniMax hoping to complete that in the next few weeks. The model is already available through MiniMax’s API, M Plan, and MiniMax Code.',
  impact:
    'This is the first MiniMax company and model card on the public timeline. It records a new open-source-frontier flagship under the Open source and LLM tracks, without treating the weights as already downloadable.',
  facts: [
    {label: 'Provider', value: 'MiniMax'},
    {label: 'Release date', value: 'December 3, 2026'},
    {label: 'Architecture', value: 'Natively multimodal mixture-of-experts; 2.74T total parameters, 66B active per token'},
    {label: 'Context window', value: '1M tokens'},
    {label: 'Weights', value: 'Not downloadable at launch; MiniMax says it will open-source them in the next few weeks after internal and third-party safety evaluations'},
    {label: 'Availability', value: 'MiniMax API, M Plan, and MiniMax Code'},
  ],
  sections: [
    {
      heading: 'What shipped',
      body: [
        'MiniMax’s official launch post introduces MiniMax M4 as a natively multimodal model with 2.74 trillion total parameters, 66 billion active parameters per token, and a 1-million-token context window. MiniMax calls it the most intelligent model it has ever trained, and says that across most tasks it observed—including coding, domain knowledge, RSI, chip design, finance and business, design (3D modeling, gaming, and video production), and computer use—M4 stands at the intelligence frontier of both Chinese and open-source models. The MiniMax-M4 GitHub repository describes the same model as an open-weight, natively multimodal mixture-of-experts system.',
        'MiniMax’s platform release notes date the model December 3, 2026, under the heading “New Open-Weight Flagship.” The model is available through MiniMax’s API, M Plan, and MiniMax Code.',
      ],
    },
    {
      heading: 'Weights are promised, not released yet',
      body: [
        'The launch post is explicit about timing: following the completion of internal and third-party safety evaluations, MiniMax will continue to open-source the model weights, and hopes to complete this within the next few weeks. The official MiniMax-M4 repository repeats the same status in shorter form: “We will release the weights soon.”',
        'This timeline entry therefore treats M4 as a MiniMax flagship positioned at the open-source frontier, not as a checkpoint that can already be downloaded. The open-weight tag is withheld until the weights themselves are published.',
      ],
    },
  ],
  sources: [
    {
      label: 'MiniMax: MiniMax M4 launch post',
      url: 'https://www.minimax.io/blog/m4',
    },
    {
      label: 'MiniMax platform: model release notes',
      url: 'https://platform.minimax.io/docs/release-notes/models',
    },
    {
      label: 'GitHub: MiniMax-AI/MiniMax-M4',
      url: 'https://github.com/MiniMax-AI/MiniMax-M4',
    },
  ],
};
