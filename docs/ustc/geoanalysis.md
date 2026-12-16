# 几何分析

[返回学习目录](README.md) · [先修课 · 微分几何](https://math-atlas-lrs.jocosechasm32.chatgpt.site/#geo)

**曲面几何如何决定热量传播与平衡？**

## 1　Laplace–Beltrami 算子

**换坐标如何保持扩散规律？**

用度量把微分变成梯度，再对体积元取散度。

在局部坐标中用逆度量和体积密度写出梯度的散度。

$$
\Delta_g u=G^{-1/2}\partial_i(\sqrt G\,g^{ij}\partial_j u)
$$

1. G 为度量行列式，重复指标求和。逆矩阵把偏导转为梯度分量。
2. 按体积密度加权计算通量再除以密度。

**例题**　平面极坐标中径向函数给 u″+u′/r。

<details>
<summary>概念辨析　只加两个二阶偏导够吗？</summary>

否。度量和密度都变了。

</details>

<details>
<summary>试一试　r² 在平面的拉普拉斯？</summary>

2+2=4。

</details>

## 2　调和函数刚性

**封闭曲面能维持稳定温差吗？**

把平衡方程乘温度本身再积分。

紧致无边界连通黎曼流形上的光滑调和函数必为常数。

$$
-\int_Mu\Delta_gu\,dV=\int_M|\nabla u|^2\,dV
$$

1. 紧致无边界曲面用散度定理，展开 u 乘梯度的散度。
2. 调和性使梯度平方积分为零，连通时光滑解必常值。

**例题**　球面高度有变化，因此不调和。

<details>
<summary>概念辨析　有边界也一定常值吗？</summary>

否。圆盘横坐标调和。

</details>

<details>
<summary>试一试　空间不连通时呢？</summary>

沿每个连通分支分别为常数。

</details>

## 3　特征模态

**不同波形为何冷却速度不同？**

找负拉普拉斯作用后只乘常数的函数。

负拉普拉斯的特征函数若对应特征值 λ，以它作初值的热流按指数衰减。

$$
u(x,t)=e^{-\lambda t}\phi(x)
$$

1. 以特征函数 φ 为初始形状，分离振幅得到 a′=−λa。
2. 解初值一的常微分方程，分部积分保证封闭情形特征值非负。

**例题**　单位圆上 cos(2θ) 对应 λ=4。

<details>
<summary>概念辨析　常数模态会衰减吗？</summary>

否。它的特征值为零。

</details>

<details>
<summary>试一试　cos(3θ) 的半衰期？</summary>

解指数等于一半得 log(2)/9。

</details>

## 选读与练习

- Chavel《Eigenvalues in Riemannian Geometry》　特征值与能量
- Jost《Riemannian Geometry and Geometric Analysis》　度量与调和函数

- [中科大试卷 · 几何分析](GeoTopo.md#group-23)
