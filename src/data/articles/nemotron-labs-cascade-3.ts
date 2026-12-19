import type {ModelArticle} from '../types';

export const article: ModelArticle = {
  slug: 'nemotron-labs-cascade-3',
  release: {
    companyId: 'nvidia',
    productLineId: 'nvidia-nemotron',
    name: 'Nemotron-Labs Cascade-3',
    date: '2026-12-18',
  },
  logo: {
    modelLabel: 'Cascade-3',
    modelMark: 'generic',
  },
  eyebrow: 'Open 30B MoE model for agentic coding',
  title: 'Nemotron-Labs Cascade-3 released NVIDIA’s open 30B model for agentic coding',
  dek: 'NVIDIA published Nemotron-Labs Cascade-3 on December 18, 2026 as an open 30B mixture-of-experts model with 3B activated parameters that it says delivers best-in-class agentic coding capabilities. The weights are on Hugging Face under the OpenMDW License Agreement, version 1.1.',
  summary:
    'Nemotron-Labs Cascade-3 builds on NVIDIA’s earlier Nemotron-Cascade and Cascade-2 work and is trained with Cascade RL and multi-domain on-policy distillation. NVIDIA says it massively scaled environments and data for agentic coding, building nearly 1M environments and tasks across software engineering, terminal use, front-end coding, cybersecurity, and 3D creation. It is post-trained from NVIDIA-Nemotron-3-Nano-30B-A3B-Base.',
  impact:
    'This is the first Nemotron card on the public timeline, on a new Nemotron line under NVIDIA in the open-source class. It is a Nemotron-Labs release built on Nemotron 3 Nano; the Nemotron 4 family announced on December 1, 2026 has not been released.',
  facts: [
    {label: 'Provider', value: 'NVIDIA'},
    {label: 'Release date', value: 'December 18, 2026'},
    {label: 'Model ID', value: 'nvidia/Nemotron-Labs-Cascade-3-30B-A3B'},
    {label: 'Architecture', value: 'Nemotron-H MoE; ~30B total, ~3B activated parameters'},
    {label: 'Base model', value: 'NVIDIA-Nemotron-3-Nano-30B-A3B-Base-BF16'},
    {label: 'Context limit', value: '1,048,576 tokens (model configuration)'},
    {label: 'Weights', value: 'OpenMDW License Agreement, version 1.1'},
    {label: 'Focus', value: 'Agentic coding: SWE, terminal use, front-end coding, cybersecurity, and 3D creation'},
  ],
  sections: [
    {
      heading: 'What shipped',
      body: [
        'NVIDIA’s Nemotron research page, published December 18, 2026, introduces Nemotron-Labs Cascade-3 as “an open 30B Mixture-of-Experts (MoE) model with 3B activated parameters that delivers best-in-class agentic coding capabilities.” To get there, NVIDIA says it built nearly 1M environments and tasks across software engineering, terminal use, front-end coding, cybersecurity, and 3D creation, and trained the model with Cascade RL and multi-domain on-policy distillation.',
        'The Hugging Face model card says Cascade-3 is post-trained from NVIDIA-Nemotron-3-Nano-30B-A3B-Base, the same base model as Nemotron-Cascade 2, and is released under the OpenMDW License Agreement, version 1.1. For agentic coding, the card says Cascade 3 supports mini-swe-agent, Claude Code, OpenCode, and OpenHands. NVIDIA says a technical report with full details will be released soon.',
      ],
    },
  ],
  sources: [
    {
      label: 'NVIDIA Nemotron: Nemotron-Labs Cascade-3',
      url: 'https://research.nvidia.com/labs/nemotron/nemotron-cascade-3/',
    },
    {
      label: 'Hugging Face: nvidia/Nemotron-Labs-Cascade-3-30B-A3B model card',
      url: 'https://huggingface.co/nvidia/Nemotron-Labs-Cascade-3-30B-A3B',
    },
  ],
};
