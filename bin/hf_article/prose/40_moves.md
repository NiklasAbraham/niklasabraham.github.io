%% Part IV | What moves

## still | The balance | A total that stands still, a list that does not

The Hub counted 2.97 billion downloads in the thirty days before mid-July and 3.08 billion in those before mid-December. That looks like calm. Underneath, about half of the total was exchanged.

{{fig:fall}}

Older models that fell lost 1.5 billion downloads together. The hole was filled from three sides: by new models, most of them in the file format for home computers, by a broad rise of some older ones, and by eight single models that jumped. A jump means here that at least 60% of all the rises of a model fell into one month and that this month added five million or more. Without those eight, the models on this list would have lost 9%.

{{fig:movers}}

The figure can count in three ways, and the choice changes the winner. By single repository, chronos-2 and whisperkit lead. If every copy is credited to the model it was made from, Qwen's newest models come first. By family, Qwen gained most, from 495 to 678 million, followed by Whisper, Chronos and MiniMax. BERT and its relatives fell from 369 to 171 million, the MiniLM group from 467 to 272, Llama from 84 to 34 and Gemma from 151 to 111.

{{fig:phase}}

For BERT and MiniLM a part of the fall is the change in the libraries. For Llama and Gemma ageing is the likelier reason. The data cannot separate the two.

> Sums hide when it happened. The weeks show it.

## steps | Steps and slides | The shape of a curve gives its cause away

A curve that climbs for weeks and slows down looks like many people who hear of a model one after the other. A curve that jumps within two days and then runs flat looks like one program that was changed, or one large user who switched something on.

{{fig:lines}}

| Model | What happened | What is known about the cause |
|---|---|---|
| Qwen3.8-Flash-Next-Basalt | from 17 downloads to 8.3 million after 19 November | documented: on that day the Hub began to count this file format {r:basalt} |
| gte-multilingual-base | from 28,000 requests on one day to 317,000 on the next, 22 November | documented in part: on 21 November its publisher changed the configuration, and with it a widespread server program could no longer load the model {r:gte tei}. One operator wrote that the program "crash-loops on any node that starts or restarts it" {r:citadel}. A failed start can fetch the counted file again |
| whisperkit-coreml | from 0.4 to about 4 million a day between 29 and 31 October, then flat | in part: every model file counts, and at least one app asked for all of them at every launch, as its developer noted when repairing it {r:whisperkit slovo}. Which app caused the jump is not known |
| wav2vec2, Japanese | from 0.2 to 0.6 million a day on 21 August, stable since | in part: the transcription tool WhisperX loads it for Japanese {r:whisperx}. Its models for other languages, taken together, did not jump with it, so this is probably one user |
| chronos-2, in AutoGluon's copy | from 1.3 to 4.1 million a day between 19 and 22 November | none found. The forecasting tool AutoGluon loads this copy by default {r:chronossrc}, but none of its releases falls into these days {r:autogluon} |
| electra-base-discriminator | from 1.7 million a day to 3,000, overnight, on 13 or 14 October | none found. One source stopped |

{{fig:days}}

The second row deserves a moment. What looked like the success of the month may in part have been a program that fell over, started again, asked for its files and fell over once more. Nobody outside can say how large that part was. Together the eight models that jumped hold 11% of all downloads in December. More than a tenth of the number that is read as the pulse of open AI sits on eight models whose counts leapt within days, and for about half of them no cause has been found.

{{fig:strip}}

> Jumps are the exception. Most models have their best week early and then fade.

## new | New models | How fast a new model spreads

{{fig:vintage}}

Models that did not exist on 17 July hold 23% of December's downloads. The oldest group, everything from before March 2022, fell from 1.1 billion to 631 million. The year 2025 is only up because chronos-2 belongs to it.

{{fig:race}}

The newest success spread faster than the earlier ones. Qwen4-35B, with all its copies, passed 114 million downloads within two weeks. Its predecessor Qwen3.8-27B needed seven weeks for that and the video model MiniMax-H3 more than thirteen. A part of this is the packaging: a model that other people repackage in twenty sizes is counted twenty times when somebody fetches the whole set.

{{fig:generations}}

New generations do not replace the old ones at once. They are laid on top. In December the servers were still handing out six generations of Qwen side by side, and the older ones thinned out slowly.

> So much for the spread in weeks. The year as a whole can be drawn as a staircase.

## class | The class of 2026 | Fifty releases, two dates, and a ranking that turns over

