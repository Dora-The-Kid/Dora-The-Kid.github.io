---
title: 关于 softmax 温度的一点直觉
description: 从信息熵的角度，看“温度”这个参数到底在调什么。
date: 2026-11-18
category: Essay
tags: [机器学习, 直觉]
minutes: 3
demo: true
---

调用大模型时，几乎每个接口都有一个叫“温度”的参数。大家都知道它会影响采样的随机性。具体到数学上，它是 softmax 里的一个除数。

给定一组打分 <math><msub><mi>z</mi><mi>i</mi></msub></math>，带温度 <math><mi>T</mi><mo>&gt;</mo><mn>0</mn></math> 的 softmax 写作：

<figure class="article-equation">
  <div><math display="block"><msub><mi>p</mi><mi>i</mi></msub><mo>=</mo><mfrac><msup><mi>e</mi><mrow><msub><mi>z</mi><mi>i</mi></msub><mo>/</mo><mi>T</mi></mrow></msup><mrow><munder><mo>∑</mo><mi>j</mi></munder><msup><mi>e</mi><mrow><msub><mi>z</mi><mi>j</mi></msub><mo>/</mo><mi>T</mi></mrow></msup></mrow></mfrac></math></div>
  <figcaption>(1)</figcaption>
</figure>

温度会一起放大或缩小打分之间的差距。当 <math><mi>T</mi><mo>→</mo><msup><mn>0</mn><mo>+</mo></msup></math> 时，概率集中到得分最高的选项上；若有并列，这些选项会均分概率。当 <math><mi>T</mi><mo>→</mo><mi>∞</mi></math> 时，差距被抹平，分布趋于均匀。

## 用熵来看

信息熵描述了一个分布的不确定性。它的定义是：

<figure class="article-equation">
  <div><math display="block"><mi>H</mi><mo>(</mo><mi>p</mi><mo>)</mo><mo>=</mo><mo>−</mo><munder><mo>∑</mo><mi>i</mi></munder><msub><mi>p</mi><mi>i</mi></msub><mi>log</mi><mo>⁡</mo><msub><mi>p</mi><mi>i</mi></msub></math></div>
  <figcaption>(2)</figcaption>
</figure>

<div class="article-note-row">
  <p>打分固定时，升高温度会让熵增大，最大不超过 <math><mi>log</mi><mo>⁡</mo><mi>n</mi></math>，也就是 <math><mi>n</mi></math> 个选项完全均匀时的熵。这个角度下，温度控制着<mark>采样分布保留多少不确定性</mark>。<sup><a href="#softmax-note" class="article-note-number" aria-label="注释 1">1</a></sup></p>
  <aside id="softmax-note"><span class="article-note-number" aria-hidden="true">1</span><p>所有打分都相同时，分布在任何正温度下都是均匀的，熵保持不变。</p></aside>
</div>

> 「低温是在说『我很确定』，高温是在说『我也不知道，都有可能』。」

## 写成代码

先从打分里减去最大值，再除以温度并取指数。减去同一个常数会保持概率不变，也能避免指数溢出。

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

给同一组不同的打分试几个正温度，就能看到概率如何在集中和均匀之间变化。

## 结语

需要稳定的输出时，可以试试低温。想收集更多候选想法时，可以试试高温。选择温度时，先想清楚这次任务需要多少确定性。
