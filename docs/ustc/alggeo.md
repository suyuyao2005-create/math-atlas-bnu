# 代数几何

[返回学习目录](README.md) · [先修课 · 近世代数](https://math-atlas-lrs.jocosechasm32.chatgpt.site/#abstract)

**如何从多项式环的运算看见几何？**

## 1　理想与零点集

**同时满足方程和至少满足一组如何区分？**

同时成立要合并约束，至少一组成立可用乘积。

域上仿射空间中，理想之和对应交集，乘积对应并集。

$$
V(I+J)=V(I)\cap V(J),\quad V(IJ)=V(I)\cup V(J)
$$

1. 消去两组生成元等于消去所有线性组合。
2. 若两边都不属于，各取一个非零值，域中相乘仍非零。

**例题**　xy=0 给两轴的并，x=y=0 只给原点。

<details>
<summary>概念辨析　零集相同就理想相同吗？</summary>

否。x 和 x² 给相同零集。

</details>

<details>
<summary>试一试　x(x−1)=0 在平面中是什么？</summary>

两条平行线 x=0 与 x=1。

</details>

## 2　坐标环

**在抛物线上需要两个独立坐标吗？**

两个多项式若相差曲线方程的倍数就有同一限制。

把 y 换成 x 的平方得到一个从抛物线坐标环到一元多项式环的同构。

$$
k[x,y]/(y-x^2)\cong k[x]
$$

1. 代入 y=x² 的映射满射。
2. 按 y 除以 y−x²，余式只含 x，因此核恰为这个主理想。

**例题**　xy+y 在商中为 x³+x²。

<details>
<summary>概念辨析　取商也消去 x 吗？</summary>

否。x 仍可自由变化。

</details>

<details>
<summary>试一试　y²−x⁴ 在商中的类？</summary>

含因子 y−x²，故为零。

</details>

## 3　奇点与切空间

**尖点处一阶近似出了什么问题？**

把点换成点加位移，只保留一次项。

复平面中单个方程定义的超曲线，其代数切空间由该方程微分的核给出。

$$
T_p=\{(u,v):f_x(p)u+f_y(p)v=0\}
$$

1. 复平面曲线 f=0 在点 p 展开，常数项为零。
2. 梯度非零时有一个约束，梯度为零时一次条件消失。

**例题**　y²=x³ 在原点的代数切空间是整个平面。

<details>
<summary>概念辨析　这代表所有直线都在曲线上吗？</summary>

否。一次近似忽略高阶限制。

</details>

<details>
<summary>试一试　抛物线在 (1,1) 的切向量？</summary>

满足 v−2u=0，可取 (1,2)。

</details>

## 选读与练习

- Cox、Little 与 O’Shea《Ideals, Varieties, and Algorithms》　消元和代入
- Reid《Undergraduate Algebraic Geometry》　仿射曲线和切空间

- [中科大试卷 · 代数几何](AlgNT.md#group-48)
