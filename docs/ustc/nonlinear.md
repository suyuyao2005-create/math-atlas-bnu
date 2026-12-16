# 非线性椭圆方程

[返回学习目录](README.md) · [先修课 · 偏微分方程](https://math-atlas-lrs.jocosechasm32.chatgpt.site/#pde)

**叠加失效后如何证明唯一性？**

## 1　p 拉普拉斯

**梯度平方改成 p 次方会怎样？**

沿零迹扰动求能量的方向导数。

p 大于一，梯度 p 次能量除以 p 再减去线性负载，其极小元满足下式。

$$
\int|\nabla u|^{p-2}\nabla u\cdot\nabla v=\int fv
$$

1. p>1，对模长 p 次方除以 p 求梯度，零点按连续延拓处理。
2. 和扰动梯度点乘，减负载的一阶变化，极小处为零。

**例题**　p=4 梯度翻倍，通量放大八倍。

<details>
<summary>概念辨析　不同载荷的解可任意叠加吗？</summary>

否。通量通常非线性。

</details>

<details>
<summary>试一试　p=2 是什么算子？</summary>

通量就是梯度，得到负拉普拉斯。

</details>

## 2　严格单调性

**两解作差还能用吗？**

通量差虽非差的通量，内积仍有符号。

A 记为上节的通量映射。对不同向量，其差与自变量之差内积严格为正。

$$
(A(\xi)-A(\eta))\cdot(\xi-\eta)>0
$$

1. 不同向量处对严格凸的 p 次能量写两次支撑不等式相加。
2. 同一数据两解作差并用差测试，积分为零迫使梯度相同，零迹给唯一。

**例题**　一维 p=4，取 2 和 1，内积为 7。

<details>
<summary>概念辨析　严格单调给统一二次下界吗？</summary>

否。立方函数在零附近过平。

</details>

<details>
<summary>试一试　立方通量取 ε 与零，内积除以距离平方？</summary>

ε 的四次方除以平方，得 ε²，趋零。

</details>

## 3　变分直接法

**没有公式怎样知道极小元存在？**

用趋近下界的序列寻找极限。

有界光滑域上 p 大于一，零迹 Sobolev 空间中的负载为连续线性泛函时，能量能达到最小。

$$
J(u)=\|\nabla u\|_p^p/p-\langle f,u\rangle
$$

1. 有界光滑域、零迹空间、连续线性负载。高次项压过线性增长，Poincaré 给有界性。
2. p>1 的自反性给弱收敛子列，范数弱下半连续，极限达下界。

**例题**　零负载的极小元是零。

<details>
<summary>概念辨析　有界序列必有强收敛子列吗？</summary>

否。无限维中用的是弱收敛。

</details>

<details>
<summary>试一试　唯一性还可怎样判断？</summary>

零迹下能量严格凸，不同极小元的中点会更优。

</details>

## 选读与练习

- Evans《Partial Differential Equations》　一阶变分与方程
- Brezis《Functional Analysis, Sobolev Spaces and Partial Differential Equations》　弱收敛与下半连续

- [中科大试卷 · 非线性椭圆方程](APDE.md#group-12)
