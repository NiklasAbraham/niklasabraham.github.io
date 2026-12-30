%% Part V | Who is asking

## weekend | Weekends | Offices close on Saturday, servers do not

Hugging Face can see where a request comes from. The public cannot. But the archive takes a picture of all counts every day, and the days of the week give something away. People go home on Friday, and the programs that they start at work fall silent with them. A server does not know what day it is. A private computer is busiest when its owner has time.

{{fig:calendar}}

The tiny test models are the best sample of working life on the Hub. Software projects load them when a developer changes something and the automatic tests run. {r:tftests} In a typical week they are fetched 35% less on a Saturday or Sunday than on a day between Tuesday and Thursday. Even machines keep office hours if people at work set them going.

The installations of the software follow the same rhythm. Transformers is installed 30% less at the weekend, Sentence Transformers 34%. {r:clickpy} The models that are loaded with this software lose far less.

{{fig:weekend}}

All models together lose 7% at the weekend. Embedding models lose 10%, raw text encoders 17% and models that read documents 21%, so the last two still have something of an office about them. Models for pictures, videos and speech output lose nothing. The single files for ComfyUI, the picture tool that many people run at home, are fetched 5% more. Among single models, BERT loses 21% and MiniLM 13%, while the video model Wan 2.2 gains 16%.

How large the dips are depends on how the pictures of the archive are matched to the days. If that match is off by a day, the dip of the test models shrinks by half or more. The order stays the same in every variant that was tried: test models at one end, pictures, videos and speech output at the other.

The distance between the two yardsticks and the models is the point. Installing is something that happens during work. Fetching a model happens to a large part without anybody at work: in services that run all week, in containers that restart, and on private computers.

> One pattern can be chance. Christmas offers a second test.

## christmas | Christmas | What is fetched when nobody works

From 24 to 29 December most offices in Europe and America stand still. The figure compares these six days with the same weekdays between 1 and 15 December and sets the result beside the weekend.

{{fig:home}}

All models together were fetched 5% less. The test models lost 29%, text-only chat models 18% and embedding models 14%. Models that make pictures gained 39%, those that make videos 47%, speech output 12%. The largest gains at Christmas belong to groups that do not dip at weekends. That is what private use would look like. The chat models in the format for home computers held their level, with 1% more, while all other formats together lost 6%.

It is one Christmas and six days, and a new release can lift a whole group in the same week. The other holidays of the autumn show less. Around the American Thanksgiving the counts hardly moved. In the first week of October, when China has its longest holiday of the autumn, models of Chinese origin were fetched 8% more than in the two weeks after, but all models together rose by 9%. No holiday can be read from that, and nothing here shows in which country a model is used.

> It would be tempting to turn this into three numbers.

## limits | Limits | Why there is no percentage here

So much for machines, so much for offices, so much for homes: the data do not carry such a division. One ratio cannot be split into three unknown shares, and a model that is used in offices during the week and at home on Sunday looks exactly like a server that never sleeps. Where the line is drawn decides the answer. Between 12 and 30% of all downloads go to models that are clearly fetched more in midweek, and between 17 and 28% to models that are fetched more at the weekend, depending only on whether a difference of 5, 10 or 15% counts as clear.

One thing was expected and not found, namely a model that is fetched as evenly as clockwork. If very many people asked independently of each other, the count of a large model would hardly change from one Wednesday to the next. Of 7,257 models with enough weeks not a single one is that even. The steadiest large one, a search model from Facebook called Contriever, still varies 63 times as much. Downloads come in bundles: one start fetches several files, and one company starts a thousand servers at once.

And the counter has its own days off. For 3 December 70% of the counts stood still, chronos-2 among them. A day later it had gained 9.6 million at one stroke. A single day therefore proves nothing, which is why the weekends above are given as the median of ten weeks.

> What can be said with more certainty is how large the fetched models are.
