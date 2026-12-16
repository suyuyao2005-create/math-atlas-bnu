# 多复变函数论

[返回学习目录](README.md) · [先修课 · 复变函数](https://math-atlas-lrs.jocosechasm32.chatgpt.site/#complex)

**多一个复方向，孤立奇点为何可以消失？**

## 1　多圆周积分

**必须知道整个三维边界吗？**

固定一个复变量就回到单变量函数。

函数在闭单位双圆盘的邻域全纯，中心值由两个单位圆的乘积决定。

$$
f(0,0)=(2\pi i)^{-2}\oint\!\oint f(z,w)/(zw)\,dz\,dw
$$

1. 闭单位双圆盘邻域全纯，先沿 z 单位圆用 Cauchy 公式。
2. 再沿 w 单位圆积分，得到中心值。

**例题**　1+zw+w² 只留下常数 1。

<details>
<summary>概念辨析　两个圆的乘积就够吗？</summary>

是。分别对两变量使用积分公式。

</details>

<details>
<summary>试一试　如何提取 zw 系数？</summary>

把分母换成 z²w²，两次取一次系数。

</details>

## 2　全纯隐函数

**一个方程在两个复变量中留下什么？**

沿 w 方向偏导不为零时，局部可把 w 看成 z 的函数。

在零点处对 w 的偏导非零，全纯方程局部解为唯一全纯图 w=g(z)。

$$
g'(z)=-f_z(z,g(z))/f_w(z,g(z))
$$

1. 在零点用局部逆定理作用于 (z,w) 到 (z,f) 的映射，得到全纯图。
2. 对 f(z,g(z))=0 求导。

**例题**　w−z² 的零集在原点切线水平。

<details>
<summary>概念辨析　非零全纯函数的零点都离散吗？</summary>

否。一个坐标函数能沿整条复直线为零。

</details>

<details>
<summary>试一试　f=w+2z 的隐函数斜率？</summary>

负的偏导比，得 −2。

</details>

## 3　Hartogs 延拓

**怎样补上去心双圆盘的原点？**

沿 w 的固定小圆积分，圆周总能绕开缺点。

两个复变量的全纯函数可以跨过孤立缺点延拓。

$$
F(z,w)=\frac1{2\pi i}\oint_{|\zeta|=r}\frac{f(z,\zeta)}{\zeta-w}\,d\zeta
$$

1. 在小双圆盘内 |w|<r，积分对两变量全纯。
2. z 非零时切片完整，公式等于 f。连续性再覆盖 z=0 且 w 非零的点。

**例题**　1/z 在整条 z=0 上无定义，不是反例。

<details>
<summary>概念辨析　一元去心圆盘也总能延拓吗？</summary>

否。缺少另一个可移动的坐标。

</details>

<details>
<summary>试一试　1/(zw) 的奇集？</summary>

两条坐标轴的并，非孤立点。

</details>

## 选读与练习

- Krantz《Function Theory of Several Complex Variables》　双圆盘积分公式
- Hörmander《An Introduction to Complex Analysis in Several Variables》　延拓与全纯域

- [中科大试卷 · 多复变函数论](GeoTopo.md#group-21)
