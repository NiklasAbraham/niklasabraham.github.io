%% Part I | What is counted

## hub | The Hub | A public shelf for models

A trained AI model is a file, or a handful of files: millions or billions of numbers and a short text that says how to use them. Whoever wants to give a model away needs a place to put it. For most of the world that place is the Hub of the company Hugging Face. It holds 3.3 million models, and beside them collections of training data and small demonstration programs. The company counted 13 million users in 2025. {r:spring} Everything that is public can be fetched without paying, mostly without an account.

The models behind ChatGPT, Claude and Gemini are not there. Their makers keep the files and sell answers. What lies on the Hub is the other half of AI, the **open models**: GPT-2, Llama, Qwen, Whisper, Stable Diffusion and a long tail of small helpers. How much they are used is hard to see, because a model that runs on somebody's own computer reports to nobody. The one public number is the count of downloads that stands on every model's page. It is quoted in the press, in studies and in the rankings of countries and companies.

This article takes that number apart. It uses a public archive that keeps the counts of all models day by day. {r:hubstats}

> Before counting anything, it helps to know what the counter counts.

## download | A download | A download is a question, not a person

The Hub counts requests. Every request for certain files adds one, and that includes a request that only asks whether the file has changed since last time. For most models the file that counts is a small text called config.json. {r:hubdocs}

This has odd results. A server that is started afresh a thousand times a day adds a thousand. A person who fetches a model once and works with it for a year adds one with the newest libraries, and one more at every start with an older one. A question put to a model on a company's server adds nothing. And the rule is not the same for all:

| What is fetched | What adds to the count |
|---|---|
| Most models for Python programs | each request for one small file, usually config.json |
| GGUF, the format of chat programs for home computers | each request for any of the model files, so a set of twenty sizes counts twenty times |
| Picture models for ComfyUI, speech models for Apple devices | each model file |
| Data sets | requests from one address within five minutes count once {r:datasetdocs} |

So a download is neither a user nor an installation. It is a knock on the door. Whether the visitor is a person, an office server or a test that runs every ten minutes, the counter does not say. The archive gives some hints all the same, and a later part follows them.

> The rule also depends on the visitors. In summer 2026 many of them learnt to knock less.

## asking | The libraries | When programs stopped asking

Hardly anybody fetches a model by hand. A few lines of Python call a **library**, and the library gets the files. Until the summer such a library asked the Hub about every single file at every start, even if all of them were on the disk already. From July on the makers of the large libraries changed that. Now one question settles whether anything is new, and if not, no request is counted. {r:hub126 tf518}

{{fig:requests}}

Loading MiniLM, the most downloaded model of all, took 35 requests before and 9 after. {r:st61} It is a sensible change. It saves time and spares the servers. It also breaks the comparison of the counts before and after.

How much of the fall of the old models does it explain? An obvious suspicion is: all of it. The model researcher Nathan Lambert puts the effect at 40 to 50%. {r:lambert} The public download numbers of the Python packages allow a test, because they show week by week how many installations already carry the new version. {r:clickpy} The last column of the table gives that share for December.

{{fig:clients}}

| Library | Changed in | Released | Share in December |
|---|---|---|---|
| vLLM {r:vllm vllm028} | 0.28 | 26 August | 42% |
| Transformers {r:tf518 tfrel} | 5.18 | 30 September | 28% |
| Diffusers {r:diffusers difrel} | 0.41 | 6 October | 34% |
| Sentence Transformers {r:st61 strel} | 6.2 | 21 October | 26% |

The timing does not fit the suspicion. The models for Sentence Transformers had already lost half of what they were to lose when their library shipped the change on 21 October. And by December only a quarter to two fifths of the installations had the new version at all.

{{fig:explain}}

This is a small calculation to play with. The slider sets how many program starts find the model on the disk already, which nobody outside knows. With a quarter to three quarters of them, the change explains between 159 and 477 million of the 904 million monthly downloads that the old Python models lost, that is **18 to 53%** of the fall. If every start found its files on the disk, it would be 70%. Unless the heaviest users were the first to update, something else is happening as well.

{{fig:installs}}

It does not look like the libraries were abandoned. Between September and December the package downloads of Transformers rose by 28%, while the counted downloads of the old models made for it fell by 35%. Installations are no headcount either, since automatic builds and copies are in there. But two gauges of the same thing that point in opposite directions are a warning against reading either of them alone.

{{fig:library}}

Not everything fell. Models for the tools of home users grew, and so did models for programs in the browser. Diffusers received the change and rose nevertheless. The honest summary is that the counter was changed while the thing it measures was changing too.

> The change in the libraries was made on purpose. Other breaks were accidents.

## faults | Faults | When the counter itself was wrong

The count for June 2026 is almost 30% below that of July. In a public forum users noticed that the lifetime count of some models went down, which should be impossible. An employee of Hugging Face confirmed "a regression in our analytics, leading to incorrect numbers for some repos from June 1st to 7th". {r:june} In the archive the lifetime counts of 43,000 models that can be followed through those days lost 290 million downloads between 12 and 13 June, while the fault was being repaired. For this reason every comparison here begins in July.

Names are a second trap. When an account renames a model, the ranking shows a death and a birth. 1,033 of the models followed here changed their name between June and December. They were linked by an internal number that stays the same. Without that, several picture models would seem to have been invented in October.

The third is that the rules themselves are changed. On 19 November the Hub began to count a new file format, and a single model went from 17 downloads to 8.3 million within a month. {r:basalt}

> With these warnings in hand, the shelf can be looked at as a whole.
