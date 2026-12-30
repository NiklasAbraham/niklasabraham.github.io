%% Part VIII | What the number is worth

## quality | Quality | The most downloaded are often not the best

{{fig:quality}}

The figure compares 27 embedding models by a common test: finding the right passage in ten collections of English texts. {r:mteb} If downloads were a sign of quality, the dots would climb from left to right. They fall. The connection is weak and the selection small and made by hand, but nothing in it speaks for the opposite.

| Job and test | Often downloaded | Score | Better at the same job | Score |
|---|---|---|---|---|
| Search, ten BEIR tasks {r:mteb} | all-MiniLM-L6-v2 | 0.387 | Qwen3-Embedding-0.6B | 0.530 |
| Reranking, MTEB English {r:ettin} | ms-marco-MiniLM-L6-v2 | 0.508 | ettin-reranker-32m-v1 | 0.578 |
| Speech to text, word errors, less is better {r:asr} | whisper-large-v3 | 8.24% | cohere-transcribe-2.0 | 4.97% |
| Forecasting, GIFT-Eval {r:chronos3} | chronos-2 | 51.5 | chronos-3-base | 56.5 |
| Naming pictures, ImageNet without training {r:openclip siglip} | CLIP ViT-B/32 | 63.3% | SigLIP 2 B/32 | 74.0% |
| Text encoder, 15 BEIR tasks {r:modernbert} | BERT-base | 38.9 | ModernBERT-base | 41.6 |
| Picture from text, OneIG English {r:zimage} | Stable Diffusion XL | 0.316 | Z-Image-Turbo | 0.528 |

Except for the speech board, the search test and the value for CLIP, the scores come from the maker of the newer model, who has an interest in them. The old models keep some advantages. MiniLM is among the smallest and fastest of its kind, Whisper knows up to 99 languages, and chronos-2 can be trained further, which chronos-3 cannot yet.

Three weaknesses do not show in any score. The first is **silent cutting**: all-MiniLM-L6-v2 reads the first 256 word pieces of a text, some of its relatives 128, and drops the rest without a message. Whoever searches long documents with it searches their beginnings. The second is **code in the download**: files that end in .bin, .pt or .pth can execute commands when they are opened. The third are **copies that nobody has tested**: two compressed files with the same name can differ in quality, and several publishers name neither a person nor a country.

> Good or not, one more thing decides whether a model may be used at all.

## licences | Licences | Free to fetch is not free to use

{{fig:lic}}

Of the 200 most downloaded models 36 are not simply free to use: some may not be used commercially, some set conditions, some state no licence at all, and six exclude the European Union. The case with the widest reach is MiniMax-H3, the strongest climber among the video models and one of the ten most downloaded of all. Its licence excludes use in the European Union, the United Kingdom, South Korea and the United States, and that includes what the model produces. {r:minimax} A company in Berlin or London that puts it into a product needs a separate agreement. The voice filter quail-voice-focus is another trap. It lies openly on the Hub, and its licence says that "Public availability or download alone grants no rights". {r:aicoustics}

On the Hub as a whole the most frequent licence is none.

{{fig:hublic}}

62% of all models do not say under which licence they stand. Without a licence the author keeps all rights, and others may not simply copy or change the work. {r:nolic} It matters less than it sounds, because these models draw only 7% of the downloads. The two most permissive licences, Apache and MIT, cover a quarter of the models and 77% of the downloads. But licences are inherited, and the gaps with them: a study of July 2026 followed 232,000 chains from data set to model to finished application and found that 62% of them pass through at least one piece without a stated licence. {r:chains}

{{fig:likes}}

A last comparison shows how far use and affection are apart. For each like that somebody has given, an embedding model has about 13,300 downloads a month, a GGUF file 7,000. Likes come from people who have an account and an opinion. Downloads come mostly from programs.

> What to do with all this, in one table.

## choose | Choosing | Where to start instead

Downloads show what is built into software and what others build on. They do not show what is good. For somebody with one graphics card of 24 gigabytes, these are places to start in December 2026.

| Job | Start with | Why, and what to watch |
|---|---|---|
| Search in documents | Qwen3-Embedding-0.6B | 0.530 against 0.387 for MiniLM; the version with 8 billion parameters reaches 0.606. Without a graphics card: granite-embedding-small-english-r2 with 0.466 {r:mteb} |
| Sorting the hits | ettin-reranker-32m-v1 | tiny, English, scores by its maker {r:ettin} |
| Chat, pictures, code | Qwen3.8-27B in 4 bits | Inkling-2-Mini is level in its maker's own tests, its card recommends 32 gigabytes {r:inkling} |
| Speech to text | parakeet-tdt-0.6b-v3 | 7.0% word errors, 25 languages; cohere-transcribe-2.0 has 5.0%. Mostly English tests {r:asr} |
| Text to speech | Kokoro-82M | chosen for size and licence, there is no common test |
| Pictures | Z-Image-Turbo | Apache licence, Qwen-Image-2.1 may not be used commercially |
| Video | Wan 2.2 | Apache licence, chosen for that alone |
| Forecasting | chronos-3-small | stay with chronos-2 if it has to be trained further {r:chronos3} |

Whoever runs a program that still searches with all-MiniLM-L6-v2 gains the most with the least work: change one setting and index the documents again.

> What remains, in a few sentences.
