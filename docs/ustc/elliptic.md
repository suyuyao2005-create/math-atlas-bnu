# 二阶线性椭圆方程

[返回学习目录](README.md) · [先修课 · 偏微分方程](https://math-atlas-lrs.jocosechasm32.chatgpt.site/#pde)

**各方向扩散不同时，什么条件能控制解？**

## 1　一致椭圆性

**一个方向几乎无扩散会怎样？**

每个位置用系数矩阵量方向能量。

对称系数场有一致正下界和有限上界，等价于全部特征值在固定正区间内。

$$
\lambda|\xi|^2\le\xi^\top A(x)\xi\le\Lambda|\xi|^2
$$

1. 对称矩阵正交对角化，二次型化为分量平方的加权和。
2. 取特征向量读取上下界，全部特征值须在固定正区间。

**例题**　对角元 1、4 时可取 1 和 4。

<details>
<summary>概念辨析　逐点正定推出一致椭圆吗？</summary>

否。开单位区间上系数 x 可趋零。

</details>

<details>
<summary>试一试　对角元 2、7 最佳下界？</summary>

沿第一坐标方向达到 2。

</details>

## 2　弱最大值原理

**内部为何不能高过整个边界？**

内点极大处 Hessian 半负定。

有界域上系数一致正定，函数在域内二次连续可微、在闭包连续。

$$
A:D^2u\ge0\Rightarrow\max_{\bar\Omega}u=\max_{\partial\Omega}u
$$

1. 有界域内二次连续可微、闭包连续且一致椭圆，加 ε 倍模长平方令不等式严格。
2. 内部极大使算子非正，矛盾。再令 ε 趋零。

**例题**　圆盘上 x²+y² 最大值在边界取得。

<details>
<summary>概念辨析　常数解也能在内部取最大值吗？</summary>

是。弱原理只比较最大值。

</details>

<details>
<summary>试一试　齐次方程怎样控制最小值？</summary>

将最大值原理用于负解。

</details>

## 3　截断函数估计

**不知边界数据能估内部梯度吗？**

用紧支截断 η 将内部隔离。

对称有界一致椭圆的齐次散度型方程，弱解满足局部能量估计，η 为内部光滑紧支截断。

$$
\int\eta^2|\nabla u|^2\le C\int u^2|\nabla\eta|^2
$$

1. 对称有界一致椭圆齐次散度型方程，取 η²u 作测试展开乘积。
2. 椭圆下界控制主项，Young 不等式吸收一半主项。

**例题**　半径从 r 过渡到 2r，右侧出现 1/r²。

<details>
<summary>概念辨析　需要先知道二阶导数吗？</summary>

否。只用弱形式。

</details>

<details>
<summary>试一试　过渡宽度减半时梯度界平方呢？</summary>

同形缩放下变成四倍。

</details>

## 选读与练习

- Evans《Partial Differential Equations》　弱最大值原理
- Gilbarg 与 Trudinger《Elliptic Partial Differential Equations of Second Order》　散度与非散度形式

- [中科大试卷 · 二阶线性椭圆方程](APDE.md#group-10)
