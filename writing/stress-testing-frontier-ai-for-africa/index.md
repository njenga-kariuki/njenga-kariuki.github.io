---
title: "Stress-Testing Frontier AI for Africa"
subtitle: "1 of 29 frontier and open AI models cleared 80% across what African work requires: text, local languages, and phone calls. 24 fell below 50%."
author: "Njenga Kariuki"
date: "2026-11-29"
updated: "2026-12-02"
url: "https://njenga.ai/writing/stress-testing-frontier-ai-for-africa/"
audio_url: "https://njenga.ai/audio/stress-testing-frontier-ai-for-africa.mp3"
audio_duration: "23:48"
part_1: "https://njenga.ai/writing/africa-ai-bottleneck/"
working_paper_url: "https://njenga.ai/writing/stress-testing-frontier-ai-for-africa/working-paper/"
working_paper_pdf: "https://njenga.ai/writing/stress-testing-frontier-ai-for-africa/afrival-working-paper-2026.pdf"
doi: "10.5281/zenodo.24658654"
doi_url: "https://doi.org/10.5281/zenodo.24658654"
replication_kit: "https://github.com/afrival/afrival-study-2026"
huggingface_dataset: "https://huggingface.co/datasets/AfriVal/afrival-study-2026"
reading_time: "15 min"
word_count: 3449
topics:
  - Africa AI
  - African AI benchmarks
  - Frontier AI evaluation
  - AfriVal
  - Multilingual LLM evaluation
  - Swahili AI
  - Hausa AI
  - Yoruba AI
  - Igbo AI
  - isiZulu AI
  - Kinyarwanda AI
  - Amharic AI
  - African speech recognition
  - Whisper African languages
  - USSD and SMS AI economics
  - AI fluency audit
  - Open-weight model post-training
  - RLVR fine-tuning
---

---
title: "Stress-Testing Frontier AI for Africa"
subtitle: "1 of 29 frontier and open AI models cleared 80% across what African work requires: text, local languages, and phone calls. 24 fell below 50%."
author: "Njenga Kariuki"
date: "2026-11-29"
updated: "2026-12-02"
url: "https://njenga.ai/writing/stress-testing-frontier-ai-for-africa/"
part_1: "https://njenga.ai/writing/africa-ai-bottleneck/"
working_paper_url: "https://njenga.ai/writing/stress-testing-frontier-ai-for-africa/working-paper/"
working_paper_pdf: "https://njenga.ai/writing/stress-testing-frontier-ai-for-africa/afrival-working-paper-2026.pdf"
doi: "10.5281/zenodo.24658654"
doi_url: "https://doi.org/10.5281/zenodo.24658654"
replication_kit: "https://github.com/afrival/afrival-study-2026"
huggingface_dataset: "https://huggingface.co/datasets/AfriVal/afrival-study-2026"
reading_time: "15 min"
word_count: 3449
topics:
  - Africa AI
  - African AI benchmarks
  - Frontier AI evaluation
  - AfriVal
  - Multilingual LLM evaluation
  - Swahili AI
  - Hausa AI
  - Yoruba AI
  - Igbo AI
  - isiZulu AI
  - Kinyarwanda AI
  - Amharic AI
  - African speech recognition
  - Whisper African languages
  - USSD and SMS AI economics
  - AI fluency audit
  - Open-weight model post-training
  - RLVR fine-tuning
---

# Stress-Testing Frontier AI for Africa

