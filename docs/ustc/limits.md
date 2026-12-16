# 极限理论

[返回学习目录](README.md) · [先修课 · 测度与概率](https://math-atlas-lrs.jocosechasm32.chatgpt.site/#measure)

**随机误差消失和平均值收敛之间隔着什么条件？**

## 1　依概率收敛

**罕见巨额损失会影响均值吗？**

依概率收敛只看是否越过固定阈值。

下列尖峰依概率趋于零，但期望始终为一。

$$
X_n=n1_{\{U<1/n\}},\quad U\sim U(0,1)
$$

1. 正阈值固定后，n 足够大时越界概率为 1/n。
2. 期望还要乘峰高 n，因此恒为一。

**例题**　n=100，99% 情况取零，其余取 100。

<details>
<summary>概念辨析　依概率趋零推出均值趋零吗？</summary>

否。尖峰质量没有消失。

</details>

<details>
<summary>试一试　峰高换成根号 n，均值呢？</summary>

乘 1/n 后为 1/√n，趋零。

</details>

## 2　一致可积性

**怎样让尾部贡献统一变小？**

先选截断高度，再同时处理整个函数族。

若某个正 δ 对应的高阶绝对矩一致有界，则该族一致可积。

$$
E[|X|1_{\{|X|>K\}}]\le K^{-\delta}E|X|^{1+\delta}
$$

1. δ 正时在尾部乘以不小于一的因子。
2. 若高阶矩一致有界，右端上确界随 K 增大趋零。

**例题**　二阶矩不超过 4，阈值 100，尾期望至多 0.04。

<details>
<summary>概念辨析　一阶绝对矩有界够吗？</summary>

否。上节尖峰给出反例。

</details>

<details>
<summary>试一试　想把尾期望压到 0.01 以内，阈值可取多少？</summary>

4/K≤0.01，取 K=400 即可。

</details>

## 3　特征函数与中心极限

**为什么除以根号 n？**

独立项的方差相加，标准差只按平方根增长。

独立同分布、均值零方差一时，标准化之和依分布收敛到标准正态。

$$
[\varphi_X(t/\sqrt n)]^n\to e^{-t^2/2}
$$

1. 独立同分布、均值零方差一时，特征函数在零点展开为 $1-u^2/2+o(u^2)$。
2. 独立使求和变乘积，取幂极限后由连续性定理得到标准正态极限。

**例题**　对称取 ±1 的特征函数为 cos t，展开得到同一极限。

<details>
<summary>概念辨析　原和的方差趋一吗？</summary>

否。原和方差为 n。

</details>

<details>
<summary>试一试　单项方差为 9 如何归一？</summary>

中心化的和除以 3√n。

</details>

## 选读与练习

- Billingsley《Convergence of Probability Measures》　分布函数与弱收敛
- Durrett《Probability: Theory and Examples》　截断与中心极限

- [中科大试卷 · 极限理论（胡治水）](ProbStat.md#group-35)
