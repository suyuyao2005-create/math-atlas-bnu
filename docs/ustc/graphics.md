# 计算机图形学

[返回学习目录](README.md) · [先修课 · 高等代数](https://math-atlas-lrs.jocosechasm32.chatgpt.site/#algebra)

**三维点怎样经过变换和投影成为像素？**

## 1　齐次坐标

**矩阵把零向量送到零，如何平移？**

点补一个 1，方向补一个 0，将位移写到最后一列。

在齐次坐标中，仿射变换可以用矩阵统一表示。

$$
\begin{pmatrix}A&t\\0&1\end{pmatrix}\binom{x}{w}=\binom{Ax+wt}{w}
$$

1. 两个点相减，末坐标成为零。
2. 乘矩阵后方向只受 A 影响，点另加位移。

**例题**　平移 (3,2) 把 (1,1) 变成 (4,3)，两点之差不变。

<details>
<summary>概念辨析　缩放和平移总能换序吗？</summary>

否。先平移再缩放会连位移一起放大。

</details>

<details>
<summary>试一试　原点右移一再放大两倍？</summary>

横坐标二，逆序则为一。

</details>

## 2　透视投影

**为什么越远越小？**

相机在原点，正 z 为前方，像平面为 z=f。

相机在原点，焦距和深度均为正，像平面交点由相似三角形给出。

$$
(u,v)=(fx/z,fy/z)
$$

1. 视线写作物体坐标乘参数 t。
2. 取 f、z 为正，解 tz=f 再代入其余坐标。

**例题**　f=2，点 (3,1,4) 投到 (1.5,0.5)。

<details>
<summary>概念辨析　只从投影能恢复深度吗？</summary>

否。同一射线上点重合。

</details>

<details>
<summary>试一试　三个坐标同时翻倍呢？</summary>

分子分母同时翻倍，投影不变。

</details>

## 3　重心坐标

**像素中心是否在三角形中？**

写成三个顶点的加权平均。

非退化三角形的闭区域恰好由三个重心坐标均非负的点组成。

$$
P=\alpha A+\beta B+\gamma C,\quad\alpha+\beta+\gamma=1
$$

1. 非退化三角形以 A 为原点，用两条边作基得到后两个系数。
2. 这两个数非负且和不超过一，恰好刻画三条边所限闭区域。

**例题**　原点和两个单位基作顶点，(0.2,0.3) 权重为 (0.5,0.2,0.3)。

<details>
<summary>概念辨析　透视后所有属性都能直接线性插值吗？</summary>

否。通常还需按深度校正。

</details>

<details>
<summary>试一试　点 (0.7,0.6) 在例中三角形内吗？</summary>

第一权重为 −0.3，故在外部。

</details>

## 选读与练习

- Marschner 与 Shirley《Fundamentals of Computer Graphics》　相机与光栅化
- Hughes 等《Computer Graphics: Principles and Practice》　坐标系统与变换

- [中科大试卷 · 计算机图形学](AMCM.md#group-56)
