# 高等泛函分析

[返回学习目录](README.md) · [先修课 · 泛函分析](https://math-atlas-lrs.jocosechasm32.chatgpt.site/#fa)

**有限维谱分解在无限维保留多少？**

## 1　紧对角算子

**无限坐标为何能紧？**

在平方可和空间让尾部越来越弱。

平方可和空间里有界对角算子紧，当且仅当对角元趋于零。

$$
De_j=d_je_j,\quad\|D-D_N\|=\sup_{j>N}|d_j|
$$

1. 若对角元趋零，有限秩截断依算子范数逼近，极限紧。
2. 否则选模长远离零的坐标列，像两两分离，无收敛子列。

**例题**　对角元 1/j 时截断误差 1/(N+1)。

<details>
<summary>概念辨析　有界即紧吗？</summary>

否。恒等算子保持正交列间距。

</details>

<details>
<summary>试一试　误差不超过 0.01 至少保留几项？</summary>

解 1/(N+1)≤0.01 得 99。

</details>

## 2　近似特征向量

**没有非零核，零怎么还在谱里？**

逆必须处处定义且有界。

取第 j 个对角元为 1/j，算子单射但不存在有界逆。

$$
\|De_j\|=1/j\to0,\quad\|e_j\|=1
$$

1. 对角元 1/j 全非零，算子单射。
2. 若逆有界则单位向量范数至多逆范数除以 j，矛盾。

**例题**　序列 (1/j) 的形式原像是全一序列，不平方可和。

<details>
<summary>概念辨析　每个谱点都是特征值吗？</summary>

否。这里零即反例。

</details>

<details>
<summary>试一试　值域稠密吗？</summary>

包含全部有限支撑序列，所以稠密。

</details>

## 3　Fredholm 相容性

**右端避开哪个方向才可解？**

自伴算子的核和值域正交。

对上一节的 D，方程可解当且仅当右端与第一基向量正交。

$$
(I-D)x=y\iff y_1=0,\quad x_j=jy_j/(j-1)\ (j\ge2)
$$

1. 首项方程左侧恒零。
2. 其余放大倍数至多为二，所得解平方可和，首项任意。

**例题**　右侧是第二个基向量，可取它的两倍为解。

<details>
<summary>概念辨析　相容后解唯一吗？</summary>

否。可任意改变第一坐标。

</details>

<details>
<summary>试一试　怎样选最小范数解？</summary>

第一坐标取零，利用勾股恒等式。

</details>

## 选读与练习

- Conway《A Course in Functional Analysis》　紧性与谱
- Brezis《Functional Analysis, Sobolev Spaces and Partial Differential Equations》　紧自伴算子与方程

- [中科大试卷 · 高等泛函分析](APDE.md#group-9)
