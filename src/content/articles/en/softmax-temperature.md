---
title: An intuition for softmax temperature
description: What the temperature parameter changes, seen through the lens of entropy.
date: 2026-11-18
category: Essay
tags: [Machine learning, Intuition]
minutes: 3
demo: true
---

Almost every language model API exposes a parameter called temperature. It affects the randomness of sampling. In the softmax formula, it is a divisor.

Given a set of scores <math><msub><mi>z</mi><mi>i</mi></msub></math> and a temperature <math><mi>T</mi><mo>&gt;</mo><mn>0</mn></math>, softmax is:

<figure class="article-equation">
  <div><math display="block"><msub><mi>p</mi><mi>i</mi></msub><mo>=</mo><mfrac><msup><mi>e</mi><mrow><msub><mi>z</mi><mi>i</mi></msub><mo>/</mo><mi>T</mi></mrow></msup><mrow><munder><mo>∑</mo><mi>j</mi></munder><msup><mi>e</mi><mrow><msub><mi>z</mi><mi>j</mi></msub><mo>/</mo><mi>T</mi></mrow></msup></mrow></mfrac></math></div>
  <figcaption>(1)</figcaption>
</figure>

Temperature scales the gaps between scores. As <math><mi>T</mi><mo>→</mo><msup><mn>0</mn><mo>+</mo></msup></math>, the highest-scoring options share nearly all the probability. As <math><mi>T</mi><mo>→</mo><mi>∞</mi></math>, the gaps flatten and the distribution approaches uniformity.

## Through the lens of entropy

Entropy describes the uncertainty of a distribution. It is defined as:

<figure class="article-equation">
  <div><math display="block"><mi>H</mi><mo>(</mo><mi>p</mi><mo>)</mo><mo>=</mo><mo>−</mo><munder><mo>∑</mo><mi>i</mi></munder><msub><mi>p</mi><mi>i</mi></msub><mi>log</mi><mo>⁡</mo><msub><mi>p</mi><mi>i</mi></msub></math></div>
  <figcaption>(2)</figcaption>
</figure>

<div class="article-note-row">
  <p>For fixed scores, increasing the temperature increases entropy up to <math><mi>log</mi><mo>⁡</mo><mi>n</mi></math>, the entropy of a uniform distribution over <math><mi>n</mi></math> options. Temperature controls <mark>how much uncertainty the sampling distribution retains</mark>.<sup><a href="#softmax-note" class="article-note-number" aria-label="Note 1">1</a></sup></p>
  <aside id="softmax-note"><span class="article-note-number" aria-hidden="true">1</span><p>If the scores are all equal, the distribution stays uniform at every positive temperature and its entropy stays constant.</p></aside>
</div>

> Low temperature says, “I’m fairly sure.” High temperature says, “Several answers are possible.”

## In code

Subtract the largest score before scaling and exponentiating. Subtracting the same constant from every score preserves the probabilities and avoids overflow in the exponentials.

<figure class="article-code">
  <figcaption>softmax.py</figcaption>

```python
import numpy as np

def softmax(z, temperature=1.0):
    z = np.asarray(z, dtype=float)
    scaled = (z - z.max()) / temperature
    weights = np.exp(scaled)
    return weights / weights.sum()
```

</figure>

Try several positive temperatures with the same unequal scores to see the probabilities shift from concentrated to nearly uniform.

## Choosing a temperature

A lower temperature can help when you want stable output. A higher one can help when you want a wider range of ideas. Choose based on how much uncertainty fits the task.
