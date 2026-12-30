%% Part II | The whole shelf

## tail | The long tail | Most models are never fetched

On 17 December 2026 the Hub listed 3,337,240 public models from 675,341 accounts. {r:hubstats} The usual rankings show the first few dozen. What does the rest look like?

{{fig:tail}}

For 1.46 million of these models, 44%, the counter shows not a single download in the thirty days before. For another million it shows one to ten, which can be the uploader's own test. At the other end stand 443 models with more than a million downloads. They are one in 7,500, and they make up 64% of all downloads. Hugging Face itself gave a similar picture in August: 1.5% of the entries draw 99.2% of the downloads. {r:summer}

The distribution was steeper in July. The hundred most downloaded models have fallen from 51 to 44% of the total, the first thousand from 83 to 75%, and the number of models with 11 to 100 downloads has more than doubled. Two things probably play a part: the new competition from copies and the shrinking count of the old leaders.

What are the models that nobody fetches? About a third of them are empty: 490,000 entries hold nothing but a readme file, a name put on the shelf without a book behind it. Many others hold a real model but lack the small file that the counter looks for. Of the models with weights but without this file, 55% have a lifetime count of zero, of those with it 1%. So a zero can mean that nobody came, and it can mean that nobody was looking at the door.

The growth of recent months took place down there. Between July and December the sum of all downloads rose by 103 million, and 102 million of these fell on models below the first 30,000. The top as a whole did not grow at all.

> So many models did not come from a few laboratories. Who puts them there?

## births | Growth | A flood of uploads

{{fig:births}}

In 2022, in the ten months for which the Hub kept dates, 71,000 of today's models were uploaded. In 2025 it was 1.10 million, and in 2026 up to mid-December 1.07 million. These are the models that still exist, so the older years were a little larger in truth.

Three in ten models name another model as their base. One in seven is an **adapter**, a small add-on that changes the behaviour of a large model without containing it. The other seven in ten name none, and that does not mean that they were built from nothing: many uploaders leave the field empty.

The sharp peak in the autumn of 2024 is the work of a few programs. Within seven weeks 91,000 adapters appeared, and ten accounts uploaded 60% of them. Their names consist of a base model and a time stamp, one after the other, by the thousand. What they were for is not written anywhere. The number of uploads says as little about effort as the number of downloads says about people.

{{fig:publishers}}

Who uploads can only be said for a part. Lists of organisations cover 9% of all models, and these draw 77% of the downloads. Another 84 much used private accounts were looked at one by one. They draw 15%. Companies hold 2.7% of the models and 41% of the downloads, universities 1.4% and 11%. The great mass comes from accounts of which nothing is known, most of them probably private persons, and draws 9%. {r:hubstats orgs}

Beside the models stand 1.19 million data sets and 1.56 million Spaces, small programs that anybody can try in the browser.

> The total since the beginning tells a story of its own.

## alltime | Since the beginning | The ghosts at the top

Beside the count for thirty days the Hub keeps one for the whole life of a model. All models together have reached 82.6 billion downloads. MiniLM leads with 4.4 billion, followed by BERT with 3.3 billion.

{{fig:alltime}}

Third is a model that hardly anybody outside its field knows: a classifier for sounds from the Massachusetts Institute of Technology, with 2.2 billion downloads. Today it stands at rank 247. Fifth is a detector for indecent pictures, now at rank 333. The likeliest explanation is a program with a very large number of runs that has since stopped, changed or learned to keep its files. The lifetime count keeps the trace of it for good.

This is why an all-time ranking says little about today, and a thirty-day ranking little about tomorrow.

> Models are one half of the Hub. The other half is what they are made from.

## data | Data sets | What the shelf next door holds

Models are made from data, and the Hub has 1.19 million data sets. Their downloads grew from 206 to 512 million a month between July and December, while those of the models stood still. Here repeated requests from one address within five minutes count once, so the two numbers cannot be compared directly.

{{fig:datasets}}

One would expect the classics of AI research at the top. Some are there, like a set of Wikipedia articles and the school maths questions of GSM8K, on which language models are tested. First, however, is a collection of recordings of real robots at work from the company AgiBot. {r:agibot} Three of the thirty most downloaded data sets are the documentation pages of Hugging Face itself, which are stored as a data set, so that their downloads count like any others. {r:docbuild}

And eight of the thirty seem to have little to do with training at all. They hold price and trading data from crypto exchanges, six of them from a single account, judging by the names of the files inside. {r:hubapi} It looks as if somebody uses the Hub as a free store for a trading program or for tests of one. Nothing in the counts can confirm it.

> Data sets have a language. So do the models that are made from them.

## languages | Languages | Who is spoken to

{{fig:speakers}}

A model page can say which languages a model knows. 84% of the pages say nothing. Among the rest the shares are far from those of the world. For every million people who speak English there are about 300 models that name it. Korean reaches the same density, Japanese and German about 200. For Hindi, with 611 million speakers, it is 25 per million, for Bengali 24, for Nigerian Pidgin, which 121 million people speak, 4. {r:speakers}

{{fig:languages}}

It depends on the job as well. Speech and embedding models name many languages, because they are made for it. Of the chat models that name English at all, only about one in five names Chinese too, and one in eight German, French or Spanish. That shows what is declared. Many chat models can do more than their page says.

> Enough of the shelf. Next comes what is taken from it.
