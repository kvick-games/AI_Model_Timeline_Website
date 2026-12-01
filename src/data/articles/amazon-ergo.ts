import type {ModelArticle} from '../types';

export const article: ModelArticle = {
  slug: 'amazon-ergo',
  release: {
    companyId: 'amazon',
    productLineId: 'ergo-models',
    name: 'Ergo',
    date: '2026-12-01',
  },
  logo: {
    modelLabel: 'Ergo',
    modelMark: 'generic',
  },
  eyebrow: 'Open-weight agentic reasoning model',
  title: 'Amazon Ergo brought a U.S. frontier open-weights model to software engineering and agents',
  dek: 'Amazon Frontier Model Research introduced Amazon Ergo on December 1, 2026 as a generally available frontier open-weights mixture-of-experts model for software engineering and agentic workflows, with self-hosted weights and a hosted path on Amazon Bedrock.',
  summary:
    'Amazon Ergo is a mixture-of-experts transformer with 1.1 trillion total parameters and 55 billion active parameters per token, a 1-million-token context window, and a 128,000-token maximum output. The weights are released under the Amazon Ergo Open-Weights License. The model is also available on Amazon Bedrock, where Amazon says it runs at more than 400 output tokens per second on Trainium3, and on SageMaker AI for fine-tuning and hosting.',
  impact:
    'This is the first Amazon foundation-model card on the public timeline. It records a U.S. frontier open-weights release aimed at software engineering and agentic work, rather than only a hosted Bedrock endpoint.',
  facts: [
    {label: 'Provider', value: 'Amazon Frontier Model Research (FMR) / AWS'},
    {label: 'Release date', value: 'December 1, 2026'},
    {label: 'Architecture', value: 'Mixture-of-experts transformer; 1.1T total parameters, 55B active per token'},
    {label: 'Context window', value: '1M tokens in; 128K tokens maximum output'},
    {label: 'Weights', value: 'Amazon Ergo Open-Weights License; run, fine-tune, modify, redistribute, and use in commercial products, subject to the acceptable use policy'},
    {label: 'Self-hosting', value: 'SGLang or vLLM, supported from day one'},
    {label: 'Bedrock price', value: '$1 input, $0.03 cached input, and $3 output per million tokens'},
    {label: 'Speed on Bedrock', value: '400+ output tokens per second on Trainium3; Turbo mode at 2,200 output tokens per second in limited preview'},
    {label: 'Availability', value: 'Open weights; Amazon Bedrock via US and Global cross-Region inference; SageMaker AI; not available in China'},
  ],
  sections: [
    {
      heading: 'What shipped',
      body: [
        'Amazon Frontier Model Research published Amazon Ergo on December 1, 2026 as a generally available agentic reasoning model built for enterprise agent and software-development work. The official post describes it as a frontier open-weights model, and AWS announced the same-day Bedrock availability as an open-weight foundation model for software engineering and agentic AI workflows.',
        'Ergo is a mixture-of-experts transformer: each token passes through only part of the network, so the model has 1.1 trillion parameters in total but uses 55 billion of them for each token. The official architecture figures also list a 1-million-token context window and a 128,000-token maximum output.',
      ],
    },
    {
      heading: 'Open weights and hosted access',
      body: [
        'The weights are available under the Amazon Ergo Open-Weights License, which Amazon says is free of charge and allows users to run, fine-tune, modify, and redistribute Ergo, and to build it into commercial products, as long as they follow the acceptable use policy. Amazon says SGLang and vLLM are supported from day one for self-hosted deployments, and that customers can fine-tune and host Ergo on Amazon SageMaker AI. The official post also says Ergo works with Claude Code, Codex, OpenCode, and Kiro.',
        'On Amazon Bedrock, Ergo is served on AWS Trainium3 at more than 400 output tokens per second. Amazon lists pricing of $1 per million input tokens, $0.03 per million cached input tokens, and $3 per million output tokens. A limited-preview Turbo mode, running on Trainium3 plus a specialized SRAM-based chip Amazon calls Trainium3SR, reaches 2,200 output tokens per second; Amazon says Turbo pricing will be announced later. AWS says Bedrock inference uses zero data retention and zero operator access, that prompts and outputs are not used to train models, and that Ergo is available through US and Global cross-Region inference but is not available in China.',
      ],
    },
    {
      heading: 'How Amazon positions it',
      body: [
        'Amazon says Ergo ranks first among U.S. open-weights models on all seven coding benchmarks it reports, and first or second among the open-weights models it compares against. The official post highlights public coding and agentic scores from Amazon’s own runs, including 74.2% on DeepSWE, 31.5% on FrontierSWE v2 (listed as the best open-weights score in that table), and 46.2% on Terminal-Bench 4.0, described as first among U.S. open-weights models. Those figures are Amazon’s reported results, not independently reproduced here.',
        'For the timeline, the durable signal is the open-weights release itself: a 1.1-trillion-parameter U.S. frontier model aimed at software engineering and long-running agents, with both downloadable weights and a low-cost Bedrock endpoint.',
      ],
    },
  ],
  sources: [
    {
      label: 'About Amazon: Introducing Amazon Ergo',
      url: 'https://www.aboutamazon.com/amazon-ergo',
    },
    {
      label: 'AWS: Amazon Ergo open weight foundation model is now available on Amazon Bedrock',
      url: 'https://aws.amazon.com/about-aws/whats-new/2026/11/amazon-ergo-open-weight-foundation-model-amazon-bedrock/',
    },
  ],
};
