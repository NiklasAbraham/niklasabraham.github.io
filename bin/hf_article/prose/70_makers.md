%% Part VII | Where it comes from

## countries | Countries | Uploaded here, built there

A download can be given to a country in two honest ways. Either to the country of the account that put the file online, or to the country in which the original model was made. The two pictures have little in common.

{{fig:geo}}

By uploader the share of China falls, by original it rises. By original the United States have 43% of all downloads and China 38%. About 8% cannot be placed, so the order of the two could still turn. For language models alone it could not: 65% go to models that began in China, 25% to American ones and 2% to European ones. A report that follows about 1,500 leading open language models dates the moment at which the Chinese ones overtook the American ones to the summer of 2025. {r:atom}

{{fig:shift}}

The gap is widest for chat and video models. They are made in China, and others repackage and upload them. Qwen's own account serves 0.5% of the downloads of Qwen4-35B, its newest success.

Europe shows the reverse pattern. It holds 47% of the downloads of embedding models and 67% of those of rerankers by uploader, but only 14% and 5% by original. The reason has one name: Sentence Transformers, a project that began at the Technical University of Darmstadt and moved to Hugging Face in October 2025. {r:ukp} Its best-known models were made by refining a model from Microsoft. {r:minilm6 minilmcard}

{{fig:orgs}}

| Country in Europe | Uploaded there | Original made there | Mostly |
|---|---|---|---|
| Germany | 343 million | 133 million | sentence-transformers, cross-encoder, LAION, Black Forest Labs |
| France | 108 million | 84 million | OpenMed, pyannote, Mistral, Systran |
| United Kingdom | 30 million | 18 million | Stability AI, turintech |
| Austria | 19 million | 1 million | ISTA-DASLab, compressed Qwen models |
| Bulgaria | 18 million | 2 million | ggml-org, home of the GGUF format |

!!! How the countries were assigned
By hand, by the AI that wrote this, from the profiles of the accounts and general knowledge. Most accounts were not checked one by one. The country is where a project began. 24% of the downloads by uploader stay without a country, most of them from individuals who repackage models and say nothing about themselves.
!!!

> Between the maker and the user there is by now a trade of its own.

## packers | The repackagers | Three in five language models come second hand

A popular open model is less a finished product than a raw material. Within hours other people compress it to several sizes, translate it into other file formats, retrain it or take out its refusals, and put the result online under their own name.

{{fig:flow}}

{{fig:eco}}

In July 27% of the downloads of language models went to such third-party copies, in December about 60%. The largest of these packers are unsloth with 149 million downloads in December, Comfy-Org with 136 million for picture and video models, and mradermacher with 61 million, spread over thousands of repositories. Everything that is built on Qwen has 639 million downloads. Qwen's own account has 188 million.

{{fig:own}}

Old models are mostly still fetched from their maker. New language models mostly come from somebody else. For the maker that means reach without a view of the users, and for the user a middleman whom nobody has checked.

> What this looks like for a single model can be watched day by day.

## qwen4 | One case | Three weeks in the life of a model

{{fig:copies}}

Two weeks after Qwen4-35B appeared, 2,275 repositories named it as their base, half of them with fewer than 450 downloads. The figure shows the 905 that had made it into the 45,000 most downloaded models by 25 December, each as a dot at the day on which it was uploaded.

279 of the 905 have had the refusals removed. A model that has been trained to decline certain requests answers them again after this treatment. They drew 46 of the 135 million downloads of all these copies. Across the Hub, names that announce such a treatment, with words like "uncensored" or "abliterated", went from 2% to 17% of all language-model downloads since July. It is a lower bound, because not everybody writes it into the name.

{{fig:formats}}

The file formats have shifted as well, in part because in GGUF and ComfyUI every file counts. The standard format for servers, safetensors, fell from 2.0 to 1.4 billion downloads a month, GGUF rose from 129 to 690 million, and the single files for the picture tool ComfyUI from 29 to 153 million. The old PyTorch files, which can execute code when they are opened, are on the way out, but 220 million downloads a month still go to repositories that offer nothing else.

> Much used, much copied. That leaves the question of whether it is any good.