Which of the open language models released in 2026 was downloaded most? Maddy Arvapally, founder of Herogpu, drew the answer as a staircase with a circle for each model. {r:herogpu} The idea and the form are theirs; the version below was drawn anew from our own count, and the second view, with all copies, was added here. The two counts agree: 865.7 million downloads for 27 December in the original, 866.4 million here for the same day, although a few of the smaller models differ.

The staircase goes up by one step for each of the fifty leaders, on the day it came out. The area of a circle is the number of downloads from that day to 1 January 2027. {r:hubstats}

{{fig:class2026}}

Counted the usual way, one repository of the maker for each release, the fifty have 872 million downloads. Half of them, 437 million, belong to eight models that came out on two days: four small Qwen models on 2 March {r:qwenlog} and four Gemma models on 2 April. {r:gemma4} The other 42 share the second half. The largest of the eight has about 31 billion parameters, so each can run, compressed, on one good graphics card. The 17 giants among the fifty, with more than 200 billion, hold a third of the places and 17% of the downloads.

Then press the second button. It adds everything that was built from a model and names it: compressed versions, conversions, retrained ones, most of them made by others. The same fifty then have 3.1 billion downloads instead of 0.87. The fifty leaders by this count have 3.5 billion, and the order turns over:

| Model | Maker's repository | Rank | With all copies | Rank |
|---|---|---|---|---|
| Qwen3.8-27B | 29 million | 8 | 424 million | 1 |
| Qwen3.6-35B | 40 million | 6 | 293 million | 2 |
| Qwen4-35B | 0.6 million | not in the fifty | 234 million | 3 |
| Qwen3.5-9B | 82 million | 1 | 232 million | 4 |
| Gemma 4 31B | 81 million | 2 | 210 million | 7 |

Qwen4-35B shows how much the usual count can miss. It was four weeks old on 1 January and already third, while its maker's own repository stands at rank 100. Ten of the fifty places change hands in this way. Alibaba gains most from it: its Qwen models have 44% of the downloads in the first view and 58% in the second, Google's share falls from 30 to 23%. Copies are counted generously, though: four in ten of these downloads go to repositories with GGUF in their name, the format in which every file counts. The truth about use lies somewhere between the two views, and nobody outside Hugging Face can say where.

{{fig:race90}}

A sum since release also favours whoever came out early. Qwen3.5-9B had ten months to collect, Qwen3.8-27B less than five. If every model gets the same ninety days, the two large Gemma models lead among the makers' repositories, and Qwen3.5-9B is fourth. With copies Qwen3.8-27B is far ahead: 264 million in ninety days, almost three times as many as the next.

{{fig:fade30}}

The last figure asks when the downloads fell. The eight leaders had their best time in the summer, with 56 to 57 million in the thirty-day counts from mid-July to mid-August. In the thirty days to 1 January it was 21 million. The fifty models as a whole were fetched more than ever, 427 million times in those thirty days, but nine in ten of these requests no longer went to the maker's main repository. In April it was six in ten.

All models uploaded in 2026, of every kind, drew 41% of the Hub's downloads in the last thirty days of the year. The rest went to older ones.

!!! What counts as a release here
Models that chat or write, published in 2026 by the group that trained them. A base model and its instruction version count as one release. Left out are helpers that only speed up another model, models that only read documents, translate or answer medical questions, and retrainings by private persons. Ornith is trained on top of Qwen and Gemma, as its card says, {r:ornith} and is kept as a release of its own. The release day is the one the maker names, or else the day on which the archive first lists the model and others begin to copy it, which can be off by a day or two. For a few models from January and February it comes from press reports or from the day the repository was made. Copies are credited to the model their uploader names.
!!!

> What rises fast can fall fast, and that can be measured.

## fade | Fading | Half are past their best after a month

{{fig:survival}}

Take all models that reached at least 10,000 downloads a day at their best and ask how long it took until they had lost half of that. For new models outside the format for home computers the median is four weeks, for new ones in that format seven, for models older than 2026 six. The last figure includes the change in counting. Because the Hub always adds up thirty days, the true interest fades faster still. A study of November 2026 with another method finds the same direction: the median model loses about 68% of the downloads of its first week within ten weeks. {r:kaye}

{{fig:retention}}

At the top the turnover has sped up. From July to August, 86 of the hundred most downloaded models kept their place among the hundred. From November to December it was 75. Over the whole time 53 remained, and 26 of December's hundred had not been released in July.

MiniLM is still first. Below it most ranks have changed hands. The weight at the very top is shrinking as well: in July, 94 models made up half of all downloads, in December 161. The first alone fell from 8.5 to 4.8%.

> So far a download was a number. The next part asks who, or what, sends it.
