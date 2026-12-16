# 现代偏微分方程

[返回学习目录](README.md) · [先修课 · 偏微分方程](https://math-atlas-lrs.jocosechasm32.chatgpt.site/#pde)

**二阶经典导数不存在时怎样求边值问题的解？**

## 1　弱形式

**能只用一次导数写泊松方程吗？**

给方程乘光滑探针，让一个导数落到探针上。

有界光滑域上零边值、平方可积源项的泊松问题，在零迹能量空间中要求此式对所有测试函数 v 成立。

$$
\int_\Omega\nabla u\cdot\nabla v=\int_\Omega fv
$$

1. 有界光滑域、零边值和平方可积源项下，先对光滑解分部积分消去边界项。
2. 由稠密性将测试函数扩展到零迹能量空间，用等式定义弱解。

**例题**　区间 (0,1) 上 u=x(1−x)/2 对应 f=1。

<details>
<summary>概念辨析　定义要求二阶导数连续吗？</summary>

否。只用一阶弱导数。

</details>

<details>
<summary>试一试　取 v=u 得到什么？</summary>

梯度平方积分等于 fu 的积分。

</details>

## 2　能量估计

**为什么取解本身作测试？**

左侧恰变成控制解大小的能量。

零边值泊松问题的解梯度受数据控制，常数仅依赖区域。

$$
\|\nabla u\|_2\le C_P\|f\|_2
$$

1. 取 v=u，右侧用 Cauchy–Schwarz。
2. 用 Poincaré 不等式控制零迹函数，再约去非零梯度范数。梯度为零时已成立。

**例题**　两解之差右端为零，梯度消失，零边值迫使差为零。

<details>
<summary>概念辨析　纯 Neumann 问题也直接唯一吗？</summary>

否。常数平移保留梯度。

</details>

<details>
<summary>试一试　源项扰动二范数 δ，梯度变化上界？</summary>

对差应用同一估计，得 Poincaré 常数乘 δ。

</details>

## 3　Galerkin 逼近

**有限维解怎样靠近真解？**

只在有限维试探空间里检验弱等式。

以梯度为内积的能量空间中，有限维离散解是原解到试探空间的正交投影。

$$
\|\nabla(u-u_h)\|_2=\inf_{v\in V_h}\|\nabla(u-v)\|_2
$$

1. 梯度内积下负载连续，Riesz 表示给出真解。
2. 相减得误差正交于试探空间，再用勾股恒等式。

**例题**　若空间含 x(1−x)，常源区间解可精确恢复。

<details>
<summary>概念辨析　维数增加就一定收敛吗？</summary>

否。还要能逼近目标函数。

</details>

<details>
<summary>试一试　嵌套且并稠密时误差如何变化？</summary>

可选空间增大，最佳误差单调降至零。

</details>

## 选读与练习

- Evans《Partial Differential Equations》　Sobolev 空间和弱解
- Brezis《Functional Analysis, Sobolev Spaces and Partial Differential Equations》　能量与 Hilbert 空间

- [中科大试卷 · 微分方程2/现代偏微分方程](APDE.md#group-6)
