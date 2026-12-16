# 李代数

[返回学习目录](README.md) · [先修课 · 代数学选讲](https://math-atlas-lrs.jocosechasm32.chatgpt.site/#algtopics)

**无穷小变换怎样记录对称的不交换性？**

## 1　矩阵交换子

**两个小变换交换顺序，差别从哪一阶出现？**

对指数变换展开，两种顺序的一次项相同。

矩阵交换子是 Lie 括号，刻画指数变换交换顺序时二阶的差异。

$$
[X,Y]=XY-YX
$$

1. 二阶的平方项也相同，差别来自混合项。
2. 比较系数得到括号。循环展开三重嵌套括号，各项相消得到 Jacobi 恒等式。

**例题**　E₁₂ 与 E₂₁ 的交换子为对角矩阵 (1,−1)。

<details>
<summary>概念辨析　交换子的迹恒为零吗？</summary>

是。迹对两个因子循环不变。

</details>

<details>
<summary>试一试　两对角阵的括号？</summary>

可以交换，故为零。

</details>

## 2　sl₂ 关系

**如何用少数括号决定全部结构？**

二阶无迹矩阵由上下非对角基 E、F 和对角基 H 生成。

取 H 为对角元 1、−1 的对角矩阵，E 和 F 分别为上下非对角矩阵单位。

$$
[H,E]=2E,\quad [H,F]=-2F,\quad[E,F]=H
$$

1. H 的对角元为 1、−1，左乘缩放行，右乘缩放列，差给前两式。
2. 直接乘得第三式，再用双线性。

**例题**　[H,E+F]=2E−2F。

<details>
<summary>概念辨析　E 与 F 张成李子代数吗？</summary>

否。括号跑出了平面。

</details>

<details>
<summary>试一试　求 [E,H]。</summary>

由反对称性为 −2E。

</details>

## 3　权的升降

**E 为什么叫升算子？**

表示空间里把 H 的特征值称为权。

在表示中，若 v 的权为 λ，则 Ev 非零时权为 λ+2。

$$
H(Ev)=E(Hv)+[H,E]v=(\lambda+2)Ev
$$

1. 取 Hv=λv，用括号关系交换次序。
2. 合并系数，若 Ev 非零则权增加二。

**例题**　标准表示第二基向量权 −1，经 E 得权 1。

<details>
<summary>概念辨析　E 必将非零向量送到非零向量吗？</summary>

否。最高权向量可被它消掉。

</details>

<details>
<summary>试一试　F 作用后权如何变？</summary>

若非零，利用第二个关系得到 λ−2。

</details>

## 选读与练习

- Hall《Lie Groups, Lie Algebras, and Representations》　矩阵指数与交换子
- Humphreys《Introduction to Lie Algebras and Representation Theory》　基与权

- [中科大试卷 · 李代数](AlgNT.md#group-51)
