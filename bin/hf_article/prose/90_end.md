## remember | What to remember | Reading the number with care

- **A download is a request.** It counts how often programs ask, and only loosely how many people use something. Compare models of the same kind and format, never a GGUF file with an embedding model.
- **A steady climb looks like people, a step like a switch.** Before a jump is called a success, look at the days around it: was a rule changed, a default set, a server restarted?
- **In the summer and autumn of 2026 the counter changed.** Counts from before August and after October cannot be compared directly for models used from Python: by the estimate made here, a fifth to a half of their fall is the counter.
- **Much of it has no weekend.** Installing the software follows the working week, fetching the models does so far less. How many people stand behind the count cannot be calculated from it.
- **Much of the top is infrastructure.** Search helpers, detectors, speech recognisers and test models are fetched by other software. Most likely they stand there because somebody wrote them into a program.
- **The new part is local.** Copies in the GGUF format for home computers grew fivefold in five months, most of them made by third parties. One in six downloads of a language model goes to a copy whose name says that the refusals were taken out.
- **Ask who built it and who packed it.** The two answers name different countries, different companies and sometimes nobody.
- **High up is not the same as good or free.** For search, reranking, speech and forecasting there is a better open model than the most downloaded one, and 36 of the top 200 come with a licence that forbids or restricts something, or with none.

> How all this was counted, and what it cannot show.

## method | Method | How it was counted

- **Counts.** A public archive stores the state of the whole Hub once a day. {r:hubstats} The comparisons by month use the thirty-day counts of the 17th of each month from June to December 2026, for July of the 16th in some figures. The figures by week use 23 days, the chapters on days and weekends the daily files from October on. Counts for 25 December and some sizes come from the Hub itself. {r:api}
- **The class of 2026** uses the lifetime counts of 1 January 2027, added on 2 January, and the archive of 17 days from 1 April on. The first ninety days are read off a straight line between two of these days, or between the release and the first of them. A maker's compressed version that names no base was linked to its original by its name. Models that were deleted in the meantime are missing. The fault of June lies inside the series.
- **The list.** Where the text speaks of 78,000 models, it means all that were among the 30,000 most downloaded in at least one month from June on. They hold 96 to 99% of all downloads. The chapters on the whole Hub use all 3.3 million.
- **Two measures.** The Hub shows a sum over thirty days, which smooths every jump. Daily rates come from the growth of the lifetime count between two pictures. Over a month the two agree within about 4%.
- **Original and copy.** The original is what the uploader names as the base. Where the field is empty, a copy counts as an original. For some large cases the link was added by hand, for example for MiniLM and the Whisper conversions.
- **Country.** Assigned by hand by the AI, to the place where a project began. The accounts of Hugging Face itself count as American, the United Kingdom and Switzerland as European. By uploader 24% of the downloads stay without a country, by original 8%.
- **Task, family and format** come from labels and names by rule. Single models can be in the wrong place.
- **Size.** The Hub's own data on GGUF files are sometimes wrong by a factor of a thousand. Implausible values were replaced by the size in the name or that of the original. For 15% of the downloads in December no size is known.
- **Package downloads** come from the public logs of the Python package index, without known mirrors. {r:clickpy} On 24 August the index stopped counting requests for descriptions, so package numbers from before and after cannot be compared. {r:pypi}
- **Checks.** The totals, shares and the main dates were calculated a second time by another way from the raw files. Several AI models worked on the analysis, the text and the figures, and one that had not written the text compared it with the data. No human expert has reviewed it.