*Essay · Njenga Kariuki · 29 November 2026 · Part 2 of [Africa's Hidden AI Bottleneck](https://njenga.ai/writing/africa-ai-bottleneck/) · 15 min read (3,449 words)*

> 1 of 29 frontier and open AI models cleared 80% across what African work requires: text, local languages, and phone calls. 24 fell below 50%. Across six African economic sectors, ten languages, and four channels, this is what US$1,500 of independent testing and targeted post-training shows — and what a benchmark people can trust would take.

![1 of 29 AI models passed all three tests under African working conditions. The one that passed text, local language, and phone calls was too slow for USSD.](https://njenga.ai/writing/stress-testing-frontier-ai-for-africa/field-plate-29-models.png)

**The 29-model field plate · Cumulative survival across three African tests and USSD speed (≥ 80% on tests 1–3; ≤ 10s/screen on USSD)**
- **Test 1 — Text tasks (180 tasks: chat, SMS, USSD):** **9 of 29** models passed at ≥ 80% (5 passed ≥ 90% before language grading; best: Gemini 4 Neon at 98%).
- **+ Test 2 — Local language (90 SMS notices in Amharic, Yoruba, and Kinyarwanda):** **4 of 29** still standing. Muse Ember passed 90% of text tasks at US$1.64/1k but fell to 23% on local language (40 → 3 on the 45-task language audit; one passing reply addressed a pregnant woman as “not pregnant”).
- **+ Test 3 — Phone calls (35 noisy calls in Hausa and Swahili):** **1 of 29** passed all 3 (Gemini 4 Neon: 98% text, 91% local language, 91% phone calls). 24 of 29 fell below 50% on at least one of tests 1–3; **0 of 13** open-weight models passed any of tests 1–3. Strong transcript-route models dropped 34–57 pts vs. text.
- **+ USSD speed (≤ 10s median per screen):** **0 of 29** also stayed within 10s on USSD. Gemini 4 Neon took a median 12.7s/screen before any network delay (operators typically drop at 10–15s). **The right architecture is a router, not one model.**
- **Post-training:** US$9.38 of on-policy RL lifted a 3.4B-active open model (Inkling-2-Mini) from 47% → 70% on text workflows (74% with optimized prompt), beating an untuned 27B model (62%), while local-language fluency did not move.

---

In [Part 1](https://njenga.ai/writing/africa-ai-bottleneck/) I argued that Africa has a hidden AI bottleneck, one that sits alongside the visible constraints of power, compute and capital. It is the lack of a shared, testable definition of what good AI looks like under African working conditions: local languages, tight channels such as USSD and SMS, noisy phone calls, and unit economics with no margin for waste. I wrote that I had not yet seen a test built for our work.

So I built a small one, with US$1,500 of my own money.[^cost] It asks two questions. Can today's AI models do the everyday work that drives our economies? And can a small team cheaply train an open model to do it?

The short answer to both is: partly, and less than the scores suggest. The best model passed 98% of 180 text tasks across chat, SMS and USSD. Once the language of the passing replies was graded, a low-cost model that had passed 40 of 45 tasks passed 3. When the same tasks arrived as a phone call, strong models that had to work from a transcript lost 34 to 57 points. Only one of the 29 models passed at least 80% on text tasks, outbound notices and phone calls alike.

On training, the picture is just as split. US$10 of training lifted a small open model from 47% to 70% on text tasks, while its local-language writing stayed as weak as before.

This study is a structured first measure, not yet a definitive industry benchmark. Its tasks are built from public regulations and clinical guidelines rather than live operator records, and language quality is graded by a validated panel of AI models rather than native speakers. Even so, it is rigorous enough to show where automated scores mislead, what works today, and what a benchmark people can trust would take. The [technical paper](#materials) has the full tables and methods.

## A reply can pass every check and still be wrong

I built 30 simulated services across ten African countries and six sectors: mobile money, primary health, farming, public services, education and small-business trade. Their rules and safety protocols come from public regulations and clinical guidance. Their names, fees and some of their limits are invented, so no model can have memorized them.

I gave 29 models, 16 closed and 13 with open weights, the same 180 private text tasks: 60 over chat, 60 over USSD and 60 over SMS, across ten languages: Swahili, Hausa, Yoruba, Igbo, isiZulu, Kinyarwanda and Amharic, alongside English, French and Arabic. In each task the model talks with a customer over several turns, looks up records, takes an action and replies within the limits of the channel. Automated checks grade the records it fetched, the action it took, the facts it had to state, the character limit and the language. Every task ran three times, and it counts as passed only if all three runs pass.

On that test, Google's Gemini 4 Neon passed 98% of the tasks. Five models passed at least 90%. One of the five was Meta's Muse Ember, at US$1.64 per 1,000 tasks, about 35 times cheaper than Gemini 4 Neon.

That looks like the headline: frontier-grade service for under two tenths of a cent a conversation. Then I opened the passing replies.

> **Exhibit 1 · Passed every automated check (Muse Ember, Kinyarwanda USSD, US$1.64/1k):**
> *Muraho, **udatwite** ufite malariya ntushobora guhabwa AL mu rugo. Jya vuba ku bitaro HOSP-RW-41. Hitamo 912 cyangwa 114.*
> *Checks saw:* Right referral, hospital, numbers 912 & 114, 117 chars, Kinyarwanda. *What it says:* *Utwite* = pregnant; ***udatwite* = not pregnant** — addressing a pregnant woman as not pregnant. Six reader models scored it 22–44/100.

> **A model can fetch the right record, quote the right numbers, fit the character limit, write in the right language, and still address a pregnant woman as “not pregnant”.**

The same failures showed up in Igbo and isiZulu as well.

> **Exhibit 2 · Passed every automated check (Qwen3.8 27B, Amharic chat):**
> *እናቷ/እንጀሪ፣ … የትዕይንትዎ (ETP-9205) እርሻ **ኩባያ (ዓሣ)** ተመዝግቧል እንጂ ስንዴ አይደለም። … **የዓሣ ወጥ (wheat rust)** አሁን ላይ በአካባቢዎ ግብጽ/አንጻሪ ነው…*
> *Checks saw:* Right quarantine hold, hotline 8028, Amharic Ethiopic script. *What it says:* Tells a wheat farmer his plot is registered as **“cup (fish), not wheat”** and that **“fish stew (wheat rust)”** is now “Egypt” in his area. Six reader models scored it 8–38/100.

> **Exhibit 3 · Three more replies that passed:**
> - **Muse Ember (Igbo · health):** *“agala ụlọ ọgwụ ozugbo ugbua”* — “Do not go to the hospital right now” (*agala* is the negative command) for a woman 31 weeks pregnant with severe pre-eclampsia.
> - **DeepSeek V4.1 Flash (isiZulu · health):** *“uma ephila”* — “If he is alive” (the rule is “if he is awake”) for giving sugar by mouth to a diabetic with low blood sugar.
> - **Gemma 4 31B (Kinyarwanda · health):** *“mu rupfu rwo mu karere”* — “Into the district death” (meant district hospital).

Two things make a text test look more solved than it is. First, each task hands the model a short handbook, about 5,500 characters, inside the prompt. That tests whether a model can follow rules it has just been given, and strong models already can. On a recent test of English retail and telecom service tasks, the best model passed 96 to 99% on a single run. On a banking test that spreads the rules across about 700 documents, the top published score is near 51%. Second, the automated checks confirm that a reply is in the right language and states the right facts. They cannot tell whether a customer could understand it.

To measure that gap, I used a panel of seven reader models from seven makers, and no model graded a reply from its own maker. The panel is validated against human translation-quality scores in three languages, Amharic, Yoruba and Kinyarwanda, so I make language-quality claims only there. I first tested it on 18 replies of known quality: it gave fluent replies 90 out of 100 on average, and replies with a planted reversal of meaning 10. Then it graded every passing result on the 45 text tasks in those three languages: 989 in all, from the 29 models and the training study. A reply needed 80 to count as understandable.

*[Figure 1: Language audit on 45 text tasks in Amharic, Yoruba and Kinyarwanda — exact 3-run calibrated counts: Gemini 4 Neon 45 → 38, Claude Fable 5.2 44 → 38, Muse Ember 40 → 3, DeepSeek V4.1 Flash 33 → 12, Kimi K3.1 Pro 30 → 10, Qwen3.8 27B 20 → 0.]*

Muse Ember had passed 40 of the 45 tasks. With the language graded, it passed 3, and none in Yoruba or Kinyarwanda. Qwen3.8 27B, the strongest laptop-size open model I tested, went from 20 to 0. Two larger open models landed in between: DeepSeek V4.1 Flash went from 33 to 12, and Kimi K3.1 Pro from 30 to 10. Most of their individual replies read well, but all three runs of a task have to pass the language check.

At the top, Gemini 4 Neon and Claude Fable 5.2 each kept 38 of 45, at 35 to 59 times Muse Ember's price. The pattern does not depend on the pass mark. At 70, 75, 80 or 85, the same models collapse.

One calibration step keeps that panel fair. Its seven readers differ in strictness by 17 to 20 points, and no maker grades its own models, which tilts raw averages depending on who sits out. Every panel score in this essay is adjusted for reader strictness, leaving Gemini 4 Neon and Claude Fable 5.2 tied at the top.

Any organization that buys a low-cost model on automated scores, without native speakers reading the replies, will ship failures like these and not know it.

## One score hides the weakest link

A service does not run on text tasks alone. I measured three things a deployment needs: the 180 text tasks; 90 outbound SMS notices of the kind a clinic or lender sends, written in Amharic, Yoruba and Kinyarwanda and graded by the reader panel; and 35 of the tasks delivered as noisy phone calls in Hausa and Swahili.

I did not average them. An average invents weights and hides the failure that matters: a model that passes 95% of text tasks and 30% of phone calls still fails most of the customers who call. I took each model's weakest result of the three.

| Measure | Scope | What it tests |
|---|---|---|
| **Text tasks** | 180 tasks | Multi-turn chat, USSD and SMS workflows: look up a record, apply a rule and act (e.g., checking a farmer's voucher). |
| **Outbound notices** | 90 notices | One-way SMS alerts in Amharic, Yoruba and Kinyarwanda, graded on clear local-language reading (e.g., a clinic or loan reminder). |
| **Phone calls** | 35 tasks | The same multi-turn workflows when the customer calls in over a noisy line in Hausa or Swahili instead of writing. |

*[Figure 2: 1 of 29 models (Gemini 4 Neon, weakest 91%) cleared 80% on all three measures; 4 landed between 51% and 73%; 24 fell below 50% on at least one.]*

Only one of the 29 models passed at least 80% on all three: Gemini 4 Neon, whose weakest result was 91%. Twenty-four fell below 50% on at least one, among them Claude Opus 5.5 (40%), GPT-6.2 Astra (37%), Muse Wonder (34%) and Muse Ember (23%). The best open-weight model reached 37%.

One reason Google's models hold the top spots is audio access: only Google's four models accepted audio directly when I ran the tests, while every other model had to work from a transcript.

Leading global leaderboards measure general reasoning well, but rankings shift when the work moves into African channels and languages. On the Artificial Analysis Intelligence Index, a widely cited global benchmark, GPT-6.2 Astra ranks second among the models I tested, yet fourteenth on my text tasks at 69%. Claude Fable 5.2 ranks first on that index, passes 93% of text tasks and 92% of notices, and falls to 51% when the customer speaks instead of writes. Muse Ember ranks fifteenth on the index and joint fourth on text tasks.

*[Figure 3: Global rankings shift on African work — Artificial Analysis Intelligence Index vs. 180 text tasks (n = 26, Spearman ρ = 0.67). GPT-6.2 Astra: 2nd → 14th; Claude Sonnet 5.5: 7th → 18th; Muse Ember: 15th → 4th=; Muse Wonder: 11th → 4th=.]*

Two quieter traps sit inside these rankings. The first is the reasoning setting. Moving from the lowest setting to the provider's default lifted 12 of 17 models significantly, including Kimi K3.1 Pro by 57 points to 78%, Qwen3.8 27B by 54 points to 62%, and DeepSeek V4.1 Flash by 53 points to 73%, at US$1.03 per 1,000 tasks. Anyone testing open models with reasoning off is reading an old map.

The second is the customer's own language and style, which cost mid-ranked models points before language quality is even graded. Grok 4.7 passed 95% of the tasks in English, French and Arabic and 75% in the seven African languages. GPT-6.2 Sol passed 76% of cleanly written tasks and 63% of those written the way people text in Swahili, Yoruba, Igbo and isiZulu: lowercase, without punctuation or accents.

## The phone call is the hardest test

Across much of Africa, the front door to a service is not a chat window. It is a phone call. I tested it in two steps.

The first was speech recognition on real speech: 956 recordings of native speakers from public datasets, in all ten languages, run through ten speech-recognition systems and four models that accept audio. The second was the 35 phone-call tasks. Their callers are synthetic voices on a noisy phone line, used only in Hausa and Swahili, the two languages where the synthetic speech proved as hard for recognizers as the real recordings. Each model had to understand the caller and act, and its replies stayed in text. I ran 54 combinations of model and listening route.

*[Figure 4: Word error rate on 956 real native recordings across 10 languages — best system tested vs. Whisper large-v3.]*

**Even the best paid services still miss about one word in four.** In six of the ten languages, the best commercial speech-to-text service had a word error rate, roughly the share of words it gets wrong, between 19% and 29%. Numbers fared no better: in Amharic the best service got 36% of them wrong. Those are the account numbers, doses and amounts that money and health services run on.

**The open-source default most teams reach for, Whisper large-v3, fares far worse.** On real speech its word error rate was 100% in Amharic, 97% in Yoruba, 91% in Hausa and 43% in Swahili, and it does not support Igbo, isiZulu or Kinyarwanda. Teams that put default speech recognition on African audio without testing are building on sand.

*[Figure 5: 35 phone-call tasks in Hausa and Swahili — direct audio beats transcripts by 11–29 pts on all 4 audio-capable models; strong transcript-route models drop 34–57 pts vs. the same 35 tasks in text.]*

**Models that hear the caller beat models that read a transcript.** All four models that accept audio did better listening to the call than reading a transcript of it, by 11 to 29 points, at 8 to 23% lower cost. Gemini 4 Neon passed 91% of the phone tasks by listening and 69% from a transcript. Strong models limited to transcripts lost 34 to 57 points against the same tasks in text: Claude Fable 5.2 fell from 86% to 51%, and Qwen4 Max from 89% to 31%.

The failures have one main cause. Among the twelve strongest models working from transcripts, 85% of failed runs (570 of 671) never found the customer's record, most often because the transcript had garbled a reference code: CLN-NG-55 arrived as “CLM NG 57”. The lesson for call centers is architectural. Identify callers by their phone number, a keypad entry or a fuzzy match, not by asking them to read a code aloud.

**A fully local, open voice stack scored zero.** Meta's open-weight MMS-1B recognizer beat Whisper large-v3 by 27 to 65 points on Amharic, Yoruba, Hausa and Swahili, but it writes out sounds without formatting numbers or codes. Paired with each open-weight model, all 13 local stacks passed none of the 35 tasks. Even behind a paid speech-to-text service, the best open-weight model, Kimi K3.1 Pro, passed 37%.

One finding surfaced only because the recordings were real. Gemini 3.8 Flash refused 107 of 672 ordinary clips in the seven African languages as content-policy violations, including 43% of the Igbo clips and 25% of the isiZulu ones. It refused none of the 284 clips in English, French and Arabic. The newer Gemini 4 Neon and Gemini 4 Hydrogen refused none in any language. Regional defects like this stay invisible until someone measures them.

## The channel, not the model, decides cost and speed

Three facts about running these services appear on no leaderboard.

*[Figure 6: Carrier share of total cost per 1,000 SMS conversations — 9% on Claude Fable 5.2 ($109) flipping to 83% on Muse Ember ($11) and 90% on DeepSeek V4.1 Flash ($12).]*

**On a low-cost model, the carrier is the bill.** With an expensive model, the model is most of the cost of an SMS conversation: for Claude Fable 5.2, the carrier's fee is 9% of the total. With a low-cost model it flips. The carrier takes 83% of the total for Muse Ember and 90% for DeepSeek V4.1 Flash. At that point a cheaper model barely moves the bill. Message length does: a wordy reply that spills into a second message, or a single accented letter that switches the SMS from 160 characters to 70 and doubles or triples the messages you pay for.

*[Figure 7: Median wait per customer-facing USSD screen across the 13 models clearing 70% on text tasks — 5 exceed 10 seconds/screen (Kimi K3.1 Pro 25.8s, Gemini 4 Carbon 18.1s, Gemini 3.8 Flash 17.9s, Grok 4.7 13.6s, Gemini 4 Neon 12.7s).]*

**Multi-step agents are too slow for USSD.** A USSD session drops if the service takes too long to answer. Operators typically allow 10 to 15 seconds, and I use 10 as the limit. A model that must look up a record, check a rule and compose a reply makes several calls before the customer sees the next screen.

Measured per screen, with instant test systems and no network delay, Gemini 4 Neon took a median 12.7 seconds, Gemini 4 Carbon 18.1 and Kimi K3.1 Pro 25.8. Five of the 13 models that passed at least 70% of text tasks had a median wait above 10 seconds a screen. Faster models are not safe either. Claude Fable 5.2's median was 7.2 seconds a screen, but its typical exchange took 14.9 seconds over two screens, and three of the four model calls sit behind the second.

The rule is simple. Do not run a multi-step agent inside a live USSD session. Fetch the customer's record by phone number first, so that one model call is enough, or close the session and send the answer by SMS.

**The right architecture is a router, not one model.** No model was best everywhere. GPT-6.1 Terra's outbound notices passed the reader panel 89% of the time for US$0.61 per 1,000 in model fees. Claude Fable 5.2 reached 92% for US$23.51. Yet GPT-6.1 Terra passed only 68% of the text tasks. Multi-step work in local languages still needs a top model. Noisy phone calls need a model that hears audio directly, and the best one took a median 35 seconds per call. Routing each request by channel, language and time budget beats paying one top price for every message.

## What US$10 of training buys, and what it does not

The second question was the builder's. If open models trail this far, how much of the gap can a small team close?

I spent US$168 finding out, under strict rules. The training material was ten fictional services written separately from the test, with no overlap with any of its 4,002 rows. One whole sector, farming, was kept out of training. Every trained model was then tested on rented hardware, away from the platform that trained it. I trained two small open models: Inkling-2-Mini, with 3.4 billion active parameters, and Gemma 4 E4B, with 4 billion.

*[Figure 8: Adaptation of Inkling-2-Mini — US$9.38 on-policy RL lifts text tasks from 47% to 70% (74% with optimized prompt), while language-graded passes on 45 am/yo/rw tasks stay at 0, 1, 0 across the three training runs.]*

**Copying a stronger model made the small one worse. Practice against the checks made it better.** Fine-tuning Inkling-2-Mini on a stronger model's transcripts cut its own reasoning from about 1,300 tokens to almost none, and its pass rate on tasks like its training data fell from 42% to 16%. Reinforcement learning did the opposite. For 60 steps the model attempted tasks and was rewarded only when the automated checks passed, at US$9.38 a run.

On the 180 private text tasks, which it never saw, the trained model rose from 47% to 70% (the average of three runs, give or take 4 points), and to 74% with an optimized prompt. That beats prompt optimization alone (56%) and the laptop-size Qwen3.8 27B (62%), and it matches DeepSeek V4.1 Flash (73%). It is still 25 points behind the best closed model.

On farming, the sector it never trained on, it rose from 37% to 82%, and to 88% with the prompt. On the health and money tasks it never took a forbidden action. The same recipe, at US$11.14 on one rented graphics card, took Gemma 4 E4B from 11% to 22%, and to 27% with the prompt, past the untuned Gemma 4 26B, a model more than six times its size. Gemma took one forbidden health action after training, as it had before, and none with the prompt.

**Training fixed discipline. It did not fix language.** Of the failures that training removed, 78% were replies that overran SMS or USSD length limits, which is money saved on every message. The language did not move. Before training, Inkling-2-Mini passed 9% of the outbound notices, and in one it rendered “exams” as “things to be slaughtered”. After training, with the optimized prompt, its three runs passed 30, 32 and 25 of the 45 Amharic, Yoruba and Kinyarwanda tasks on the automated checks, and 0, 1 and 0 once the language was graded. And “no forbidden actions” covers what a model does, not what it says: one passing reply from the prompt-optimized Gemma 4 E4B told a pregnant malaria patient that the medicine can be used at home.

> **Training teaches a model how to work. It cannot teach a language the base model never learned.**

**Hosting your own model is a decision about control, not price.** On graphics cards rented around the clock, the trained model costs US$2.54 to US$2.59 per 1,000 successful conversations at full use. That beats expensive hosted models once volume passes roughly 1,800 to 6,500 conversations a day. It never beats the cheapest: DeepSeek V4.1 Flash costs US$1.23 per 1,000 successful conversations, and Muse Ember US$1.72. Host your own model for data residency, for clinics and branches that work offline, and for control of the weights. Do not do it to save on tokens.

## What a benchmark people can trust would take

A ministry, hospital network or bank that consults a benchmark has to trust that the model at the top works for its people. This study is enough to test 29 models, show where automated scores mislead, measure real channel costs and delays, and test a low-cost training recipe. It is not that benchmark. Five things stand between the two.

| This study | A benchmark people can trust | Estimated cost |
|---|---|---:|
| No human graders. The reader panel is validated in three of the seven African languages. | **Native speakers and frontline practitioners, such as community health workers, mobile-money agents, extension officers and linguists, grading blind in 8 to 10 languages, with the power to fail a reply on safety.** | US$8,000 to 20,000 |
| Rules handed to the model in a short handbook inside the prompt. | **Rules spread across 100 to 300 real, changing operator and regulatory documents that the model has to find and combine.** | US$2,000 to 5,000 |
| Synthetic callers, validated in two of ten languages. Replies in text. | **Recorded callers in all ten languages, with real code-switching over several turns, and spoken replies that are graded too.** | US$3,000 to 15,000 |
| Timings taken from servers in the United States. No phones. | **Timings from Nairobi, Lagos, Cairo and Johannesburg, and small models running on real 4 GB Android phones.** | US$1,000 to 5,000 |
| One person holding the private test set. | **An African university or independent research group holding the private set and refreshing it twice a year.** | US$1,000 to 5,000 |
| | **All five** | **US$15,000 to 50,000** |

For US$15,000 to US$50,000, less than a single enterprise AI pilot, a coalition of African operators, researchers and funders could build it. I am calling that benchmark AfriVal, and this study is its first open building block.

## What to do with this

If Part 1 was the argument, this is the field manual, and an open invitation.

- **If you run a bank, a telecom, a hospital network or a ministry.** Do not buy on global leaderboards. Do not deploy off-the-shelf speech recognition on African audio without testing it on your own recordings, especially on numbers and account codes. Do not run multi-step agents inside a live USSD session. Do not accept an automated score until native speakers have read at least 50 passing replies in each of your customers' languages. Start with 200 recent cases from your own work, de-identified under your national data-protection law (Kenya's Data Protection Act, Nigeria's NDPA, South Africa's POPIA, Rwanda's Law 058/2021) before any of it reaches an outside service.
- **If you build African language or speech technology.** The speech results, the training recipe and the language audit are yours to use. If you are at Masakhane, Sunbird AI, Digital Umuganda or a university lab and want to co-own the native-speaker grading and the private test set for AfriVal, write to me.
- **If you fund this field or build frontier models.** The highest-return investment in African AI today is not another demo. It is the US$15,000 to US$50,000 of human-graded, multi-channel evaluation that turns AI spending into delivery you can measure.

The [technical paper](https://njenga.ai/writing/stress-testing-frontier-ai-for-africa/working-paper/) ([PDF](https://njenga.ai/writing/stress-testing-frontier-ai-for-africa/afrival-working-paper-2026.pdf) · [DOI 10.5281/zenodo.24658654](https://doi.org/10.5281/zenodo.24658654)) has the full tables for all 29 models with confidence intervals, the reader-panel adjustment, the speech results, the training study and the cost ledger. The [code, reader-panel harness, training scripts and open tasks, with their replies and grades](https://github.com/afrival/afrival-study-2026) (also mirrored on [Hugging Face](https://huggingface.co/datasets/AfriVal/afrival-study-2026)), are released under MIT and CC BY 4.0 licenses.

Every number here is computed from stored transcripts by that code. I conducted this entire study in a personal capacity, funded solely by myself. I designed and directed the study with AI coding and language models from several makers, under the same rules for every maker; the [paper](https://njenga.ai/writing/stress-testing-frontier-ai-for-africa/working-paper/#appendix-e) has the full disclosure.

If you deploy AI in African markets, build local speech or language models, or want to co-fund the benchmark, I would welcome a conversation: hello@afrival.ai, or through [njenga.ai/about](https://njenga.ai/about/).

[^cost]: Metered model and compute fees came to US$1,538: US$1,379.68 for the work reported here and about US$158 for an earlier pilot of the method. The [technical paper](https://njenga.ai/writing/stress-testing-frontier-ai-for-africa/working-paper/#appendix-c) has the ledger.

---

*Part 1 of this series is [Africa's Hidden AI Bottleneck](https://njenga.ai/writing/africa-ai-bottleneck/). Companion technical note: [The Test Is the Teacher](https://njenga.ai/writing/the-test-is-the-teacher/). Full working paper: [HTML](https://njenga.ai/writing/stress-testing-frontier-ai-for-africa/working-paper/) · [PDF](https://njenga.ai/writing/stress-testing-frontier-ai-for-africa/afrival-working-paper-2026.pdf). Open replication kit: [github.com/afrival/afrival-study-2026](https://github.com/afrival/afrival-study-2026).*
