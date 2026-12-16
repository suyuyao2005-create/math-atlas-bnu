# 大样本理论

[返回学习目录](README.md) · [先修课 · 数理统计](https://math-atlas-lrs.jocosechasm32.chatgpt.site/#stats)

**非线性变换如何改变估计的误差尺度？**

## 1　相合性

**样本变多后均值有多稳？**

先控制平方误差，再转成概率。

独立同分布且方差有限，样本均值依概率趋于总体均值。

$$
P(|\bar X-\mu|\ge\epsilon)\le\sigma^2/(n\epsilon^2)
$$

1. 独立同分布方差有限，样本均值方差为 σ²/n。
2. 对平方误差用 Markov 不等式。

**例题**　σ=1，n=400，偏差至少 0.2 的概率至多 1/16。

<details>
<summary>概念辨析　相合必然无偏吗？</summary>

否。给样本均值加 1/n 仍相合。

</details>

<details>
<summary>试一试　上界减半需多少样本？</summary>

其余固定，样本量翻倍。

</details>

## 2　Delta 方法

**正参数取对数，误差如何换算？**

在真值附近用切线替代变换。

估计误差乘根号 n 后趋于中心正态，方差 V。若 g 在真值处可微，可按导数换算误差。

$$
\sqrt n(g(T_n)-g(\theta))\Rightarrow N(0,g'(\theta)^2V)
$$

1. 设根号 n 倍估计误差趋于方差 V 的中心正态且 g 可微。
2. 将变换差写成估计误差乘趋于导数的斜率，用 Slutsky 定理。

**例题**　对数在 2 处导数 1/2，极限方差缩至四分之一。

<details>
<summary>概念辨析　方差乘导数本身吗？</summary>

否。应乘导数平方。

</details>

<details>
<summary>试一试　平方函数在 3 处方差放大多少？</summary>

斜率 6，方差乘 36。

</details>

## 3　二阶尺度

**在零点估计平方时怎么办？**

一阶导数消失，真正起作用的是二次项。

若估计量乘根号 n 后依分布趋于标准正态，它的平方乘 n 后趋于一自由度卡方。

$$
nT_n^2\Rightarrow\chi^2_1
$$

1. 若 $\sqrt nT_n$ 趋于标准正态，先把它作为整体。
2. 连续映射定理允许平方，极限为标准正态平方。

**例题**　标准正态样本均值在任意 n 都有此精确关系。

<details>
<summary>概念辨析　根号 n 乘平方仍非退化吗？</summary>

否。还少一个根号 n。

</details>

<details>
<summary>试一试　若原极限为方差 4 的中心正态呢？</summary>

标准正态乘二再平方，极限为四倍的一自由度卡方。

</details>

## 选读与练习

- van der Vaart《Asymptotic Statistics》　随机阶与余项
- Wasserman《All of Statistics》　渐近置信区间

- [中科大试卷 · 大样本理论](ProbStat.md#group-39)
