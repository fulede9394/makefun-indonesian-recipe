# Nasi Goreng — One Perfect Dish

[![make.fun](https://make.fun/badge/u-rainaaprilia-one-perfect-dish-the-indonesian-recipe-c9fc5ad3.svg)](https://make.fun/bounty/u-rainaaprilia-one-perfect-dish-the-indonesian-recipe-c9fc5ad3)
[![Rank](https://make.fun/badge/u-rainaaprilia-one-perfect-dish-the-indonesian-recipe-c9fc5ad3/fulede9394/makefun-indonesian-recipe/rank.svg)](https://make.fun/bounty/u-rainaaprilia-one-perfect-dish-the-indonesian-recipe-c9fc5ad3)
[![Reward](https://make.fun/badge/u-rainaaprilia-one-perfect-dish-the-indonesian-recipe-c9fc5ad3/fulede9394/makefun-indonesian-recipe/reward.svg)](https://make.fun/bounty/u-rainaaprilia-one-perfect-dish-the-indonesian-recipe-c9fc5ad3)

Entry for the [One Perfect Dish: The Indonesian Recipe Bounty](https://make.fun/bounty/u-rainaaprilia-one-perfect-dish-the-indonesian-recipe-c9fc5ad3) on make.fun.

## The dish

Nasi Goreng — Indonesia's wok-fried rice, built on cold day-old jasmine rice, a shallot-garlic-chilli base, a spoon of terasi (shrimp paste), and kecap manis for that dark, sweet-savoury gloss. The egg is scrambled first and returned at the end; krupuk on the side is non-negotiable.

## How it works

`main.ts` holds the recipe as data — an ingredients array of `{item, amount}` pairs, a steps array, and a short tasting note — then renders it into a single recipe text and writes it to `/output/entry.txt`. A `validate()` helper checks the text is non-blank and between 1 and 1000 characters before anything is written.

## Run

```sh
node main.ts
```

The output is deterministic: every run produces the same recipe, byte for byte.
