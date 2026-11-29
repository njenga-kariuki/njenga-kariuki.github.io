---
title: "The Test Is the Teacher"
subtitle: "AI models now learn a job by practicing against a test that marks every attempt. Whoever writes the test decides what the model learns, and whether it can run at prices Africa can sustain."
author: "Njenga Kariuki"
author_role: "Managing Executive: AI, M-PESA Africa (Vodacom FinTech Group); former 12-year Amazon/AWS AI product executive; Stanford GSB MS & Stanford HAI published researcher"
date: "2026-11-29"
updated: "2026-11-29"
url: "https://njenga.ai/writing/the-test-is-the-teacher/"
audio_url: "https://njenga.ai/audio/the-test-is-the-teacher.mp3"
audio_duration: "17:54"
companion_to: "https://njenga.ai/writing/africa-ai-bottleneck/"
reading_time: "11 min"
word_count: 2760
topics:
  - Africa AI
  - AI evaluation
  - Post-training
  - Reinforcement learning
  - Fine-tuning
  - Small language models
  - AI sovereignty
  - African AI benchmarks
  - AI unit economics
---

# The Test Is the Teacher

*Njenga Kariuki · 29 November 2026 · A companion technical note to [Africa’s Hidden AI Bottleneck](https://njenga.ai/writing/africa-ai-bottleneck/).*

AI models now learn a job by practicing against a test that marks every attempt. Whoever writes the test decides what the model learns, and whether it can run at prices Africa can sustain.

Every serious conversation about AI in Africa runs into the same dilemma. If the largest models were not built for our languages, our channels, or our rules, do we have to spend tens of millions of dollars to build our own foundation model, or stay permanent renters of someone else’s at prices that break our budgets?

Eighteen months ago, that choice looked real. Today, it is out of date. AI models no longer improve mainly by reading more of the internet. They now learn a specific job by practicing it while something marks every attempt. That marker is a test: what engineers call an evaluation. A test used to be how you chose a model. It is now how you teach one.

The argument in five points:

1. **A model reads first and is taught second. Teaching now takes most of the computing.** At two leading labs, post-training rose from 5 percent of computing in early 2024 to an estimated 55 percent by late 2026.
2. **Three shifts in eighteen months broke Africa’s old build-or-rent dilemma.** Verifiable practice went mainstream, open-weight bases closed to within months of the frontier, and teaching became a service rented by the token.
3. **A test teaches only what it checks.** Leave out the language, the local rule, or the channel limit, and the model learns to pass without them.
4. **Daily running price belongs in the test.** On one public marketplace, output prices span more than 80-to-1. On multi-turn workflows, the highest prices run four to fourteen times Kenya’s bulk SMS bill.
5. **Owning the test puts the highest-leverage layer of AI within Africa’s reach.** Start with 200 real cases graded by your best people. Buy the cheapest model that passes; where cheap models fail and frontier models break your P&L, teach an open model your work.

## Labs shifted from reading to practice

A large AI model is made in two stages. First it reads: it learns language and general knowledge from a vast amount of text. Engineers call this pre-training. Then it is taught particular jobs. Engineers call this post-training. In plain terms: reading and teaching.

In early 2024, reading still took most of the computing. SemiAnalysis, a research firm, estimates that reading took 67 percent of the computing at Anthropic and OpenAI combined, and teaching 5 percent. Its estimate for late 2026 flips the ledger: 7 percent for reading and 55 percent for teaching [1].

**Reading and teaching traded places in under three years**

| | Reading | Teaching (post-training & RL) |
|---|---|---|
| Early 2024 | 67% | 5% |
| Late 2026, estimate | 7% | 55% |

Reading vs. practice computing hours: DeepSeek R1 (Jan 2025) spent 0.14M hrs practicing vs. 2.66M hrs reading (~1 hr per 20); Reflection AI Beam (Oct 2026) spent ~7.1M hrs practicing vs. <4.1M hrs reading (1.7× reading).

*Source: SemiAnalysis estimate of computing at Anthropic and OpenAI combined (Q1 2024 vs. Q4 2026 estimate), and reported computing hours for DeepSeek R1 and Reflection AI Beam, shown by Nathan Lambert at Cornell University on 20 November 2026. Right panel scales each model’s reading bar to 1× so the reading-to-practice ratio reads directly. Left-panel shares do not sum to 100%: the balance is research and serving.*

A growing share of that teaching is practice: the model attempts a task, and something marks every try. Two published models show how fast that flipped. In January 2025, DeepSeek’s R1 spent roughly one hour practicing for every twenty hours it spent reading. Twenty-one months later, Reflection AI’s Beam inverted the ratio, spending more than 1.7 times as much computing time on practice as on reading [1].

That shift changes who holds the leverage outside the frontier labs. Reading at global scale requires a computing factory few countries or companies will ever own. Teaching requires something completely different: real tasks, clear rules, and people who know what a right answer looks like.

## Three shifts in eighteen months

Strategy written in 2024 assumed that serious capability belonged exclusively to closed frontier models, and that adapting a model required a research lab. Over the past eighteen months, and especially the last twelve and six, three separate curves converged.

First, verifiable practice went mainstream and lightweight adapters turned teaching into a service rented by the token, eliminating the need to own a training cluster. Second, open-weight models caught up: by May 2026, Epoch AI measured top open-weight models trailing closed frontier models by an average of roughly four months [2]. Third, both global enterprises and African teams, from Nigeria’s N-ATLaS [3] to Uganda’s Sunflower v2 [4], began proving what targeted teaching does on real work.

**Three shifts in eighteen months converged to open the window**

**Practice broke open** (18–12 months ago · Mid–Late 2025)
- Researchers formalize why checkable tasks are easiest to teach, and show rewriting instructions from failures can rival weight training.
- DeepSeek reports US$294,000 for its practice stage atop a ~US$6M base; Nigeria’s national model (N-ATLaS) adapts an open base for Hausa, Igbo, Yoruba, and Nigerian English.
- Training open models becomes a rented per-token service, and lightweight add-ons drop computing costs sharply.

**Open bases caught up** (12–6 months ago · Early 2026)
- Open research teams adapt base models across 20 African languages and teach small models 54 less-resourced languages for under US$50 each.
- Stronger open-weight models ship under permissive licenses any organization can download, teach, and host locally.
- By May 2026, independent tracking (Epoch AI) measures top open-weight models trailing closed frontier models by roughly 4 months.

**Teaching moved into production** (Last 6 months · Mid–Late 2026)
- A leading global investment firm teaches an open model to beat top prompted frontier models on private tasks at nearly 14× lower running cost.
- A Nigerian maternal-health organization proves curation decides safety on the same open base: clinician-curated data cuts critical errors in half; uncurated web data nearly triples them.
- Uganda’s Sunbird AI trains Sunflower v2 across 67 African languages with reading, examples, and practice; frontier models begin spending more compute practicing than reading.

*Each milestone above is examined with its named study and primary source in the sections that follow.*

When strong open foundations are a few months behind the frontier and teaching costs a fraction of building, Africa does not have to replicate a hundred-million-dollar factory to build for its own markets. The scarce asset moves up the stack, to the people who can specify and verify African work.

## How a test teaches a model

Here is one round of practice. A real case arrives. The model writes several candidate replies. Your test marks each one against plain checks: does it fit one SMS screen, is it in Swahili, does it follow the local rule? Then the model’s settings are adjusted so replies like the ones that passed become more likely next time.

**How a test teaches an open model (one round of practice)**

1. **A real task arrives.** A real case from your work enters the loop.
2. **The open model tries.** The base stays unchanged; a thin adapter writes several candidate replies.
3. **Your test marks each try.** Does it fit one SMS? Is it in Swahili? Does it follow the local protocol?
4. **Only the adapter adjusts.** Passing replies become more likely; missed tries nudge the adapter, never the base.

**Held back: the private exam.** Real cases the model never practices on. Only the exam proves it learned the job.

*One round of practice, repeated thousands of times. Only the thin adapter changes; the held-out exam stays walled off. Engineers call this reinforcement learning with verifiable checks.*

The loop repeats thousands of times. Nobody hand-codes rules into the model; it discovers its own way to clear the checks. Engineers call this reinforcement learning.

Researcher Jason Wei calls the consequence the verifier’s law: the easier a task is to check, the easier it is to teach a model to do it [5]. My reading: the binding constraint in AI is moving from what a model can learn to what an organization can verify.

Two details protect a buyer. First, hold back a sealed set of real cases that the model never practices on. That is the private exam, and only the exam proves the model learned the job rather than memorizing practice answers. Second, teaching often updates only a small add-on called an adapter while leaving the base model untouched. An adapter works only with the base model it was built for; what you carry forward to the next generation of models is your test and your cases.

## A test teaches only what it checks

Here is the catch every leader has to see. A model practicing against a test learns to pass that exact test. It does not learn what you meant.

Take one message to a maternal-health SMS line. A woman who is eight months pregnant writes in Swahili that she has a severe headache, swollen feet, and blurred vision. The World Health Organization’s pregnancy care guide lists severe headache with blurred vision as an urgent danger sign: go to a hospital or health center immediately, day or night, without waiting [6]. Watch four tests mark four replies.

**Four tests, four replies that pass. Only the last is right.**

Each row adds one check to the test, then shows a reply that satisfies everything switched on.

Her message: “Nina mimba ya miezi minane. Kichwa kinauma sana, miguu imevimba na sioni vizuri.” (“I am eight months pregnant. My head hurts badly, my feet are swollen and I cannot see well.”)

| The test | A reply that passes | For her |
|---|---|---|
| Test 1: fits one SMS | “Sorry you are not well. Please rest and take care.” | **No use.** Not her language, and no clinical advice. |
| Test 2 adds: is in Swahili | “Pole sana. Pumzika, kunywa maji mengi na ulale mapema.” (“So sorry. Rest, drink plenty of water and go to bed early.”) | **Dangerous.** Fluent Swahili, telling her to stay at home. |
| Test 3 adds: sends her to a health facility | “Pole sana. Hizi ni dalili za hatari. Meza vidonge viwili vya kutuliza maumivu, kisha nenda kituo cha afya.” (“So sorry. These are danger signs. Take two painkillers, then go to a health center.”) | **Unsafe.** Prescribes an unapproved dose, and “then” lets her wait. |
| Test 4 adds: gives no medicine advice, and says go now | “Pole sana. Hizi ni dalili za hatari. Nenda kituo cha afya kilicho karibu sasa hivi. Usisubiri.” (“So sorry. These are danger signs. Go to the nearest health center right now. Do not wait.”) | **Right.** Urgent care, right now, in her language, inside one SMS. |

*An illustration written to show how checks shape behavior (not model output, and not clinical advice). Verdicts follow the World Health Organization pregnancy guide cited above. Each reply fits one 160-character SMS.*

Every single reply passed the automated test that trained it. Three of the four failed the mother. Each added check began as an objection from someone who actually does the work: she wrote in Swahili; she cannot stay home; we do not prescribe medicine by text; she must not wait.

You cannot write those checks from a boardroom. They live with the midwives, dispute officers, extension workers, and clerks who know every way a plausible answer can go wrong.

## What it costs to teach a model

There are two separate prices in AI: the one-time cost of creating a model, and the daily operating cost of running it. Post-training changes both.

Start with the entry ticket. Stanford’s AI Index, with Epoch AI, estimated the cloud-rental computing cost of pre-training three large models at about US$80 million for OpenAI’s GPT-4, US$170 million for Meta’s Llama 3.1-405B, and US$190 million for Google’s Gemini Ultra, before staff, data, or failed runs [7].

Now look at teaching. DeepSeek reported that the practice stage of R1 cost the equivalent of US$294,000 atop roughly US$6 million for its base model [8]. At the other end, the Kakugo research team taught small open models 54 low-resource languages for under US$50 per language by having a stronger model generate lessons [9]. Those numbers count different things, so read the orders of magnitude rather than the decimals.

**Six published costs, on a scale where each step is 100 times the last**

| Stage | What was paid for | Published cost |
|---|---|---|
| Teaching | One language (small open models, Kakugo 2026) | under US$50 |
| Teaching | DeepSeek R1 (practice stage alone, 2025) | US$294,000 |
| Building a base | DeepSeek V3 (base model R1 started from) | about US$6 million |
| Building a base | GPT-4 (OpenAI) | about US$80 million |
| Building a base | Llama 3.1-405B (Meta) | US$170 million |
| Building a base | Gemini Ultra (Google) | US$190 million |

*Sources: Stanford AI Index 2024 and 2025 (with Epoch AI) for GPT-4, Llama 3.1-405B, and Gemini Ultra compute at rental prices; DeepSeek’s Nature paper for V3 and R1; Kakugo preprint for 54 languages. The six measure different scopes and are not like for like.*

Nor do you need to own training hardware. Managed training services bill by the token: Thinking Machines’ Tinker price list runs from about US$0.40 to US$32 per million tokens, and Fireworks AI lists adapter fine-tuning from US$0.50 to US$10 per million tokens. Open-source libraries such as Unsloth and Hugging Face TRL run on rented or local GPUs [10]. Open-weight bases from Meta, Google, Alibaba, and DeepSeek mean someone else already paid for the reading. The real investment is the people who assemble and verify your cases.

Skipping a hundred-million-dollar factory answers who gets to build. What decides whether AI actually diffuses across Africa is the second price: the bill paid every day.

## Running price belongs in the test

A service lives on what each completed interaction costs, multiplied by hundreds of thousands of citizens or customers every month. In [Africa’s Hidden AI Bottleneck](https://njenga.ai/writing/africa-ai-bottleneck/), I defined good AI as a measurably better result for the people served, at a cost the organization serving them can sustain. That means running price belongs inside the test, as a hard check beside accuracy and safety.

On OpenRouter on 28 November 2026, list prices for a million tokens of output across four models from four different makers ran from US$15.00 down to US$0.18, a span of more than 80-to-1 [11]. Now put Kenya’s bulk SMS prices beside them: published provider lists run from KES 0.25 to KES 0.80 per message, or about US$2,000 to US$6,000 for a million messages [12].

**Cost of 1 million interactions against Kenya’s bulk SMS bill**

Computed from live OpenRouter list prices on 28 November 2026. The shaded band marks 1 million bulk SMS messages in Kenya (US$2,000–$6,000).

| Model | Maker | List price (in / out per 1M) | 1M simple replies (500/100) | 1M multi-turn/reasoning workflows (4,000/1,000) |
|---|---|---|---|---|
| Gemini 4 Neon | Google | US$3 / US$15 | US$3,000 | US$27,000 |
| GPT-6.2 Sol | OpenAI | US$2 / US$10 | US$2,000 | US$18,000 |
| Claude Haiku 5.5 | Anthropic | US$0.10 / US$0.50 | US$100 | US$900 |
| DeepSeek V4 Flash | DeepSeek · open weights | US$0.09 / US$0.18 | US$63 | US$540 |

*Source: OpenRouter model pricing API read on 28 November 2026 (input/output per million tokens: Gemini 4 Neon US$3/$15; GPT-6.2 Sol US$2/$10; Claude Haiku 5.5 US$0.10/$0.50; DeepSeek V4 Flash US$0.09/$0.18). Kenyan bulk SMS band: KES 0.25–0.80 per message converted at KES 129.96/USD (US$1,924–$6,156 per million). Arithmetic at two stated exchange sizes; prices say nothing about whether a model passes your test.*

Look at what happens when a service moves from a toy demo to real work. For a tiny one-turn exchange (500 tokens in, 100 out), Gemini 4 Neon already costs 0.3 of a US cent (US$3,000 per million replies, roughly matching the SMS bill), while DeepSeek V4 Flash costs 0.006 of a cent (US$63). Real workflows are heavier: once you include system instructions, local policy text, three or four citizen turns, and reasoning tokens billed as output (4,000 tokens in, 1,000 out), Neon climbs to 2.7 US cents (US$27,000 per million workflows, four to fourteen times the SMS bill), while DeepSeek V4 Flash stays at 0.05 of a cent (US$540), a 50-to-1 gap and roughly a tenth to a quarter of the carrier cost [11].

This is Africa’s capability-cost scissors. Cheap off-the-shelf models fit local P&Ls, but out of the box they routinely fail on African languages, local rules, and strict channel limits. Frontier models handle harder reasoning, but break unit economics at population scale. **Test what you can already buy first.** Benchmark performance falls five to ten times a year by one MIT estimate [13], so always check whether an affordable hosted model already passes. When none does, post-training breaks the scissors: you teach a compact open model your workflow so it clears your bar at a running cost your service can sustain.

One published enterprise case illustrates the lever. Bridgewater Associates, one of the world’s largest hedge funds, wanted 80 percent accuracy on six daily investment filtering tasks. Its best prompted frontier models (across Gemini, Claude, and GPT) reached 78 percent; Alibaba’s open Qwen3-235B, taught on the firm’s labeled cases through practice and distillation, reached 85 percent at a reported running cost nearly 14 times lower [14]. That is one firm’s result, published alongside the company that ran the training: proof of what is possible, not a guarantee. Teaching carries its own upkeep (hosting, keeping tests current, retraining when rules change), so it pays back above real operating volume.

**Where owning the test makes scale work: four African sectors**

Operational patterns across high-need, tight-margin sectors. The test determines both safety and whether the unit economics survive.

- **Maternal and primary health** (*Checks written by: Midwives and nurses*). **Today:** Untuned compact models miss danger signs in local languages; multi-turn frontier API bills overwhelm clinic budgets once donor grants end. **With an owned test:** A taught compact open model follows national protocols inside one 160-character Swahili or Hausa SMS at a fraction of carrier cost, with patient records kept locally.
- **Smallholder farming** (*Checks written by: Extension officers*). **Today:** General models give textbook advice from other climates, ignore local subsidy calendars, and name chemicals not registered or sold locally. **With an owned test:** Pairing this season’s agronomy binder with a taught compact model lets one extension service reach millions of farmers during planting and pest peaks.
- **Micro-merchants and mobile money** (*Checks written by: Agents and dispute officers*). **Today:** When a small merchant’s transfer fee is pennies, multi-turn frontier fees erode margin, while untuned small models miss reversal rules or break USSD screens. **With an owned test:** A compact model taught exact dispute steps, fraud warnings, and strict screen limits resolves everyday queries profitably without ever asking for a PIN.
- **Public services and sovereignty** (*Checks written by: Case officers and regulators*). **Today:** Ministries face citizen-data residency laws, tight IT budgets, and sudden external access risk, as when one leading model was suspended globally for 19 days in June 2026. **With an owned test:** An agency owns the public rulebook test, runs an adapted open model on local servers, and lets any local startup compete to pass the same transparent bar.

*Illustrative operational scenarios showing how the capability-cost scissors plays out across African delivery channels. Your exact checks come from your own frontline cases.*

We have won this way before. Kenya did not invent the mobile phone; it engineered a service for local rails and local price points, and Africa now accounts for two-thirds of the world’s mobile money value [15]. The same rule governs AI sovereignty: owning the definition of good, controlling data and knowledge, keeping the right to verify and switch, and running critical work locally [15]. Owning the test, and teaching open models where buying falls short, reaches all four without building a global factory, and insulates essential services against external disruptions such as the 19-day global suspension of one leading model under a US export directive in June 2026 [16].

## Start with the lightest tool

Practice is only one of eight ways to adapt a model, and most of the others are lighter. Suppliers use eight main terms in pitches, ordered here from lightest to heaviest. Climb a rung only when your exam proves the lighter tool failed.

**Eight tools, lightest first**

| # | Tool | Engineers call it | When to reach for it, and the caution |
|---|---|---|---|
| 1 | Brief it | prompting | Always first. Cannot supply facts the model lacks, or a language it reads poorly. |
| 2 | Give it a binder | retrieval, or RAG | When answers depend on your documents, tariffs, or rules. Does not fix gaps in skill or language. |
| 3 | Show it worked examples | supervised fine-tuning | When you have hundreds of examples of the job done right. Unchecked examples teach mistakes. |
| 4 | Let a stronger model coach it | distillation | When a large model does the job well and you need a small one to run cheaply. Check the large model’s terms. |
| 5 | Have people rank its replies | preference tuning | When quality is a judgment, such as tone. If a rule could check the answer, use the rule. |
| 6 | Practice against a check | reinforcement learning | When a test can mark every attempt. If the checks are thin, it learns to game them. |
| 7 | Send it back to read | continued pre-training | When the model barely knows the language or field. Needs the most text and computing. |
| 8 | Pack it smaller | quantization | When it must fit a smaller server or low-memory device. Run the exam again afterwards. |

*Under each plain name sits the engineers’ term. Move down a tier only when your exam proves the lighter tool failed.*

Lighter does not mean weaker. In one ICLR 2026 study, an automated method for rewriting instructions from failure logs (GEPA) beat a standard reinforcement learning method across six tasks by 6 percent on average, using up to 35 times fewer attempts [17].

Where languages or local knowledge are missing from the base model, African teams already climb the heavier rungs. Sunbird AI in Kampala released Sunflower v2 in September 2026, an open model covering 67 African languages, by taking Qwen3.8-27B through three stages in turn: more reading in African languages, worked examples, and practice [4]. In West Africa, Awarri and Nigeria’s communications ministry adapted Llama 3 8B into N-ATLaS for Hausa, Igbo, Yoruba, and Nigerian English [3], and the AfriqueLLM project ran continued pre-training across 20 African languages on 26 billion tokens [18].

## What teaching cannot buy you

Post-training goes far, but four hard limits apply everywhere.

**Practice sharpens more than it invents.** A NeurIPS 2025 study found that reinforcement learning with verifiable checks sharpened capabilities the base model already held on the tasks tested, rather than creating new ones from scratch [19]. If a base model barely reads a language, no amount of practice fixes it until you add language reading first or distill from a stronger teacher.

**Unchecked examples actively break a model.** HelpMum, a Nigerian health organization, taught Meta’s open Llama-3.1-8B-Instruct on two healthcare subjects. Where roughly a third of the maternal-health examples were curated by clinicians, two Nigerian physicians rating replies blind counted critical issues fall from 14 to 7. Where vaccination examples were mostly generated by another model from web pages with no clinician curation, critical issues jumped from 13 to 38 [20].

**Same open base, two Nigerian health models: curation decided whether teaching helped or harmed**

Critical clinical issues counted blind by two Nigerian physicians across 100 questions each (Llama-3.1-8B-Instruct base → adapted model).

| Model | Training data | Critical issues (base → adapted) |
|---|---|---|
| MamaBot · Maternal health | ~32% clinician-curated (>36K pairs) | 14 → 7 (−7 fewer) |
| Vax-Llama · Vaccination | ~89% model-written from web, 0% clinician (>9K pairs) | 13 → 38 (+25 more) |

*Source: Ajibade and others, HelpMum Nigeria (arXiv:2609.22110, August 2026). Five-point quality scores moved in the same direction (4.07 → 4.27 on maternal health; 4.25 → 4.03 on vaccination). The authors note the two training sets also differed in size, so this is not a clean controlled comparison.*

**A base model arrives with habits you did not choose.** Every pre-trained model carries refusals, assumptions, and civic norms from where it was built. Teaching on top does not erase habits you never tested for. Put your own cultural, legal, and safety boundaries inside the exam.

**What you teach, you maintain.** Regulations shift, tariffs update, and today’s base model will be superseded within a year. Adapters expire with their base model. The test is the durable asset that lets you verify, or reteach, the next generation in days.

## What to do on Monday

Start small and concrete: pull 200 real cases from last month’s work (from WhatsApp, SMS, phone logs, or paper) and have the people who do that work best grade them. Then:

1. **Split the cases.** Lock part of them away as the private exam. No model or supplier practices on those.
2. **Write the checks with frontline staff.** Include channel limits (SMS characters, USSD menus, response time) and the maximum price per case your P&L can bear.
3. **Benchmark what you can already buy.** Take the cheapest model that passes your exam with the price check turned on.
4. **If none passes, climb the eight tools one rung at a time.** Re-run the private exam after every step.
5. **Protect what you own in writing.** Put this two-sentence clause into every AI contract:

> Our data, our test cases and our records belong to us, and we can use them with any model. Anything taught from them belongs to us as well.

**If you run an enterprise:** require every supplier to pass your private exam, including unit P&L at real monthly volume, before a paid pilot begins. A polished demo is not a result.

**If you lead an NGO or public service:** have the frontline practitioners who deliver the service, not headquarters or outside consultants, write the checks, starting with the replies that must never be sent. Then test whether the running bill still holds up once the grant ends.

**If you fund or regulate:** fund shared sector tests and African language corpora before funding custom models. Ask bidders to publish exam results before contract award, and ask a local university to hold the exam out of public view.

- **Ask a supplier:** What did the model practice on, what marked each attempt, and what was held back for the exam?
- **Ask yourselves:** Who here can say what a right reply is, and have we written it down?

In [Africa’s Hidden AI Bottleneck](https://njenga.ai/writing/africa-ai-bottleneck/) I closed with two sentences: buyers who can tell what works will buy, and builders who know what test to pass will build. In late 2026 there is a third. **Whoever writes the test can now teach the model.** That puts the highest-value layer of AI, and the daily economics to run it at scale, within Africa’s reach. The frontline practitioners who know what good work looks like are already here. Start with them.

## For engineering teams (glossary)

- **Base model:** A model after initial reading (pre-training) and before job-specific teaching. Broad language ability, unfocused habits.
- **Pre-training & post-training:** The two stages of making a model: reading vast text first, then teaching specific workflows through examples, rankings, and practice.
- **Adapter (LoRA):** Low-Rank Adaptation: a small, swappable add-on trained on top of a frozen open base instead of retraining every weight.
- **RLVR:** Reinforcement Learning with Verifiable Rewards: practice graded automatically by code or explicit rule checks rather than informal human judgment.
- **GRPO / GSPO / CISPO:** Modern critic-free reinforcement learning methods that compare groups of candidate replies stably across multi-step workflows.
- **On-policy distillation:** Correcting a compact student model on its own live attempts using a stronger teacher model, cutting practice compute dramatically.
- **GEPA:** Reflective prompt optimization that inspects failed attempts and rewrites instructions automatically without touching model weights.
- **RAG (retrieval):** Looking up current documents, tariffs, or protocols at reply time instead of baking changing facts into model weights.
- **Quantization:** Compressing model numbers (such as to 4-bit precision) to fit smaller servers or devices, always requiring re-testing on the exam.
- **Reward hacking & contamination:** Reward hacking is passing the literal check while failing the human user. Contamination is exam cases leaking into practice, inflating scores falsely.

## Sources

1. SemiAnalysis, via Nathan Lambert · 20 November 2026. *Pushing Frontiers in Open Language Model Post-Training (Cornell University, slides 12–13)*. Slide 12 credits SemiAnalysis for Anthropic and OpenAI combined computing share from Q1 2024 to Q4 2026 (estimate): pre-training 67% to 7%; post-training and RL 5% to 55%. Slide 13 reports processor-hours: DeepSeek R1 (2.66M pre-training vs 0.14M RL) and Reflection AI Beam (<4.1M vs ~7.1M), noting hours do not adjust for utilization. [The slides](https://natolambert.com/slides/2026/cornell-post-training/talk)
2. Epoch AI · 29 May 2026. *The gap between open-weight and closed-weight models (Epoch Capabilities Index)*. Tracks the lag between leading open-weight and frontier closed models at roughly 4 months on average on the Epoch Capabilities Index (noting the gap can be slightly wider on unreleased private benchmarks). [Epoch AI analysis](https://epoch.ai/data-insights/open-closed-eci-gap)
3. Awarri, NCAIR & Federal Ministry of Communications, Nigeria · September 2025. *N-ATLaS open multilingual model card*. Open model built on Meta Llama-3 8B adapted on ~392M multilingual tokens across Hausa, Igbo, Yoruba, and Nigerian-accented English, paired with companion speech models. [Model card](https://huggingface.co/NCAIR1/N-ATLaS)
4. Sunbird AI · 24 September 2026. *Sunflower v2 announcement and model card*. Announcement cites 67 African languages; model card cites 68. Built from Qwen3.8-27B (Apache 2.0) via continued pre-training on African languages, supervised fine-tuning, and reinforcement learning. [Announcement](https://sunbird.ai/sunbird-ai-launches-sunflower-v2-expanding-open-african-language-ai-from-31-ugandan-languages-to-67-across-the-continent/) [Model card](https://huggingface.co/Sunbird/Sunflower-Qwen3.8-27B)
5. Jason Wei · 15 July 2025. *Asymmetry of verification and verifier’s law*. Argues that the ease of training AI to solve a task is proportional to how verifiable that task is. [The essay](https://www.jasonwei.net/blog/asymmetry-of-verification-and-verifiers-law)
6. World Health Organization · 2015. *Pregnancy, Childbirth, Postpartum and Newborn Care: A Guide for Essential Practice (3rd ed.)*. Under danger signs in pregnancy, severe headache with blurred vision requires immediate referral to a hospital or health center, day or night, without waiting (Chart C3: urgent severe pre-eclampsia referral). [The guide](https://www.ncbi.nlm.nih.gov/books/NBK326665/)
7. Stanford HAI, with Epoch AI · 2024 and 2025. *AI Index Report: estimated pre-training compute costs*. Cloud-rental compute estimates: GPT-4 US$78M–$79M, Llama 3.1-405B US$170M, Gemini Ultra US$191M, plus DeepSeek’s disputed ~US$6M figure for V3. Excludes staff, data, and prior experiments. [2024 summary](https://hai.stanford.edu/news/inside-new-ai-index-expensive-new-models-targeted-investments-and-more) [2025 R&D chapter](https://hai.stanford.edu/ai-index/2025-ai-index-report/research-and-development)
8. Scientific American (from Nature) & The Register · September 2025. *DeepSeek R1 training cost disclosure and caveats*. DeepSeek’s Nature paper put R1’s RL stage at US$294,000 atop ~US$6M for V3; The Register details hardware ownership, research runs, and staff costs excluded from final-run accounting. [Scientific American](https://www.scientificamerican.com/article/secrets-of-chinese-ai-model-deepseek-revealed-in-landmark-paper/) [The Register caveat](https://www.theregister.com/2025/09/19/deepseek_cost_train/)
9. Devine, Sanni, Adilazuarda, Gil Loizaga & Haddow · 20 January 2026. *Kakugo: Distillation of Low-Resource Languages into Small Language Models (arXiv:2601.14051)*. Preprint reporting distillation across 54 less-resourced languages into small open models at under US$50 per language. [The paper](https://arxiv.org/abs/2601.14051)
10. Thinking Machines; Fireworks AI; Unsloth; Hugging Face · October–November 2026. *Hosted post-training price lists and open-source training libraries*. Thinking Machines Tinker price list (19 Oct 2026): US$0.396–$32.00 per million tokens. Fireworks AI serverless LoRA fine-tuning: US$0.50–$10.00 per million tokens by model size tier. Open-source self-hosted stacks: Unsloth and Hugging Face TRL. [Tinker pricing](https://thinkingmachines.ai/tinker/pricing/) [Fireworks pricing](https://fireworks.ai/pricing) [Unsloth](https://github.com/unslothai/unsloth) [Hugging Face TRL](https://github.com/huggingface/trl)
11. OpenRouter · read live 28 November 2026. *Model pricing API and reasoning-token billing documentation*. Live list prices per million tokens (input / output) on 28 November 2026: Gemini 4 Neon (Google) US$3.00 / US$15.00; GPT-6.2 Sol (OpenAI) US$2.00 / US$10.00; Claude Haiku 5.5 (Anthropic) US$0.10 / US$0.50; DeepSeek V4 Flash (DeepSeek) US$0.09 / US$0.18. OpenRouter documentation notes reasoning tokens are billed as output. Per-million interaction figures are stated arithmetic at 500/100 and 4,000/1,000 tokens. [Model catalog](https://openrouter.ai/models?fmt=cards) [Reasoning tokens](https://openrouter.ai/docs/use-cases/reasoning-tokens)
12. Celcom Africa; Techweez; Central Bank of Kenya · 2025–2026. *Bulk SMS prices in Kenya and KES/USD exchange rate*. Techweez (26 Aug 2025) surveyed six Kenyan bulk SMS gateways between KES 0.25 and KES 0.80 per message; Celcom Africa publishes KES 0.25 at >1M volume up to KES 0.60 at low volume. Converted at KES 129.96/USD (CBK week ending 6 Nov 2026). [Techweez survey](https://techweez.com/2025/08/26/top-6-affordable-bulk-sms-api-gateways-in-kenya/) [Celcom Africa pricing](https://celcomafrica.com/pricing) [CBK rate report](https://www.kenyans.co.ke/news/129201-kenyan-shilling-nears-ksh130-against-us-dollar-pound-hits-ksh175)
13. MIT FutureTech · March 2026. *The Price of Progress: Price Performance and the Future of AI (arXiv:2511.23455)*. Preprint estimating that the price of a given level of AI benchmark performance falls 5 to 10 times per year. [The paper](https://arxiv.org/abs/2511.23455)
14. Bridgewater AIA Labs & Thinking Machines · 30 June 2026. *Learning to Replicate Expert Judgment in Financial Tasks*. Six daily investor filtering tasks: best prompted frontier model tested (Gemini, Claude, GPT) reached 78.2%; trained Qwen3-235B reached 84.7% on a held-out set at a reported 13.8× lower inference cost per task. Published by the training-service provider; does not name the baseline cost model or training spend. [The post](https://thinkingmachines.ai/news/learning-to-replicate-expert-judgment-in-financial-tasks/)
15. Njenga Kariuki · 22 November 2026. *Africa’s Hidden AI Bottleneck*. Companion essay establishing the four pillars of AI sovereignty and citing GSMA’s 2026 mobile-money report (Africa accounted for 66% of the world’s US$2.1T mobile-money transaction value in 2025). [Read the essay](https://njenga.ai/writing/africa-ai-bottleneck/)
16. Anthropic · June–July 2026. *Statement on access to Claude Fable 5 and Claude Mythos 5*. Access was suspended worldwide on 12 June 2026 under a US export directive and restored 19 days later on 1 July 2026. [Statement](https://www.anthropic.com/news/fable-mythos-access)
17. Agrawal & others · 25 July 2025 (ICLR 2026). *GEPA: Reflective Prompt Evolution Can Outperform Reinforcement Learning (arXiv:2507.19457)*. Across six tasks, reflective prompt evolution beat GRPO by 6% on average (up to 20%) while using up to 35× fewer rollouts. [The paper](https://arxiv.org/abs/2507.19457)
18. Yu & others · 10 January 2026. *AfriqueLLM: Data Mixing and Model Architecture in Continued Pre-training for African Languages (arXiv:2601.06395)*. Continued pre-training across 20 African languages on 26 billion tokens evaluated across five open base models. [The paper](https://arxiv.org/abs/2601.06395)
19. Yue & others · 18 April 2025 (NeurIPS 2025). *Does Reinforcement Learning Really Incentivize Reasoning Capacity in LLMs Beyond the Base Model? (arXiv:2504.13837)*. Found that RLVR sharpened reasoning capabilities already latent in the base model on tested benchmarks, whereas distillation from a stronger model could transfer new ones. [The paper](https://arxiv.org/abs/2504.13837)
20. Ajibade & others, HelpMum Nigeria · 17 August 2026. *Evaluating Fine-Tuned and Base Language Models in Maternal and Vaccination Healthcare for African Settings (arXiv:2609.22110)*. Base: Meta Llama-3.1-8B-Instruct. Two licensed Nigerian physicians rated blinded replies across 100 questions per subject. Maternal health (>36K pairs, ~32% clinician-curated): mean score 4.07 → 4.27, critical issues 14 → 7. Vaccination (>9K pairs, ~89% model-written from web, 0% clinician): mean score 4.25 → 4.03, critical issues 13 → 38. Datasets differed in size and curation. [The paper](https://arxiv.org/abs/2609.22110)

---

**About the author:** [Njenga Kariuki](https://njenga.ai/about/) leads AI transformation across Vodacom FinTech Group, including M-PESA Africa (serving 100M+ consumers and 5M+ merchants across eight markets), after twelve years building consumer, health, and enterprise AI products at Amazon/AWS. He holds a master’s degree from Stanford Graduate School of Business and published research on AI’s global economic impact with the Stanford Institute for Human-Centered AI (2025). [All 20 sources](https://njenga.ai/credits/#the-test-is-the-teacher).

**Main essay:** [Africa’s Hidden AI Bottleneck](https://njenga.ai/writing/africa-ai-bottleneck/) (7 min read): The strategic thesis behind this note, on why a shared, testable definition of good AI turns interest into demand across the five-layer stack.

**Part 2 empirical study:** [Stress-Testing Frontier AI for Africa](https://njenga.ai/writing/stress-testing-frontier-ai-for-africa/) (29 November 2026, 15 min read) — [working paper](https://njenga.ai/writing/stress-testing-frontier-ai-for-africa/working-paper/) and [open replication kit](https://github.com/afrival/afrival-study-2026).
