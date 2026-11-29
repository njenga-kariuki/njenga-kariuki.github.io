---
title: Sources and credits | Njenga Kariuki
url: https://njenga.ai/credits/
updated: 2026-11-29
---

# Sources and credits

The public sources behind each chapter, and the owner of every picture on the site.

## The Test Is the Teacher

### Sources

- [Pushing Frontiers in Open Language Model Post-Training (Cornell University, slides 12–13)](https://natolambert.com/slides/2026/cornell-post-training/talk) · SemiAnalysis, via Nathan Lambert, 20 November 2026. Slide 12 credits SemiAnalysis for Anthropic and OpenAI combined computing share from Q1 2024 to Q4 2026 (estimate): pre-training 67% to 7%; post-training and RL 5% to 55%. Slide 13 reports processor-hours: DeepSeek R1 (2.66M pre-training vs 0.14M RL) and Reflection AI Beam (<4.1M vs ~7.1M), noting hours do not adjust for utilization.
- [The gap between open-weight and closed-weight models (Epoch Capabilities Index)](https://epoch.ai/data-insights/open-closed-eci-gap) · Epoch AI, 29 May 2026. Tracks the lag between leading open-weight and frontier closed models at roughly 4 months on average on the Epoch Capabilities Index (noting the gap can be slightly wider on unreleased private benchmarks).
- [N-ATLaS open multilingual model card](https://huggingface.co/NCAIR1/N-ATLaS) · Awarri, NCAIR & Federal Ministry of Communications, Nigeria, September 2025. Open model built on Meta Llama-3 8B adapted on ~392M multilingual tokens across Hausa, Igbo, Yoruba, and Nigerian-accented English, paired with companion speech models.
- [Sunflower v2 announcement and model card](https://sunbird.ai/sunbird-ai-launches-sunflower-v2-expanding-open-african-language-ai-from-31-ugandan-languages-to-67-across-the-continent/) · Sunbird AI, 24 September 2026. Announcement cites 67 African languages; model card cites 68. Built from Qwen3.8-27B (Apache 2.0) via continued pre-training on African languages, supervised fine-tuning, and reinforcement learning. [Model card](https://huggingface.co/Sunbird/Sunflower-Qwen3.8-27B).
- [Asymmetry of verification and verifier’s law](https://www.jasonwei.net/blog/asymmetry-of-verification-and-verifiers-law) · Jason Wei, 15 July 2025. Argues that the ease of training AI to solve a task is proportional to how verifiable that task is.
- [Pregnancy, Childbirth, Postpartum and Newborn Care: A Guide for Essential Practice (3rd ed.)](https://www.ncbi.nlm.nih.gov/books/NBK326665/) · World Health Organization, 2015. Under danger signs in pregnancy, severe headache with blurred vision requires immediate referral to a hospital or health center, day or night, without waiting (Chart C3: urgent severe pre-eclampsia referral).
- [AI Index Report: estimated pre-training compute costs](https://hai.stanford.edu/news/inside-new-ai-index-expensive-new-models-targeted-investments-and-more) · Stanford HAI, with Epoch AI, 2024 and 2025. Cloud-rental compute estimates: GPT-4 US$78M–$79M, Llama 3.1-405B US$170M, Gemini Ultra US$191M, plus DeepSeek’s disputed ~US$6M figure for V3. Excludes staff, data, and prior experiments. [2025 R&D chapter](https://hai.stanford.edu/ai-index/2025-ai-index-report/research-and-development).
- [DeepSeek R1 training cost disclosure and caveats](https://www.scientificamerican.com/article/secrets-of-chinese-ai-model-deepseek-revealed-in-landmark-paper/) · Scientific American (from Nature) & The Register, September 2025. DeepSeek’s Nature paper put R1’s RL stage at US$294,000 atop ~US$6M for V3; The Register details hardware ownership, research runs, and staff costs excluded from final-run accounting. [The Register caveat](https://www.theregister.com/2025/09/19/deepseek_cost_train/).
- [Kakugo: Distillation of Low-Resource Languages into Small Language Models (arXiv:2601.14051)](https://arxiv.org/abs/2601.14051) · Devine, Sanni, Adilazuarda, Gil Loizaga & Haddow, 20 January 2026. Preprint reporting distillation across 54 less-resourced languages into small open models at under US$50 per language.
- [Hosted post-training price lists and open-source training libraries](https://thinkingmachines.ai/tinker/pricing/) · Thinking Machines; Fireworks AI; Unsloth; Hugging Face, October–November 2026. Thinking Machines Tinker price list (19 Oct 2026): US$0.396–$32.00 per million tokens. Fireworks AI serverless LoRA fine-tuning: US$0.50–$10.00 per million tokens by model size tier. Open-source self-hosted stacks: Unsloth and Hugging Face TRL. [Fireworks pricing](https://fireworks.ai/pricing). [Unsloth](https://github.com/unslothai/unsloth). [Hugging Face TRL](https://github.com/huggingface/trl).
- [Model pricing API and reasoning-token billing documentation](https://openrouter.ai/models?fmt=cards) · OpenRouter, read live 28 November 2026. Live list prices per million tokens (input / output) on 28 November 2026: Gemini 4 Neon (Google) US$3.00 / US$15.00; GPT-6.2 Sol (OpenAI) US$2.00 / US$10.00; Claude Haiku 5.5 (Anthropic) US$0.10 / US$0.50; DeepSeek V4 Flash (DeepSeek) US$0.09 / US$0.18. OpenRouter documentation notes reasoning tokens are billed as output. Per-million interaction figures are stated arithmetic at 500/100 and 4,000/1,000 tokens. [Reasoning tokens](https://openrouter.ai/docs/use-cases/reasoning-tokens).
- [Bulk SMS prices in Kenya and KES/USD exchange rate](https://techweez.com/2025/08/26/top-6-affordable-bulk-sms-api-gateways-in-kenya/) · Celcom Africa; Techweez; Central Bank of Kenya, 2025–2026. Techweez (26 Aug 2025) surveyed six Kenyan bulk SMS gateways between KES 0.25 and KES 0.80 per message; Celcom Africa publishes KES 0.25 at >1M volume up to KES 0.60 at low volume. Converted at KES 129.96/USD (CBK week ending 6 Nov 2026). [Celcom Africa pricing](https://celcomafrica.com/pricing). [CBK rate report](https://www.kenyans.co.ke/news/129201-kenyan-shilling-nears-ksh130-against-us-dollar-pound-hits-ksh175).
- [The Price of Progress: Price Performance and the Future of AI (arXiv:2511.23455)](https://arxiv.org/abs/2511.23455) · MIT FutureTech, March 2026. Preprint estimating that the price of a given level of AI benchmark performance falls 5 to 10 times per year.
- [Learning to Replicate Expert Judgment in Financial Tasks](https://thinkingmachines.ai/news/learning-to-replicate-expert-judgment-in-financial-tasks/) · Bridgewater AIA Labs & Thinking Machines, 30 June 2026. Six daily investor filtering tasks: best prompted frontier model tested (Gemini, Claude, GPT) reached 78.2%; trained Qwen3-235B reached 84.7% on a held-out set at a reported 13.8× lower inference cost per task. Published by the training-service provider; does not name the baseline cost model or training spend.
- [Africa’s Hidden AI Bottleneck](https://njenga.ai/writing/africa-ai-bottleneck/) · Njenga Kariuki, 22 November 2026. Companion essay establishing the four pillars of AI sovereignty and citing GSMA’s 2026 mobile-money report (Africa accounted for 66% of the world’s US$2.1T mobile-money transaction value in 2025).
- [Statement on access to Claude Fable 5 and Claude Mythos 5](https://www.anthropic.com/news/fable-mythos-access) · Anthropic, June–July 2026. Access was suspended worldwide on 12 June 2026 under a US export directive and restored 19 days later on 1 July 2026.
- [GEPA: Reflective Prompt Evolution Can Outperform Reinforcement Learning (arXiv:2507.19457)](https://arxiv.org/abs/2507.19457) · Agrawal & others, 25 July 2025 (ICLR 2026). Across six tasks, reflective prompt evolution beat GRPO by 6% on average (up to 20%) while using up to 35× fewer rollouts.
- [AfriqueLLM: Data Mixing and Model Architecture in Continued Pre-training for African Languages (arXiv:2601.06395)](https://arxiv.org/abs/2601.06395) · Yu & others, 10 January 2026. Continued pre-training across 20 African languages on 26 billion tokens evaluated across five open base models.
- [Does Reinforcement Learning Really Incentivize Reasoning Capacity in LLMs Beyond the Base Model? (arXiv:2504.13837)](https://arxiv.org/abs/2504.13837) · Yue & others, 18 April 2025 (NeurIPS 2025). Found that RLVR sharpened reasoning capabilities already latent in the base model on tested benchmarks, whereas distillation from a stronger model could transfer new ones.
- [Evaluating Fine-Tuned and Base Language Models in Maternal and Vaccination Healthcare for African Settings (arXiv:2609.22110)](https://arxiv.org/abs/2609.22110) · Ajibade & others, HelpMum Nigeria, 17 August 2026. Base: Meta Llama-3.1-8B-Instruct. Two licensed Nigerian physicians rated blinded replies across 100 questions per subject. Maternal health (>36K pairs, ~32% clinician-curated): mean score 4.07 → 4.27, critical issues 14 → 7. Vaccination (>9K pairs, ~89% model-written from web, 0% clinician): mean score 4.25 → 4.03, critical issues 13 → 38. Datasets differed in size and curation.

### Diagrams & pictures

- Nine figures built for this site; author portrait, 2026. · Njenga Kariuki. All rights reserved.

## Africa’s Hidden AI Bottleneck

### Sources

- [AI Made in Africa: Voices of AI Businesses Across Africa](https://www.giz.de/sites/default/files/media/els-document/2026-10/ai-made-africa-voices-ai-businesses-across-africa.pdf) · GIZ & Briter, October 2026. Survey of 85 African AI businesses, answers collected April to July 2026; 88% sell to other businesses. Barriers to scaling, with more than one answer allowed: customer trust and AI literacy 65%, high development and consumer costs 49%, integration with legacy systems 34%, long sales cycles 33%, data availability 33%, regulatory uncertainty 24%, talent availability 16%, currency volatility 7%.
- [Satya Nadella on private evaluations as core IP](https://www.thetwentyminutevc.com/satya-nadella) · 20VC, 26 October 2026. Interview with Harry Stebbings: every firm will have a private evaluation benchmark, and it will be its core IP.
- [Alexa Shopping: One Request, One Offer, No Screen](https://njenga.ai/alexa-shopping/) · Njenga Kariuki, 2017–2018. Firsthand record: 1,000 sampled voice shopping requests judged each week; a calibrated team of ten; the share ending in the right offer rose from about 50% in 2017 to 85% in 2018.
- [GDPval](https://openai.com/index/gdpval/) · OpenAI, September 2025. 1,320 real work tasks across 44 occupations in the nine sectors that contribute most to US GDP, written and graded by practitioners with an average of 14 years of experience.
- [AfroBench: How Good Are Large Language Models on African Languages?](https://aclanthology.org/2025.findings-acl.976) · ACL Findings, 2025. Evaluates large language models across 64 African languages.
- [AfriMed-QA: A Pan-African, Multi-Specialty Medical QA Benchmark](https://aclanthology.org/2025.acl-long.96) · ACL, 2025. Medical question-answering benchmark built across 16 African countries.
- [African Languages Trust and Safety AI Benchmark](https://www.gsma.com/newsroom/blog/african-trust-safety-llm-benchmark-stress-testing-ai-safety-across-africas-languages-and-contexts/) · GSMA & Zindi, July 2026. 4,216 safety tests across eight African languages.
- [Statement on access to Claude Fable 5 and Claude Mythos 5](https://www.anthropic.com/news/fable-mythos-access) · Anthropic, June 2026. Access was suspended on 12 June 2026 to comply with US export controls and restored on 1 July 2026, 19 days later.
- [The Price of Progress: Price Performance and the Future of AI (arXiv:2511.23455v2)](https://arxiv.org/abs/2511.23455) · MIT FutureTech, March 2026. Preprint estimate: the price of a given level of benchmark performance falls 5 to 10 times a year.
- [State of the Industry Report on Mobile Money 2026](https://www.gsma.com/sotir/) · GSMA, March 2026. Africa accounted for 66% of the world’s US$2.1 trillion in mobile money transaction value in 2025.
- [Four announcements of units that place engineers inside customers](https://openai.com/index/openai-launches-the-deployment-company) · OpenAI, Anthropic, AWS, Microsoft, May to July 2026. OpenAI Deployment Company, more than US$4 billion of initial investment (11 May 2026); Anthropic’s services firm with Blackstone, Hellman & Friedman and Goldman Sachs, about US$1.5 billion in press reports (4 May 2026); AWS Forward Deployed Engineering, US$1 billion (30 June 2026); Microsoft Frontier Company, US$2.5 billion (2 July 2026). The total of about US$9 billion is the sum of the four. The amounts were announced, not spent, and two include outside investors’ money.
- [What four charts reveal about the global jobs challenge](https://blogs.worldbank.org/en/opendata/what-four-charts-reveal-about-the-global-jobs-challenge) · World Bank, 29 July 2026. Projection: Sub-Saharan Africa accounts for more than three-quarters of the growth in the world’s working-age population between 2025 and 2050.

### Diagrams & pictures

- Njenga Kariuki speaking at Africa Tech Festival, Cape Town, November 2026. · Njenga Kariuki. All rights reserved.
- Two figures built for this site; author portrait, 2026. · Njenga Kariuki. All rights reserved.

## M-PESA Africa

### Sources

- [Vodacom and Safaricom to accelerate M-Pesa expansion](https://www.vodafone.com/news/newsroom/technology/vodacom-and-safaricom-joint-venture-to-accelerate-m-pesa-expansion) · Vodafone Group Plc, 2020
- [M-Pesa celebrates reaching 50 million customers](https://www.vodafone.com/news/newsroom/services/m-pesa-celebrates-reaching-50-million-customers) · Vodafone Group Plc, 2021
- [Safaricom Group revenue hits KES414billion with net income of KES100 Billion in FY26](https://www.safaricom.co.ke/media-center-landing/press-releases/safaricom-group-revenue-hits-kes414billion-with-net-income-of-kes100-billion-in-fy26) · Safaricom PLC, 2026
- [Vodacom Group Integrated Report for the year ended 31 March 2026: Financial capital](https://vodacom-reports.co.za/integrated-reports/ir-2026/documents/Financial-capital.pdf) · Vodacom Group Limited, 2026
- [Vodacom Group Integrated Report for the year ended 31 March 2026: Intellectual capital](https://vodacom-reports.co.za/integrated-reports/ir-2026/documents/Intellectual-capital.pdf) · Vodacom Group Limited, 2026
- [Vodacom Group Integrated Report for the year ended 31 March 2026: Our business](https://vodacom-reports.co.za/integrated-reports/ir-2026/documents/Our-business.pdf) · Vodacom Group Limited, 2026
- [njenga-kariuki (Njenga Kariuki) on GitHub](https://github.com/njenga-kariuki) · GitHub, 2026
- [About Us | M-PESA Africa](https://www.m-pesa.africa/about-us) · M-PESA Africa (Vodacom Group Limited)

### Pictures

- Safaricom PLC (Apple App Store listing). All rights reserved.
- An M-PESA agent shop in Kenya, painted in Safaricom green. · Realt0n12 / Wikimedia Commons. [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/).
- M-PESA in Safaricom’s app in Kenya, 2026: the home screen. · Safaricom PLC (Apple App Store listing). All rights reserved.
- M-PESA’s services in the app, 2026. · Safaricom PLC (Apple App Store listing). All rights reserved.

## Amazon Bio Discovery

### Sources

- [Agent-guided de novo design of nanobody binders against a novel cancer target](https://www.amazon.science/publications/agent-guided-de-novo-design-of-nanobody-binders-against-a-novel-cancer-target) · Amazon Science (ICML 2026 Workshop on Generative and Agentic AI for Biology), 2026
- [AWS and Gray Lab at Johns Hopkins Whiting School of Engineering announce groundbreaking database for AI/ML antibody design](https://www.amazon.science/news/aws-gray-lab-johns-hopkins-announce-groundbreaking-database-for-ai-ml-antibody-design) · Amazon Science, 2026
- [AWS launches Amazon Bio Discovery to accelerate AI-powered research in life sciences](https://www.aboutamazon.com/news/aws/aws-amazon-bio-discovery-ai-drug-research) · Amazon (About Amazon newsroom), 2026
- [Amazon Bio Discovery cut MSK antibody design from a year to weeks, AWS says](https://www.drugdiscoverytrends.com/amazon-bio-discovery-cut-msk-antibody-design-from-a-year-to-weeks-aws-says/) · Drug Discovery Trends (WTWH Media), 2026
- [Introducing Amazon Bio Discovery](https://aws.amazon.com/blogs/industries/introducing-amazon-bio-discovery/) · AWS for Industries blog, 2026
- [Executive Insights from the 2026 AWS Life Sciences Symposium](https://aws.amazon.com/blogs/industries/executive-insights-from-the-2026-aws-life-sciences-symposium/) · AWS for Industries blog, 2026
- [Twist provides the integrated biologic solutions in AWS’s AI-driven drug discovery application](https://www.twistbioscience.com/resources/flyer/amazon-bio-discovery-twist-bioscience) · Twist Bioscience, 2026
- [Highlights from the 2026 AWS Life Sciences Symposium: Research and Drug Discovery](https://aws.amazon.com/blogs/industries/highlights-from-the-2026-aws-life-sciences-symposium-research-and-drug-discovery/) · AWS for Industries blog, 2026
- [Novo Nordisk and AWS enter strategic partnership to accelerate drug discovery through AI](https://www.novonordisk.com/news-and-media/news-and-ir-materials/news-details.html?id=916594) · Novo Nordisk, 2026
- [Novo Nordisk selects AWS as strategic partner to accelerate drug discovery with AI](https://aws.amazon.com/blogs/industries/novo-nordisk-selects-aws-as-strategic-partner-to-accelerate-drug-discovery-with-ai/) · AWS for Industries blog, 2026
- [Healthcare and Life Sciences Leaders Build on NVIDIA to Advance Drug Discovery and Expand Patient Care](https://nvidianews.nvidia.com/news/healthcare-and-life-sciences-leaders-build-on-nvidia-to-advance-drug-discovery-and-expand-patient-care) · NVIDIA Newsroom, 2026
- [Amazon Bio Discovery](https://aws.amazon.com/biodiscovery/) · Amazon Web Services, 2026

### Pictures

- Choosing the target protein, then asking for recommended binding sites. · Amazon. All rights reserved.
- Filtering 5,700 candidate designs to 25, ready to send for lab testing. · Amazon. All rights reserved.
- Building a workflow from models in the catalog. · Amazon. All rights reserved.
- How a predicted property is spread across the candidates, with outliers marked. · Amazon. All rights reserved.
- The agent’s ranked binding regions on a target, each with its evidence and rationale. · Amazon Web Services. All rights reserved.
- Sending selected designs to a partner lab. · Amazon Web Services. All rights reserved.

## Stanford AI Institute

### Sources

- [World Robotics 2024 press conference presentation](https://ifr.org/img/worldrobotics/Press_Conference_2024.pdf) · International Federation of Robotics (IFR), 2024
- [Introducing the Anthropic Economic Index](https://www.anthropic.com/news/the-anthropic-economic-index) · Anthropic, 2025
- [Which Economic Tasks are Performed with AI? Evidence from Millions of Claude Conversations](https://assets.anthropic.com/m/2e23255f1e84ca97/original/Economic_Tasks_AI_Paper.pdf) · Anthropic (arXiv:2503.04761), 2025
- [AI Index 2025 public data: Chapter 4 Economy (Charts and Data folders)](https://drive.google.com/drive/folders/1oGKD04Iyw9EVhOTs5DsyrO568DORZnBS) · Stanford HAI (Google Drive), 2025
- [Economy | The 2025 AI Index Report | Stanford HAI](https://hai.stanford.edu/ai-index/2025-ai-index-report/economy) · Stanford HAI, 2025
- [Artificial Intelligence Index Report 2025](https://hai.stanford.edu/assets/files/hai_ai_index_report_2025.pdf) · Stanford Institute for Human-Centered Artificial Intelligence (HAI), 2025
- [Stanford HAI’s 2025 AI Index Reveals Record Growth in AI Capabilities, Investment, and Regulation](https://www.businesswire.com/news/home/20250407539812/en/Stanford-HAIs-2025-AI-Index-Reveals-Record-Growth-in-AI-Capabilities-Investment-and-Regulation) · Business Wire (Stanford HAI), 2025
- [The 2025 AI Index Report | Stanford HAI](https://hai.stanford.edu/ai-index/2025-ai-index-report) · Stanford HAI, 2025
- [The State of AI Competition in Advanced Economies (FEDS Notes)](https://www.federalreserve.gov/econres/notes/feds-notes/the-state-of-ai-competition-in-advanced-economies-20251006.html) · Board of Governors of the Federal Reserve System, 2025
- [AI Index Report 2025, Chapter 4: Economy (standalone chapter PDF)](https://hai.stanford.edu/assets/files/hai_ai-index-report-2025_chapter4_final.pdf) · Stanford HAI, 2025
- [Artificial Intelligence and the Great Divergence](https://www.whitehouse.gov/wp-content/uploads/2026/01/Artificial-Intelligence-and-the-Great-Divergence-5.pdf) · The White House Council of Economic Advisers, 2026
- [AI Index | Stanford HAI](https://hai.stanford.edu/ai-index) · Stanford HAI
- [Lightcast Skills Taxonomy (Open Skills)](https://lightcast.io/open-skills) · Lightcast
- [School Profile | Stanford Graduate School of Business](https://www.gsb.stanford.edu/experience/about/school-profile) · Stanford Graduate School of Business

### Pictures

- The AI Index Report 2025, published 7 April 2025. · Stanford HAI, AI Index. [CC BY-ND 4.0](https://creativecommons.org/licenses/by-nd/4.0/).
- The chapter’s opening page: “Text and analysis by Njenga Kariuki.” · Stanford Institute for Human-Centered Artificial Intelligence (HAI), AI Index Steering Committee. [CC BY-ND 4.0](https://creativecommons.org/licenses/by-nd/4.0/).
- The chapter’s chart of global corporate investment in AI, 2013 to 2024. · AI Index 2025 (Stanford HAI); chart data as credited on the chart. [CC BY-ND 4.0](https://creativecommons.org/licenses/by-nd/4.0/).
- “This chapter examines AI-related economic trends using data from Lightcast, LinkedIn, Quid, McKinsey and the International Federation of Robotics (IFR).” The chapter’s overview, page 3. · AI Index 2025 (Stanford HAI); text and analysis by Njenga Kariuki. [CC BY-ND 4.0](https://creativecommons.org/licenses/by-nd/4.0/).
- “U.S. private AI investment hit $109.1 billion in 2024, nearly 12 times higher than China’s $9.3 billion…” The third of the chapter’s highlights, page 4: a claim, a number and a comparison. · AI Index 2025 (Stanford HAI); text and analysis by Njenga Kariuki. [CC BY-ND 4.0](https://creativecommons.org/licenses/by-nd/4.0/).
- The White House Council of Economic Advisers, 2026: the chapter’s country ranking of AI investment. · Council of Economic Advisers, Executive Office of the President (US government work); data: Quid via AI Index 2025 (Stanford HAI). Public domain; its data under [CC BY-ND 4.0](https://creativecommons.org/licenses/by-nd/4.0/).

## Alexa Map View

### Sources

- [Apple introduces iPhone 12 Pro and iPhone 12 Pro Max with 5G](https://www.apple.com/newsroom/2020/10/apple-introduces-iphone-12-pro-and-iphone-12-pro-max-with-5g/) · Apple Newsroom, 2020
- [Create parametric 3D room scans with RoomPlan - WWDC22](https://developer.apple.com/videos/play/wwdc2022/10127/) · Apple Developer, 2022
- [Announced in 2023: Amazon devices and features coming to your home](https://www.aboutamazon.com/news/devices/amazon-fall-event-2023-announcements) · Amazon News (aboutamazon.com), 2023
- [Introducing a new era for the Alexa smart home](https://www.aboutamazon.com/news/devices/amazon-smart-home-announcements-2023) · Amazon News (aboutamazon.com), 2023
- [Live Blog: See Amazon’s new 2023 devices and services](https://www.aboutamazon.com/news/devices/amazon-2023-devices-event-live-blog) · Amazon News (aboutamazon.com), 2023
- [Amazon’s Map View arrives to create a digital map of your smart home](https://www.theverge.com/2023/11/14/23960355/amazon-alexa-map-view-launch-public-preview) · The Verge, 2023
- [Five ways Alexa’s Map View will help you manage your smart home devices more efficiently](https://www.techradar.com/home/smart-home/alexas-map-view-will-help-manage-your-smart-home-devices-more-efficiently-here-are-five-ways-how) · TechRadar, 2023
- [How to set up Alexa’s new Map View, and why you’ll need one of these iOS devices](https://www.zdnet.com/home-and-office/smart-home/how-to-set-up-alexas-new-map-view-and-why-youll-need-one-of-these-ios-devices/) · ZDNET, 2023
- [Amazon Map View is a game-changer for your smart home — here’s how it works](https://www.tomsguide.com/news/if-you-have-a-lot-of-smart-home-devices-amazon-map-view-is-a-game-changer-heres-how-it-works) · Tom’s Guide, 2023
- [How the smart home is finally getting out of your phone and into your home](https://www.theverge.com/24043060/smart-home-interface-map-view-samsung-lg-amazon-ces-2024) · The Verge, 2024
- [Amazon’s Alexa Home Map is getting a smarter 3D redesign](https://www.theverge.com/tech/1020392/amazon-alexa-home-view-3d-update-external-view) · The Verge, 2026
- [Meet Alexa Home Map, an interactive 3D map that lets you see and control your home](https://www.aboutamazon.com/news/devices/alexa-home-map-3d-smart-home-view) · Amazon News (aboutamazon.com), 2026
- [Our first look at Amazon’s big new Echo Show 16](https://www.theverge.com/tech/1020286/amazon-echo-show-16-hands-on-price-screen-styles) · The Verge, 2026

### Pictures

- Amazon’s Map View film, 2023: scan a room, then control a device from the map. · Amazon. All rights reserved. A short silent loop of the film.
- Map View’s scan, in Amazon’s 2023 film: white lines trace a kitchen. · Amazon. All rights reserved.
- Map View: the home’s floor plan, with device pins and a control card. · Amazon. All rights reserved.
- A coffee maker’s plug switched from the map, in Amazon’s 2023 film. · Amazon. All rights reserved.
- Alexa Home Map on an Echo Show 16, 2026. · Amazon. All rights reserved.
- Amazon’s devices event, 20 September 2023: the slide before Map View. · Amazon. All rights reserved.
- Amazon’s press image for Map View’s launch, September 2023. · Amazon. All rights reserved.

## Amazon Health AI

### Sources

- [The science behind the Halo Body feature](https://www.amazon.science/latest-news/the-science-behind-the-amazon-halo-band-body-feature) · Amazon Science, 2021
- [Improved Halo Body technology allows customers to take scans in tighter spaces](https://www.amazon.science/latest-news/improved-halo-body-technology-allows-customers-to-take-scans-in-tighter-spaces) · Amazon Science, 2021
- [Smartphone camera based assessment of adiposity: a validation study](https://doi.org/10.1038/s41746-022-00628-3) · npj Digital Medicine (Nature Portfolio), 2022
- [Normalized sensitivity of multi-dimensional body composition biomarkers for risk change prediction](https://doi.org/10.1038/s41598-022-16142-1) · Scientific Reports (Nature Portfolio), 2022
- [Validation of Amazon Halo Movement: a smartphone camera-based assessment of movement health](https://doi.org/10.1038/s41746-022-00684-9) · npj Digital Medicine (Nature Portfolio), 2022
- [Everything Amazon announced at the 2022 Devices & Services Event](https://www.aboutamazon.com/news/devices/devices-and-services-news-2022) · Amazon (aboutamazon.com), 2022
- [Amazon introduces Halo Rise, a no-contact sleep tracker, but also so much more](https://www.aboutamazon.com/news/devices/amazon-halo-rise) · Amazon (aboutamazon.com), 2022
- [Development and validation of an accurate smartphone application for measuring waist-to-hip circumference ratio](https://doi.org/10.1038/s41746-023-00909-5) · npj Digital Medicine (Nature Portfolio), 2023
- [3 Lessons for PMs Building B2C AI Products](https://medium.com/@njenga.kariuki/top-3-lessons-for-pms-building-b2c-ai-products-2f0d587d01d6) · Medium, 2024

### Pictures

- Amazon. All rights reserved.
- Error against a clinical DXA scan: Halo Body (VBC, left) beside six other methods. 2022 study. · Majmudar MD, Chandra S, Yakkala K et al. npj Digital Medicine 5, 79 (2022). doi:10.1038/s41746-022-00628-3. © The Author(s) 2022. [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
- Movement scores for athletes, healthy adults and adults with impaired mobility. 2022 study. · Fanton M, Harari Y, Giffhorn M et al. npj Digital Medicine 5, 134 (2022). © The Author(s) 2022. [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
- Waist-to-hip ratio from the app, compared with tape measurements by trained staff. 2023 study. · Choudhary S, Iyer G, Smith BM et al. npj Digital Medicine 6, 168 (2023), doi:10.1038/s41746-023-00909-5. [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
- Halo Movement’s detailed results, 2021: mobility and stability by body region. · Amazon. All rights reserved.
- Halo Body’s result, in Amazon Science’s August 2021 article: body fat, weight and a trend. · Amazon (Amazon Science). All rights reserved.
- Halo Body’s result, in Amazon Science’s June 2021 article on how it worked: a 3D model and body fat. · Amazon Science (Amazon). All rights reserved.

## Halo Movement

### Sources

- [Validation of a Smartphone-based Assessment of Movement Health (NCT04854148)](https://clinicaltrials.gov/study/NCT04854148) · ClinicalTrials.gov (U.S. National Library of Medicine), 2021
- [Amazon Brings Movement Health to Halo](https://www.thurrott.com/wearables/250792/amazon-brings-movement-health-to-halo) · Thurrott.com, 2021
- [Amazon Halo will use your smartphone camera to assess your ‘Movement Health’](https://www.theverge.com/2021/6/3/22465737/amazon-halo-fitness-phone-camera-measure-movement-health) · The Verge, 2021
- [Amazon adds fitness tests and posture-improving exercises to its Halo app](https://www.engadget.com/amazons-halo-app-gets-functional-fitness-tests-and-corrective-exercises-130034361.html) · Engadget, 2021
- [Amazon’s Halo fitness tracker can now judge how your body moves](https://mashable.com/article/amazon-halo-health-tracker-movement-health) · Mashable, 2021
- [Amazon’s Halo wearable adds a fresh approach to personalized workouts](https://www.fastcompany.com/90643036/amazon-halo-wearable-movement-fitness) · Fast Company, 2021
- [Introducing Movement Health, new to Amazon Halo](https://www.aboutamazon.com/news/devices/introducing-movement-health-new-to-amazon-halo) · Amazon (aboutamazon.com), 2021
- [New Amazon Halo feature will assess routine body movement, and offer exercises for improvement](https://www.geekwire.com/2021/new-amazon-halo-feature-will-assess-routine-body-movement-offer-exercises-improvement/) · GeekWire, 2021
- [Amazon Halo fitness tracker measures ‘movement health,’ flexibility like a virtual trainer](https://www.foxbusiness.com/lifestyle/amazon-halo-fitness-tracker-launches-movement-feature) · Fox Business, 2021
- [Huge Amazon Halo ‘Movement’ update makes it the perfect fitness app for us olds](https://www.androidcentral.com/huge-amazon-halo-movement-update-makes-perfect-fitness-app-for-us-olds) · Android Central, 2021
- [Movement Health Comes to Amazon Halo](https://www.thurrott.com/wearables/252608/movement-health-comes-to-amazon-halo) · Thurrott.com, 2021
- [Amazon Halo is like a personal trainer, therapist and sleep coach on your wrist](https://www.today.com/tmrw/amazon-halo-trainer-therapist-sleep-coach-all-one-t224224) · TODAY (NBC News), 2021
- [Amazon Halo View review](https://www.livingetc.com/reviews/amazon-halo-view-review) · Livingetc, 2022
- [Amazon health feature can accurately assess users’ mobility, study finds](https://www.statnews.com/2022/09/06/amazon-health-feature-can-accurately-assess-users-mobility-study-finds/) · STAT, 2022
- [Validation of Amazon Halo Movement: a smartphone camera-based assessment of movement health](https://www.nature.com/articles/s41746-022-00684-9) · npj Digital Medicine (Nature Portfolio), 2022
- [System for correcting user movement (US 12,067,806 B2)](https://image-ppubs.uspto.gov/dirsearch-public/print/downloadPdf/12067806) · United States Patent and Trademark Office, 2024

### Pictures

- Amazon’s results screen, June 2021: an overall score of 71, “Good.” · Amazon. All rights reserved.
- Amazon’s Movement Health explainer, 2021. · Amazon. All rights reserved.
- Setup: the phone stands 6 to 10 feet (1.8 to 3 m) away, ready to record. · Fanton M, Harari Y, Giffhorn M et al. npj Digital Medicine 5, 134 (2022). © The Author(s) 2022. [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
- Amazon’s graphic announcing Movement, June 2021: “Tools to improve the way you move.” · Amazon. All rights reserved.

## Halo Tone

### Sources

- [Social Relationships and Mortality Risk: A Meta-analytic Review](https://journals.plos.org/plosmedicine/article?id=10.1371/journal.pmed.1000316) · PLOS Medicine, 2010
- [A new tool to help you understand and improve your social wellbeing](https://www.aboutamazon.com/news/devices/a-new-tool-to-help-you-understand-and-improve-your-social-wellbeing) · Amazon (About Amazon / Day One blog), 2020
- [Introducing Amazon Halo and Amazon Halo Band—A New Service that Helps Customers Improve Their Health and Wellness](https://press.aboutamazon.com/2020/8/introducing-amazon-halo-and-amazon-halo-band-a-new-service-that-helps-customers-improve-their-health-and-wellness) · Amazon (US Press Center), 2020
- [How Amazon’s new health tracker will use AI to monitor your tone of voice](https://qz.com/1897411/amazons-new-fitness-tracker-halo-will-monitor-your-tone-of-voice) · Quartz, 2020
- [Amazon Halo review: This fitness tracker knows you inside and out](https://www.androidcentral.com/amazon-halo-review) · Android Central, 2020
- [Amazon Halo Privacy Whitepaper (reproduction)](https://manuals.plus/amazon/amazon-halo-privacy-whitepaper) · Amazon (reproduced by Manuals+), 2020
- [Amazon’s new health band is the most invasive tech we’ve ever tested](https://www.seattletimes.com/business/technology/amazons-new-health-band-is-the-most-invasive-tech-weve-ever-tested/) · The Washington Post (syndicated by The Seattle Times), 2020
- [Amazon Halo review: Super intrusive but big-brand Labs shine through](https://www.wareable.com/fitness-trackers/amazon-halo-review-8244) · Wareable, 2020
- [Amazon Halo review (MakeUseOf)](https://www.makeuseof.com/amazon-halo-review/) · MakeUseOf, 2021
- [Amazon Adds More to Halo—Introducing Halo View, Halo Fitness, and Halo Nutrition](https://press.aboutamazon.com/2021/9/amazon-adds-more-to-halo-introducing-halo-view-halo-fitness-and-halo-nutrition) · Amazon (US Press Center), 2021
- [Amazon is fixing its fitness wearables by not listening to its customers](https://www.androidcentral.com/halo-view-amazon-privacy-tone) · Android Central, 2021
- [System to characterize vocal presentation (US 11,393,462 B1)](https://image-ppubs.uspto.gov/dirsearch-public/print/downloadPdf/11393462) · United States Patent and Trademark Office, 2022
- [Interaction emotion determination (US 11,430,467 B1)](https://image-ppubs.uspto.gov/dirsearch-public/print/downloadPdf/11430467) · United States Patent and Trademark Office, 2022
- [Conserving battery while detecting for human voice (US 11,462,218 B1)](https://image-ppubs.uspto.gov/dirsearch-public/print/downloadPdf/11462218) · United States Patent and Trademark Office, 2022
- [Call based emotion detection (US 11,632,456 B1)](https://image-ppubs.uspto.gov/dirsearch-public/print/downloadPdf/11632456) · United States Patent and Trademark Office, 2023
- [Conserving battery while detecting for human voice (US 11,783,834 B1, continuation)](https://image-ppubs.uspto.gov/dirsearch-public/print/downloadPdf/11783834) · United States Patent and Trademark Office, 2023
- [Power state control of a device performing detection of voice in audio data (US 12,586,583 B1, second continuation)](https://image-ppubs.uspto.gov/dirsearch-public/print/downloadPdf/12586583) · United States Patent and Trademark Office, 2026
- [USPTO Patent Public Search: documents citing the six patents (field URPN)](https://ppubs.uspto.gov/pubwebapp/) · United States Patent and Trademark Office, 2026
- [USPTO Patent Public Search: inventor search ‘Kariuki’ (US-PGPUB, USPAT, USOCR)](https://ppubs.uspto.gov/pubwebapp/) · United States Patent and Trademark Office, 2026

### Pictures

- Launch illustration of Tone, 2020: the day’s tones and two notable moments. · Amazon. All rights reserved.
- Amazon’s Halo launch film, 2020: the day’s tones, then notable moments. · Amazon. All rights reserved. A short silent loop of the film.
- Amazon’s Halo launch film, 2020: the day’s notable moments, each a word and a time. · Amazon. All rights reserved.

## Halo Body

### Sources

- [Body composition techniques](https://pmc.ncbi.nlm.nih.gov/articles/PMC6366261/) · Indian Journal of Medical Research, 2018
- [A better measure of health](https://www.aboutamazon.com/news/devices/a-better-measure-of-health) · Amazon (About Amazon / Day One blog), 2020
- [Amazon Halo: Jaw-Dropping New Health-Monitoring Wearable & Service Revealed](https://www.forbes.com/sites/davidphelan/2020/08/27/amazon-halo-jaw-dropping-new-health-monitoring-wearable-and-service-revealed-measures-body-fat-in-a-way-never-seen-before/) · Forbes, 2020
- [Amazon announces Halo, a fitness band and app that scans your body and voice](https://www.theverge.com/2020/8/27/21402493/amazon-halo-band-health-fitness-body-scan-tone-emotion-activity-sleep) · The Verge, 2020
- [Amazon’s New Fitness Tracker Sounds Like a Body-Shaming, Tone-Policing Disaster](https://gizmodo.com/amazons-new-fitness-tracker-sounds-like-a-body-shaming-1844866654) · Gizmodo, 2020
- [Introducing Amazon Halo and Amazon Halo Band—A New Service that Helps Customers Improve Their Health and Wellness](https://press.aboutamazon.com/2020/8/introducing-amazon-halo-and-amazon-halo-band-a-new-service-that-helps-customers-improve-their-health-and-wellness) · Amazon (US Press Center / Business Wire), 2020
- [Evaluation of the Accuracy of a Computer Vision-based Tool for Assessment of Total Body Fat Percentage (MEASURE), NCT04854421](https://clinicaltrials.gov/study/NCT04854421) · ClinicalTrials.gov (U.S. National Library of Medicine), 2021
- [A new model of accuracy: Amazon Halo Body feature](https://medium.com/amazonhaloblog/a-new-model-of-accuracy-amazon-halo-body-feature-2ca920051251) · Amazon Halo Blog (Medium), 2021
- [Smartphone Camera Based Assessment of Adiposity: A Multi-Site Validation Study](https://www.medrxiv.org/content/10.1101/2021.06.10.21258595v1) · medRxiv, 2021
- [Amazon’s Halo passes Pennington’s test for accurately measuring percentage of body fat](https://www.theadvocate.com/baton_rouge/entertainment_life/article_61e2c904-d062-11eb-b4a9-b7b67591ba7d.html) · The Advocate (Baton Rouge), 2021
- [Two-dimensional image collection for three-dimensional body composition modeling (US 11,232,629 B1)](https://image-ppubs.uspto.gov/dirsearch-public/print/downloadPdf/11232629) · United States Patent and Trademark Office, 2022
- [Smartphone camera based assessment of adiposity: a validation study](https://www.nature.com/articles/s41746-022-00628-3) · npj Digital Medicine (Springer Nature), 2022
- [Visual body composition assessment methods: A 4-compartment model comparison of smartphone-based artificial intelligence for body composition estimation in healthy adults](https://doi.org/10.1016/j.clnu.2022.09.014) · Clinical Nutrition (Elsevier), 2022
- [Body fat measurements from a two-dimensional image (US 11,903,730 B1)](https://image-ppubs.uspto.gov/dirsearch-public/print/downloadPdf/11903730) · United States Patent and Trademark Office, 2024
- [Nutritional priorities to support GLP-1 therapy for obesity: a joint Advisory](https://doi.org/10.1016/j.ajcnut.2025.04.023) · The American Journal of Clinical Nutrition (with ACLM, ASN, OMA and The Obesity Society), 2025
- [Europe PMC citations list for PMID 35768575](https://www.ebi.ac.uk/europepmc/webservices/rest/MED/35768575/citations?format=json) · Europe PMC (EMBL-EBI), 2026

### Pictures

- Halo Body at launch, 2020: a member’s 3D model, body fat and weight. · Amazon. All rights reserved.
- The Halo app home screen, with Body beside Activity, Sleep and Tone. · Amazon. All rights reserved.
- Amazon’s Halo launch film, 2020. · Amazon. All rights reserved. A short silent loop of the film.
- Amazon’s launch illustration, 2020: a scan at home, and the 3D model it returns. · Amazon. All rights reserved.

## Amazon Halo

### Sources

- [Introducing Amazon Halo](https://medium.com/amazonhaloblog/introducing-amazon-halo-9203d16349af) · Amazon Halo Blog (Medium), 2020
- [Amazon Halo fitness tracker sounds awesome, but also like a Black Mirror episode](https://www.cnet.com/tech/mobile/amazon-halo-new-health-app-fitness-tracker-metrics-include-body-fat-tone-of-voice/) · CNET, 2020
- [Amazon’s first health wearable is no Fitbit or Apple Watch clone](https://www.fastcompany.com/90544010/amazons-first-health-wearable-is-no-fitbit-or-apple-watch-clone) · Fast Company, 2020
- [Amazon Halo: New and (already) improved](https://medium.com/amazonhaloblog/amazon-halo-new-and-already-improved-ed6bb37c8a0a) · Amazon Halo Blog (Medium), 2020
- [Amazon’s Halo fitness tracker is now available to everyone](https://www.cnbc.com/2020/12/14/amazons-halo-fitness-tracker-available-price-release-date.html) · CNBC, 2020
- [Amazon’s body-scanning Halo fitness band is now available to everyone in the US](https://techcrunch.com/2020/12/14/amazons-body-scanning-halo-fitness-band-is-now-available-to-everyone-in-the-us/) · TechCrunch, 2020
- [Smartphone camera based assessment of adiposity: a validation study](https://www.nature.com/articles/s41746-022-00628-3) · npj Digital Medicine, 2022
- [Validation of Amazon Halo Movement: a smartphone camera-based assessment of movement health](https://www.nature.com/articles/s41746-022-00684-9) · npj Digital Medicine, 2022
- [Amazon will brick all Halo health trackers on August 1](https://arstechnica.com/gadgets/2023/04/amazon-will-brick-all-halo-health-trackers-on-august-1/) · Ars Technica, 2023
- [Our decision to wind down Amazon Halo (Amazon discontinues Amazon Halo effective July 31)](https://www.aboutamazon.com/news/company-news/amazon-halo-discontinued) · Amazon (About Amazon), 2023

### Pictures

- The Halo Band in its three launch colors, 2020. · Amazon. All rights reserved.
- The Halo app home screen: Activity, Sleep, Tone and Body. · Amazon. All rights reserved.
- Activity: the week’s points toward a target of 150. · Amazon. All rights reserved.
- The band and the Halo app, December 2020. · Amazon. All rights reserved.
- Body, Tone and Movement as members saw them in the app, 2020 and 2021. · Composed for this site from: Amazon. All rights reserved.
- Body screen, 2021: the 3D model and a trend chart of body fat. · Amazon (Amazon Science). All rights reserved.
- Amazon’s illustration introducing Halo, August 2020: the app’s Activity, Sleep, Tone and Body tiles. · Amazon. All rights reserved.

## Alexa Shopping

### Sources

- [Amazon Echo Can Now Do Some Of Your Shopping For You, Prime Members](https://techcrunch.com/2015/05/14/amazon-echo-can-now-do-some-of-your-shopping-for-you-prime-members/) · TechCrunch, 2015
- [Alexa, What Are Your Prime Day Deals?](https://press.aboutamazon.com/2016/7/alexa-what-are-your-prime-day-deals) · Amazon (US Press Center), 2016
- [Amazon.com Announces Third Quarter Sales up 34% to $43.7 Billion](https://press.aboutamazon.com/2017/10/amazon-com-announces-third-quarter-sales-up-34-to-43-7-billion) · Amazon (US Press Center), 2017
- [The talking shop: the rise of voice commerce](https://www.occstrategy.com/wp-content/uploads/2023/10/the-talking-shop_uk.pdf) · OC&C Strategy Consultants, 2018
- [Making Alexa more friction-free](https://www.amazon.science/blog/making-alexa-more-friction-free) · Amazon Science, 2018
- [Amazon scientists use transfer learning to accelerate development of new Alexa capabilities](https://www.amazon.science/blog/amazon-scientists-use-transfer-learning-to-accelerate-development-of-new-alexa-capabilities) · Amazon Science, 2018
- [New way to annotate training data should enable more sophisticated Alexa interactions](https://www.amazon.science/blog/new-way-to-annotate-training-data-should-enable-more-sophisticated-alexa-interactions) · Amazon Science, 2018
- [Amazon Customers Made This Holiday Season Record-Breaking with More Items Ordered Worldwide Than Ever Before](https://press.aboutamazon.com/2018/12/amazon-customers-made-this-holiday-season-record-breaking-with-more-items-ordered-worldwide-than-ever-before) · Amazon (US Press Center), 2018
- [Alexa at five: Looking back, looking forward](https://www.amazon.science/blog/alexa-at-five-looking-back-looking-forward) · Amazon Science, 2019
- [Query rewriting for voice shopping null queries](https://www.amazon.science/publications/query-rewriting-for-voice-shopping-null-queries) · Amazon Science (SIGIR 2020), 2020
- [Amazon announces Rufus, a new generative AI-powered conversational shopping experience](https://www.aboutamazon.com/news/retail/amazon-rufus) · Amazon (About Amazon), 2024
- [Meet Alexa for Shopping, your personalized, agentic AI assistant on Amazon](https://www.aboutamazon.com/news/retail/alexa-for-shopping-ai-assistant) · Amazon (About Amazon), 2026

### Pictures

- Drawn for this site from the public record.
- Echo Plus: the light ring glows when Alexa hears its wake word. · Asivechowdhury, via Wikimedia Commons. [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/).
- Labels on each word let Alexa split one spoken request into separate list items (2018). · Amazon Science (Amazon.com, Inc.). All rights reserved.

## Prime Now

### Sources

- [Amazon Introduces Prime Now: One-Hour Delivery on Tens of Thousands of Daily Essentials Exclusively for Prime Members](https://press.aboutamazon.com/2014/12/amazon-introduces-prime-now-one-hour-delivery-on-tens-of-thousands-of-daily-essentials-exclusively-for-prime-members) · Amazon.com, Inc. (US Press Center, via Business Wire), 2014
- [Amazon Prime Now Adds Local Stores In Manhattan](https://techcrunch.com/2015/05/21/amazon-prime-now-local-stores/) · TechCrunch, 2015
- [Prime Now Gets Even Better: One-Hour Delivery from Your Favorite Local Stores](https://press.aboutamazon.com/2015/5/prime-now-gets-even-better-one-hour-delivery-from-your-favorite-local-stores) · Amazon.com, Inc. (US Press Center, via Business Wire), 2015
- [Amazon Continues to Expand Its Superfast Delivery Service: Prime Now Lands in Los Angeles Featuring Tens of Thousands of Items from Amazon; Local Store Deliveries Coming Soon](https://press.aboutamazon.com/2015/9/amazon-continues-to-expand-its-superfast-delivery-service-prime-now-lands-in-los-angeles-featuring-tens-of-thousands-of-items-from-amazon-local-store-deliveries-coming-soon) · Amazon.com, Inc. (US Press Center, via Business Wire), 2015
- [Amazon launches Prime Now local store delivery in Seattle, starting with PCC and Uwajimaya](https://www.geekwire.com/2016/amazon-launches-prime-now-local-store-delivery-seattle-starting-pcc-uwajimaya/) · GeekWire, 2016
- [Amazon.com, Inc. 2015 Letter to Shareholders (Exhibit 99.1 to Form 8-K)](https://www.sec.gov/Archives/edgar/data/1018724/000119312516530910/d168744dex991.htm) · U.S. Securities and Exchange Commission (EDGAR), 2016
- [Amazon amplía su servicio de entregas rápidas, Prime Now: a partir de hoy los clientes pueden comprar productos de los supermercados DIA, las tiendas Lavinia y decenas de puestos del Mercado de la Paz](https://press.aboutamazon.com/es/2016/9/amazon-amplia-su-servicio-de-entregas-rapidas-prime-now-a-partir-de-hoy-los-clientes-pueden-comprar-productos-de-los-supermercados-dia-las-tiendas-lavinia-y-decenas-de-puestos-del-mercado-de-la-paz) · Amazon.es (Spain Press Center), 2016
- [Lavinia se suma, junto a DIA y el Mercado de La Paz, a Amazon Prime Now](https://www.alimarket.es/alimentacion/noticia/222873/lavinia-se-suma--junto-a-dia-y-el-mercado-de-la-paz--a-amazon-prime-now) · Alimarket, 2016
- [Amazon Prime Now change de dimension en devenant une marketplace](https://www.journaldunet.com/retail/1187199-amazon-prime-now-devient-une-marketplace-ship-from-store/) · Journal du Net (JDN), 2016
- [Prime Now gets even better: one-hour delivery from local London shops](https://press.aboutamazon.com/uk/2016/11/prime-now-gets-even-better-one-hour-delivery-from-local-london-shops) · Amazon.co.uk (UK Press Center), 2016
- [Prime Now finds a new home on Amazon](https://www.aboutamazon.com/news/retail/prime-now-finds-a-new-home-on-amazon) · Amazon (aboutamazon.com), 2021
- [Amazon Now: ultrafast delivery in 30 minutes or less](https://www.aboutamazon.com/news/retail/philadelphia-seattle-30-min-amazon-delivery) · Amazon (aboutamazon.com), 2025
- [PLU Codes — IFPS](https://www.ifpsglobal.com/plu-codes) · International Federation for Produce Standards (IFPS)
- [What is a GTIN? | GS1 US](https://www.gs1us.org/upcs-barcodes-prefixes/what-is-a-gtin) · GS1 US

### Pictures

- Choosing a delivery window at launch, December 2014, redrawn. · Drawn for this site from: Amazon (as published by GeekWire). All rights reserved.
- The sign at Prime Now’s first site, in New York. · Amazon. All rights reserved.
- Picking groceries from a store shelf for Prime Now, 2021. · Amazon. All rights reserved.
- Amazon Now, Prime Now’s 30-minute successor, 2026. · Composed for this site from: Amazon. All rights reserved.

## Target

### Sources

- [Estimation of Consumer Demand with Stock-Out Based Substitution: An Application to Vending Machine Products](https://ideas.repec.org/a/inm/ormksc/v17y1998i4p406-423.html) · Marketing Science (INFORMS), 1998
- [Apple to open new store-within-a-store outlets inside Target this year](https://appleinsider.com/articles/12/01/06/apple_to_open_new_store_within_a_store_outlets_inside_target_this_year) · AppleInsider, 2012
- [Target says it will launch upscale Apple shops in 25 of its discount stores](https://9to5mac.com/2012/01/12/target-says-it-will-launch-upscale-apple-shops-in-25-of-its-discount-stores) · 9to5Mac, 2012
- [Target to create small Apple shops in 25 stores](https://www.mprnews.org/story/2012/01/12/target-specialty-shops) · MPR News (Associated Press), 2012
- [Target Corporation Form 10-K for fiscal year ended January 28, 2012](https://www.sec.gov/Archives/edgar/data/27419/000104746912002714/a2207838z10-k.htm) · U.S. Securities and Exchange Commission, 2012
- [Apple expected to expand store-within-store presence at Walmart, Target](https://forums.appleinsider.com/discussion/149813) · AppleInsider, 2012
- [Apple to expand store-within-store concept to Target, Walmart?](https://www.mactech.com/2012/05/03/apple-to-expand-store-within-store-concept-to-target-walmart/) · MacTech, 2012
- [Geek Squad to Join Target Stores as Part of Pilot Program](https://tcbmag.com/geek-squad-to-join-target-stores-as-part-of-pilot-program/) · Twin Cities Business, 2012
- [Report: Retailers short on iPhone 5’s as Apple stores had plenty](https://www.techradar.com/news/phone-and-communications/mobile-phones/report-retailers-short-on-iphone-5-s-as-apple-stores-had-plenty-1099356) · TechRadar, 2012
- [iPad Mini’s likely launch date means inventory will be everything, say analysts](https://www.computerworld.com/article/2721999/ipad-mini-s-likely-launch-date-means-inventory-will-be-everything--say-analysts.html) · Computerworld, 2012
- [Apple Introduces iPad mini](https://www.apple.com/newsroom/2012/10/23Apple-Introduces-iPad-mini/) · Apple Newsroom, 2012
- [Apple’s white iPad mini sells out in 20 minutes](https://fortune.com/2012/10/26/apples-white-ipad-mini-sells-out-in-20-minutes/) · Fortune, 2012
- [Initial iPad mini stock selling out at various Apple Stores around the world](https://9to5mac.com/2012/11/02/initial-ipad-mini-stock-selling-out-at-various-apple-stores-around-the-world/) · 9to5Mac, 2012
- [iPad Mini available today, so here’s how to get one fast](https://www.nbcnews.com/tech/gadgets/ipad-mini-available-today-so-heres-how-get-one-fast-flna1c6833474) · NBC News, 2012
- [Apple Reports Record Results](https://www.apple.com/newsroom/2013/01/23Apple-Reports-Record-Results/) · Apple Newsroom, 2013
- [MacDailyNews presents live notes from Apple’s Q113 conference call](https://macdailynews.com/2013/01/23/macdailynews-presents-live-notes-from-apples-q113-conference-call/) · MacDailyNews, 2013
- [Target Corporation Form 10-K for fiscal year ended February 2, 2013](https://www.sec.gov/Archives/edgar/data/27419/000104746913003100/a2213506z10-k.htm) · U.S. Securities and Exchange Commission, 2013
- [Apple’s Cyber Monday: What the analysts are saying](https://fortune.com/2013/12/02/apples-cyber-monday-what-the-analysts-are-saying-update) · Fortune, 2013
- [Black Friday 2013 belonged to the iPad](https://www.csmonitor.com/Technology/Horizons/2013/1202/Black-Friday-2013-belonged-to-the-iPad) · The Christian Science Monitor, 2013
- [Target Debuts Apple Shopping Destination With Expanded Footprint, Extended Assortment and Enhanced Services](https://corporate.target.com/press/release/2021/02/target-debuts-apple-shopping-destination-with-expa) · Target Corporation, 2021
- [Target to open mini Apple shops in latest move to woo customers](https://www.cnbc.com/2021/02/25/target-to-open-mini-apple-shops-in-latest-move-to-woo-customers.html) · CNBC, 2021
- [See the tiny new Apple stores inside Target](https://www.fastcompany.com/90609183/see-the-tiny-new-apple-stores-inside-target) · Fast Company, 2021
- [Target and Apple Deepen Collaboration with More Shop-in-Shops and the Best Offer Available Through a Retailer on Apple Fitness+ and More, Just in Time for the Holidays](https://corporate.target.com/press/release/2022/10/target-and-apple-deepen-collaboration-with-more-sh) · Target Corporation, 2022
- [Target and Apple expand product collaboration](https://www.retailcustomerexperience.com/news/target-apple-expand-product-collaboration/) · Retail Customer Experience, 2022

### Pictures

- iPad mini, launched November 2012, and iPad Air, launched November 2013. · Composed for this site from: Apple Inc. All rights reserved.

## About

### Sources

- [University of St. Thomas Undergraduate Catalog, 2010-2012](https://cdm17521.contentdm.oclc.org/digital/collection/catalogs/id/11441) · University of St. Thomas; digitized by University of St. Thomas Libraries, Special Collections, 2010
- [A Look at Who’s Speaking at This Year’s Commencement Exercises](https://news.stthomas.edu/a-look-at-whos-speaking-at-this-years-commencement-exercises/) · University of St. Thomas Newsroom, 2012
- [Alexa, What Are Your Prime Day Deals?](https://press.aboutamazon.com/2017/7/alexa-what-are-your-prime-day-deals) · Amazon (US Press Center), 2017
- [Stanford Academic Calendar 2024-2025](https://studentservices.stanford.edu/calendar-events/academic-calendars/stanford-academic-calendar-2024-2025) · Stanford University Student Services, 2024
- [Stanford MSx Program Evolves Over Six Decades… and Counting](https://www.gsb.stanford.edu/experience/history/centennial/stories/stanford-msx-program-evolves-over-six-decades-counting) · Stanford Graduate School of Business (Centennial stories), 2025
- [Stanford Sloan Program Relaunched as Stanford MSx in 2013](https://www.gsb.stanford.edu/experience/history/centennial/stories/stanford-sloan-program-relaunched-stanford-msx-2013) · Stanford Graduate School of Business (Centennial stories), 2025
- [Artificial Intelligence Index Report 2025 (arXiv:2504.07139)](https://arxiv.org/abs/2504.07139) · arXiv, 2025
- [Introducing Ask Heidi AI](https://www.loom.com/share/24b23383e9f34d6ab663bd1a069a6fd0) · Loom share (uploader not shown in the metadata), Loom, 2025
- [AI-Powered PRFAQ Process Overview](https://www.loom.com/share/7fa90080455846d2a626f6a45d65a4f2) · Loom share (uploader not shown in the metadata), Loom, 2025
- [Workflow Automation Made Easy](https://www.loom.com/share/d8724535ef7c4da589168639d906facf) · Loom share (uploader not shown in the metadata), Loom, 2025
- [Stanford University Commencement 2025: List of Conferred Degrees and Degree Candidates (134th Commencement)](https://commencement.stanford.edu/sites/g/files/sbiybj17666/files/media/file/commencement2025.pdf) · Stanford University, 2025
- [njenga-kariuki/AskHeidiAI](https://github.com/njenga-kariuki/AskHeidiAI) · GitHub (account njenga-kariuki), 2026
- [njenga-kariuki/Automate-Any-Workflow-POC](https://github.com/njenga-kariuki/Automate-Any-Workflow-POC) · GitHub (account njenga-kariuki), 2026
- [njenga-kariuki/ChatPRFAQ](https://github.com/njenga-kariuki/ChatPRFAQ) · GitHub (account njenga-kariuki), 2026
- [njenga-kariuki/ChatPRFAQ: the September 2026 rebuild](https://github.com/njenga-kariuki/ChatPRFAQ/tree/claude/critical-project-frontier-refresh-87z5r1) · GitHub (account njenga-kariuki), 2026
- [njenga-kariuki/ai-daily-digest](https://github.com/njenga-kariuki/ai-daily-digest) · GitHub (account njenga-kariuki), 2026
- [njenga-kariuki/math-annotation-tool-demo](https://github.com/njenga-kariuki/math-annotation-tool-demo) · GitHub (account njenga-kariuki), 2026
- [njenga-kariuki (Njenga Kariuki) GitHub profile](https://github.com/njenga-kariuki) · GitHub, 2026

### Pictures

- Njenga Kariuki, 2026. · Njenga Kariuki. All rights reserved.
- Ask Heidi: Ask Heidi AI on Threshold’s site: a question about secondary sales, and the first lines of the answer as it arrives. · A frame from my walkthrough of the build, 2025.
- Math Reasoning Annotation Tool: The tool’s annotation guide: review the problem and the solution, identify the first error, then give guidance. · The build’s own first screen, rendered from its public repository.
- Video-to-Workflow Capture: The build’s first screen, under its working name, Data Jaw: Show us once, never do it again. · A frame from my walkthrough of the build, 2025.
- ChatPRFAQ: ChatPRFAQ’s first screen: C-Suite Ready PRFAQs in 5 Minutes, and the AI team that drafts one. · A frame from my walkthrough of the build, 2025.
