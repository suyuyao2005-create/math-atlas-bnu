# 复几何

[返回学习目录](README.md) · [先修课 · 微分流形初步](https://math-atlas-lrs.jocosechasm32.chatgpt.site/#manifold)

**坐标的拼接规则如何约束全纯对象？**

## 1　复射影直线

**无穷远点怎么拥有普通坐标？**

过原点的复直线由不同时为零的坐标表示，共同比例无关。

射影直线的两张标准仿射坐标图在交叠处通过倒数映射拼接。

$$
z=Z_1/Z_0,\quad w=Z_0/Z_1=1/z
$$

1. 分别把非零分量归一化。
2. 重叠处两坐标互逆，全纯且导数非零。

**例题**　[0:1] 在 w 图为零。

<details>
<summary>概念辨析　[1:2] 与 [2:4] 不同吗？</summary>

否。只差共同倍数。

</details>

<details>
<summary>试一试　z=i 时 w 是多少？</summary>

其倒数为 −i。

</details>

## 2　紧致性与全纯函数

**局部有坐标，全局为何只有常数？**

紧致性使模长取得最大值。

紧致连通复流形上复值全纯函数必须恒定。

$$
X\text{ 紧致连通}\Rightarrow\mathcal O(X)=\mathbb C
$$

1. 极大点的坐标球内沿各复直线用最大模原理。
2. 附近恒定，连通性与恒等定理把结论传到全局。

**例题**　射影直线的 z 在无穷远有极点。

<details>
<summary>概念辨析　能删去紧致性吗？</summary>

否。复平面有非常数全纯函数。

</details>

<details>
<summary>试一试　空间有两个连通分支呢？</summary>

各分支分别常值，可以不同。

</details>

## 3　线丛截面

**怎样保留一次多项式？**

允许局部表达在换图时乘可逆因子。

射影直线上一次齐次多项式给出超平面线丛的全局截面。

$$
s_0(z)=a+bz,\quad s_1(w)=aw+b=w\,s_0(1/w)
$$

1. 把一次齐次式分别除以两个非零坐标。
2. 重叠处表达相差可逆因子，零点相容，给出超平面线丛截面。

**例题**　a=1、b=0 时截面在无穷远消失。

<details>
<summary>概念辨析　截面在两图必须数值相等吗？</summary>

否。须用转移因子比较。

</details>

<details>
<summary>试一试　a=b=1 的零点？</summary>

z=−1，在另一图也为 −1。

</details>

## 选读与练习

- Huybrechts《Complex Geometry》　复流形坐标图
- Griffiths 与 Harris《Principles of Algebraic Geometry》　线丛与截面

- [中科大试卷 · 复几何](GeoTopo.md#group-22)
