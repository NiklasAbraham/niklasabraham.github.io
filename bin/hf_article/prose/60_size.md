%% Part VI | How large

## size | Size | The usual download has grown fourfold

The size of a model is given in **parameters**, the numbers it consists of. A small text encoder has 20 million, a chat model that runs on a good home computer 8 to 35 billion, the largest open ones have more than a thousand billion.

In July half of all downloads went to models with up to 279 million parameters. In December that middle had moved to 1.2 billion. For language models alone it went from 8.3 to 26.4 billion. Models under one billion parameters still made up 49.5% of the downloads with a known size, after 64% in July. The size is known for 85% of all downloads.

{{fig:ridge}}

The growth sits in one place: models of 20 to 40 billion parameters in **GGUF**, the file format that local chat programs use. Without this format the middle barely moved, from 223 to 278 million. GGUF is also one of the formats in which every single file counts, so a part of this shift is again made by the counter.

{{fig:taskband}}

The job decides about the size. Whoever searches texts gets by with a few hundred million parameters at most. Whoever chats or makes videos mostly takes several billion or more.

!!! Mixture of experts
Many new models are divided into experts, of which only a few work on each word. Qwen4-35B holds 35 billion parameters in experts and uses 3 billion of them at a time. A lookup table of 20 billion and a helper of 2 billion come on top. The file therefore holds 56.8 billion parameters, and all of it has to lie in memory or on a fast disk, although the computing for each word is that of a small model. {r:qwen4} If only the active parameters are counted, the middle language-model download has 6 billion and not 26.
!!!

> The larger the model, the more the machine under the desk decides.

## machine | The machine | What fits at home

{{fig:fit}}

Five in six downloads of a language model in December fit on a single graphics card with 24 gigabytes, if the model is compressed to about half a byte per parameter. About half of these need a card of that size, the others run on a laptop or a phone. The slider shows how fragile the statement is. At 0.65 bytes per parameter the share falls from 84 to 63%, because the most popular models of the season, with 35 billion parameters, just fit such a card at the first setting and just miss it at the second.

{{fig:context}}

The other limit that people meet is how much text a model can take in at once. Two years ago 32,000 word pieces were usual, today it is 256,000. That is what the files state. It is not a promise that the answers are still good at that length.

> Somebody has built all this. The question of where has two answers.
