import type {ModelArticle} from '../types';

export const article: ModelArticle = {
  slug: 'muse-glimmer-1-5',
  release: {
    companyId: 'meta-ai',
    productLineId: 'meta-muse-glimmer',
    name: 'Muse Glimmer 1.5',
    date: '2026-12-18',
  },
  logo: {
    modelLabel: 'Muse Glimmer 1.5',
    modelMark: 'generic',
  },
  eyebrow: 'Open-weights local agentic model',
  title: 'Muse Glimmer 1.5 brought Meta’s 30B open-weights model to local agentic and coding work',
  dek: 'Meta introduced Muse Glimmer 1.5 on December 18, 2026 as a 30-billion-parameter dense multimodal language model built for agentic and coding work on a Mac or PC with a single consumer GPU. It is released under Apache 2.0 on Hugging Face and dev.meta.ai.',
  summary:
    'Muse Glimmer 1.5 uses the same efficient architecture as Muse Glimmer 1.0 and is natively multimodal, accepting image and video inputs with text output. It supports 1M+ tokens of context and controllable reasoning effort from low to xhigh. Meta released full-precision weights plus INT4 and NVFP4 quantized checkpoints and DFlash-2 speculative-decoding drafters, along with the open source muse-inference package for local use.',
  impact:
    'This is the first Muse Glimmer card on the public timeline, on a new Muse Glimmer line under Meta in the open-source class. It records Meta’s open-weights local model line alongside its hosted Muse models.',
  facts: [
    {label: 'Provider', value: 'Meta Superintelligence Labs'},
    {label: 'Release date', value: 'December 18, 2026'},
    {label: 'Architecture', value: '30B dense causal transformer with a ~1.8B perception encoder (~29.6B total)'},
    {label: 'Modalities', value: 'Text, image, and video in; text out'},
    {label: 'Context length', value: '1M+ tokens'},
    {label: 'Reasoning effort', value: 'Low to xhigh'},
    {label: 'Weights', value: 'Apache 2.0; BF16, INT4, and NVFP4 checkpoints with DFlash-2 drafters'},
    {label: 'Local deployment', value: 'llama.cpp, ExecuTorch, vLLM, SGLang, and muse-inference; fine-tuning with TorchTitan'},
  ],
  sections: [
    {
      heading: 'What shipped',
      body: [
        'Meta’s December 18, 2026 research blog introduces Muse Glimmer 1.5 as “a 30-billion-parameter dense multimodal language model that achieves best-in-class agentic and coding performance on a Mac or PC with a single consumer GPU.” Meta says it uses the same efficient architecture as Muse Glimmer 1.0 but delivers performance previously only possible with hundreds of billions of parameters, reasons more efficiently with fewer tool calls, and runs faster on local hardware.',
        'The model is available on dev.meta.ai and Hugging Face in full precision, plus INT4 and NVFP4 quantized variants and DFlash-2 drafters. With 4-bit KV-cache quantization, Meta says 32 GB of RAM is enough for a million tokens of context.',
      ],
    },
    {
      heading: 'Open weights',
      body: [
        'Meta is releasing Muse Glimmer 1.5 under Apache 2.0 and describes it as an open-weights model. The model card lists the full-precision BF16 weights, the INT4 and NVFP4 checkpoints, the DFlash-2 drafter heads, and the perception encoder, all under Apache 2.0.',
      ],
    },
  ],
  sources: [
    {
      label: 'Meta AI Research: Muse Glimmer 1.5: Pushing the Frontier of Local Agentic Models',
      url: 'https://research.meta.ai/blog/muse-glimmer-1-5',
    },
    {
      label: 'Hugging Face: meta-models/Muse-Glimmer-1.5-30B model card',
      url: 'https://huggingface.co/meta-models/Muse-Glimmer-1.5-30B',
    },
  ],
};
