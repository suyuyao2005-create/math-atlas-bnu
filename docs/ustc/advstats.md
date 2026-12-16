# 高等数理统计

[返回学习目录](README.md) · [先修课 · 数理统计](https://math-atlas-lrs.jocosechasm32.chatgpt.site/#stats)

**样本压成一个数，还能保留全部参数信息吗？**

## 1　充分性

**只记成功次数会丢掉什么？**

给定摘要后，原始排列的条件分布若与参数无关，就叫充分。

独立 Bernoulli 试验中，当成功率介于零一之间，成功总数 T 是充分统计量。

$$
L(p;x)=p^T(1-p)^{n-T}
$$

1. 独立 Bernoulli 样本固定成功数 T 后，每个排列概率一样。
2. 给定 T 的条件概率为排列数倒数，与参数无关。

**例题**　三次成功两次，110、101、011 等可能。

<details>
<summary>概念辨析　充分统计量要还原数据吗？</summary>

否。它保留关于参数的信息。

</details>

<details>
<summary>试一试　四次一次成功，给定总数后指定排列概率？</summary>

四种位置等可能，得 1/4。

</details>

## 2　Rao–Blackwell 改进

**只用第一次试验估计 p，怎样改善？**

给定成功总数后，平均所有排列。

平方可积的无偏估计对充分统计量条件化，方差不会增大。

$$
\operatorname{Var}U=E\operatorname{Var}(U\mid T)+\operatorname{Var}E(U\mid T)
$$

1. 平方可积无偏估计对充分统计量条件化，塔式性质保住均值。
2. 全方差公式删去非负项，方差不增。

**例题**　第一项条件均值是 T/n，方差缩为原来 1/n。

<details>
<summary>概念辨析　一定严格改善吗？</summary>

否。原估计若只依赖 T 就不变。

</details>

<details>
<summary>试一试　五次试验时方差比？</summary>

新方差是原来的 1/5。

</details>

## 3　完备性

**只用总数的两个无偏估计能不同吗？**

让两者之差 h 在所有参数下均值为零。

固定试验次数且参数遍历整个开单位区间时，二项族完备。

$$
\sum_{k=0}^nh(k)\binom nk(p/(1-p))^k=0
$$

1. 在 0<p<1 将二项期望除以全失败概率。
2. 得到正半轴恒零多项式，各项系数为零，故 h 恒零。

**例题**　n=1 时 h(0)=1、h(1)=−1 的期望是 1−2p。

<details>
<summary>概念辨析　只验证 p=1/2 够吗？</summary>

否。多项式在一点为零不足以确定系数。

</details>

<details>
<summary>试一试　n=1 时上例期望在 p=1/4 取多少？</summary>

代入得到 1/2，说明并非恒零。

</details>

## 选读与练习

- Casella 与 Berger《Statistical Inference》　充分性和完备性
- Lehmann 与 Casella《Theory of Point Estimation》　无偏估计的方差改进

- [中科大试卷 · 高等数理统计](ProbStat.md#group-36)
