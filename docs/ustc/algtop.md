# 代数拓扑

[返回学习目录](README.md) · [先修课 · 拓扑学](https://math-atlas-lrs.jocosechasm32.chatgpt.site/#topology)

**怎样用群识别连续变形也消不掉的洞？**

## 1　基本群

**绕一圈回原点等于没走吗？**

固定两端变形把环路分成同伦类，拼接给乘法。

圆周绕数给出基本群到整数加法群的同构。

$$
\pi_1(S^1,1)\cong\mathbb Z
$$

1. 沿指数覆盖提升到实线，从零出发，终点为整数，同伦保持该整数。
2. 同终点提升可线性插值，投回圆周得到同伦。拼接令终点相加。

**例题**　正绕三圈反绕两圈，类别为 1。

<details>
<summary>概念辨析　环路都能缩为常路吗？</summary>

否。圆周上须绕数为零。

</details>

<details>
<summary>试一试　反向走原路呢？</summary>

绕数变号，与原路拼接得零。

</details>

## 2　边界算子

**三角形的边界为何没有端点？**

定向边的边界为终点减起点。

定向单形的边界再取一次边界为零。

$$
\partial[012]=[12]-[02]+[01],\quad\partial^2=0
$$

1. 展开三条边的端点，每个顶点一正一负。
2. 一般单形中删去两顶点有两种次序，符号相反。

**例题**　[01]+[12] 的边界为 [2]−[0]。

<details>
<summary>概念辨析　闭链必来自面吗？</summary>

否。空心三角形无面可填。

</details>

<details>
<summary>试一试　边反向，边界如何变？</summary>

端点次序调换，整体变号。

</details>

## 3　第一同调

**加一块面会改变什么？**

闭链取核，能被面填的链取像。

整数系数下，第一同调由闭链群对边界链群取商得到。

$$
H_1=\ker\partial_1/\operatorname{im}\partial_2
$$

1. 边界的边界为零，故可以取商。
2. 空心三角形的闭链由整圈生成，填面后生成元成为边界。

**例题**　整数系数下空心的第一同调为整数群，实心为零。

<details>
<summary>概念辨析　只数点和边就够吗？</summary>

否。填面前后一维骨架相同。

</details>

<details>
<summary>试一试　连通图 5 点 6 边无面，独立圈数？</summary>

生成树四边，剩下两边各增加一个圈。

</details>

## 选读与练习

- Hatcher《Algebraic Topology》　环路与覆盖
- Munkres《Elements of Algebraic Topology》　单形的边界矩阵

- [中科大试卷 · 代数拓扑](GeoTopo.md#group-17)
