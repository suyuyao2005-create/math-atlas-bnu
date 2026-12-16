# 黎曼几何

[返回学习目录](README.md) · [先修课 · 微分流形初步](https://math-atlas-lrs.jocosechasm32.chatgpt.site/#manifold)

**给每个切空间一把尺，如何定义直行和弯曲？**

## 1　度量与长度

**角度变化相同，走过距离相同吗？**

度量是切空间上光滑变化的正定内积。

用余纬 θ、经度 φ 表示单位球，离开两极后可按下式计算长度。

$$
ds^2=d\theta^2+\sin^2\theta\,d\phi^2
$$

1. 单位球以余纬和经度参数化，位置为 (sinθ cosφ,sinθ sinφ,cosθ)。
2. 两偏导正交，长度分别为 1 和 sinθ，代入内积。

**例题**　余纬 π/6 的纬圈周长 π。

<details>
<summary>概念辨析　极点系数为零说明球面度量退化吗？</summary>

否。失效的是坐标。

</details>

<details>
<summary>试一试　赤道周长？</summary>

余纬 π/2，积分得 2π。

</details>

## 2　球面测地线

**直行也可以有加速度吗？**

把环境加速度投影到切平面就是球面协变加速度。

单位球的单位速度曲线为测地线，当且仅当环境加速度指向球心且大小为一。

$$
\nabla_{\dot\gamma}\dot\gamma=0\iff\ddot\gamma=-\gamma
$$

1. 单位球上单位速测地线的加速度垂直切面。
2. 对模长平方求两次导数，径向分量等于负速度平方。

**例题**　赤道 (cos t,sin t,0) 满足方程。

<details>
<summary>概念辨析　所有纬线都是测地线吗？</summary>

否。非赤道纬线的加速度不沿球心方向。

</details>

<details>
<summary>试一试　给定正交单位初值 p、v，写出路径。</summary>

p cos t+v sin t，直接检查方程。

</details>

## 3　Jacobi 场

**相邻测地线会再次相遇吗？**

横向变分记录距离的一阶变化。

常曲率 K 曲面上，来自相同起点、单位角速度变化的垂直 Jacobi 场满足以下标量方程。

$$
j''+Kj=0,\quad j(0)=0,\quad j'(0)=1
$$

1. 常曲率曲面沿路取平行单位横向场，代入 Jacobi 方程，曲率项为 Kj。
2. K=1、0、−1 分别给出正弦、线性与双曲正弦。

**例题**　球面经线在距离 π 处再会合。

<details>
<summary>概念辨析　测地线总是全程最短吗？</summary>

否。大圆弧超过半圈就有更短反向弧。

</details>

<details>
<summary>试一试　平面上 j(2) 呢？</summary>

K=0 解为 t，所以为 2。

</details>

## 选读与练习

- do Carmo《Riemannian Geometry》　度量与联络
- Lee《Introduction to Riemannian Manifolds》　测地线与曲率

- [中科大试卷 · 黎曼几何](GeoTopo.md#group-19)
