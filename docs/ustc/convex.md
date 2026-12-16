# 凸优化

[返回学习目录](README.md) · [先修课 · 最优化理论与方法](https://math-atlas-lrs.jocosechasm32.chatgpt.site/#opt)

**一张支撑平面为什么能给出全局最优证据？**

## 1　一阶刻画

**一点的梯度管多远？**

凸函数在两点之间不高于连线。

开凸域上的可微凸函数在任何点的切平面都给出全局下界。

$$
f(y)\ge f(x)+\nabla f(x)^\top(y-x)
$$

1. 开凸域上的可微凸函数，在 x+t(y−x) 处写凸性。
2. 减去 f(x)，除以 t>0 再趋零，得到方向导数。

**例题**　平方函数与切线的竖直差是 (y−x)²。

<details>
<summary>概念辨析　梯度为零能判全局最小吗？</summary>

是。支撑面水平。

</details>

<details>
<summary>试一试　最小点一定唯一吗？</summary>

常数凸函数处处最小，严格凸才至多一个。

</details>

## 2　凸集投影

**边界极小点为何不要求梯度为零？**

约束可能挡住所有下降方向。

有限维非空闭凸集上的欧氏投影由下列内积条件唯一刻画。

$$
p=P_Cx\iff\langle x-p,y-p\rangle\le0\quad(y\in C)
$$

1. 有限维非空闭凸集内从 p 向 y 移动，距离平方右导数非负。
2. 反向展开平方距离，交叉项由此非负。

**例题**　把 −2 投到非负半轴得零，任意 y≥0 有 −2y≤0。

<details>
<summary>概念辨析　去掉凸性仍唯一吗？</summary>

否。零点到 ±1 等距。

</details>

<details>
<summary>试一试　(3,4) 投到单位闭圆盘得什么？</summary>

径向缩短到 (0.6,0.8)，用内积判据核验。

</details>

## 3　对偶下界

**怎样给出最优证书？**

用非负乘子为不等式约束定价。

最小化 f 且 g≤0，任何非负乘子都给出最优值的下界。

$$
\inf_x(f(x)+\lambda g(x))\le p^\star
$$

1. 最小化 f 且 g≤0，对可行点加权项非正。
2. 放开约束取下确界只会更小，与可行值相等即认证最优。

**例题**　最小化 x² 且 x≥1，乘子 2 给出 (x−1)²+1，下界 1 可达。

<details>
<summary>概念辨析　弱对偶要求凸性吗？</summary>

否。构造下界只用符号。

</details>

<details>
<summary>试一试　约束换成 x≥3 如何取乘子？</summary>

取 6，配方为 (x−3)²+9。

</details>

## 选读与练习

- Boyd 与 Vandenberghe《Convex Optimization》　割线与支撑平面
- Bertsekas《Convex Optimization Theory》　约束与对偶下界

- [中科大试卷 · 凸优化](ProbStat.md#group-41)
