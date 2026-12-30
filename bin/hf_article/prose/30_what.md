%% Part III | What is downloaded

## tasks | Tasks | Chat has overtaken search

Every model on the Hub is made for a job. For the next chapters the models were sorted into jobs by the labels their makers gave them and by their names. The list covers the 78,000 models that were among the 30,000 most downloaded in at least one month since June. That is 2% of all models and 96 to 99% of all downloads. {r:hubstats}

Three of the jobs need a word of explanation. An **embedding** model turns a text into a row of numbers, in such a way that texts of similar meaning get similar numbers. That is how a program finds the right passage in ten thousand pages. A **reranker** then puts the hits in order. A **text encoder** such as BERT is the raw material for both, and for programs that sort texts into classes. None of them talks.

{{fig:tasks}}

In July the embedding models led by a wide margin. In December the largest group are chat models that can also look at pictures. Embeddings lost about 200 million downloads a month, chat with pictures gained about 190 million. Behind them the makers of pictures and videos grew: pictures from 50 to 146 million, video from 23 to 134 million. The raw text encoders fell from 276 to 102 million.

Two of the winners are mostly one repository each. Forecasting looks like a boom, but of all the gains among its models 93% went to a single one, chronos-2. In speech to text a single repository for Apple devices, whisperkit, took 57% of all gains. And one group is there for nobody at all: tiny models filled with random numbers, which software projects load to test their own code. They were downloaded 24 million times in December, and nobody read a word that they wrote.

> The jobs are clear. Which models do them is a question for a map.

## map | The map | Every model as a tile

{{fig:tree}}

In this map each tile is a model together with all its copies, and its area is the number of downloads in December. Warm tiles grew since July, blue ones shrank. The largest blue tile with a name is the MiniLM family, listed under Microsoft's base model. Most of it is all-MiniLM-L6-v2, an embedding model from 2021 with a file of 90 megabytes. It is first in every month of this count. The large warm area around Qwen is the opposite case: a family of chat models whose newest member was two weeks old when December was counted.

> Why does a model from 2021 still lead? Because hardly anybody chose it.

## defaults | Defaults | The model nobody chose

A program that works with texts needs an embedding model, and most users never say which. The program then takes the one that its authors wrote into the source code. all-MiniLM-L6-v2 stands there in Open WebUI, a popular surface for local chat models, in BERTopic and KeyBERT, which find topics and keywords, and in the part of Docling that cuts documents into pieces.

{{fig:defaults}}

Thirteen such default models together make up 18% of all downloads on the list. Each line in the drawing was read in the source code or the documentation of the program on 25 December 2026. What the drawing cannot say is how many of a model's downloads come through which program, because only Hugging Face sees who asked. That a default explains a large part of the count is therefore a reading of the pattern and not a measurement.

It does fit one more observation. The best known of these defaults are no longer the best models for their job. A later chapter compares them with newer ones.

> Defaults explain some of the names at the top. The table goes through all fifty.

## fifty | The top fifty | Who is who

{{fig:who}}

A tap on a row opens what the model does, what it needs, under which licence it stands, why it is probably fetched so often and what to look at instead. The words in brackets say how good the evidence for the reason is. For about half of the fifty it is an inference from the kind of model and the programs that load it.

What stands out is how much of this is no chat program. The list holds a filter that keeps one voice in a phone call and removes the others, a set of small detectors that find faces and hands in generated pictures so that they can be drawn again, a recogniser for Japanese that is mostly used to put time stamps on words, and GPT-2 from 2019, which today is above all a test object. They are parts, built into other things.

> Fifty are still a list. The next picture shows thirty thousand.

## explorer | The explorer | Thirty thousand models at once

{{fig:sky}}

Each dot is a model. From left to right it gets larger, from the bottom to the top it is downloaded more often. Drag to move, use the buttons to zoom, tap a dot for its details. The search field also looks at what a model was built from, so a search for "mistralai/" also finds copies made by other people, as far as they say so.

Two things are worth trying. Colour by kind of task, and the small models at the top left turn out to be mostly search and text encoders, while the chat models form a cloud on the right that reaches the top only at its newest edge. Then switch to "original model's origin" and look at the same cloud again.

> The picture shows one month. The next part puts the months side by side.
