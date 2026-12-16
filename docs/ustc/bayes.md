# 贝叶斯分析

[返回学习目录](README.md) · [先修课 · 数理统计](https://math-atlas-lrs.jocosechasm32.chatgpt.site/#stats)

**把参数放进概率模型后，数据怎样改变预测？**

## 1　后验赔率

**一次正面有多支持偏硬币？**

分别在两种假设下计算同一数据出现的概率，取比值得到证据的强度。

两个简单假设的先验和似然都为正时，后验赔率等于先验赔率乘似然比。

$$
\frac{P(H_1\mid x)}{P(H_0\mid x)}=\frac{P(H_1)}{P(H_0)}\frac{p(x\mid H_1)}{p(x\mid H_0)}
$$

1. 将后验各自写成联合概率除以边际概率。
2. 取比消掉公共分母，把正的先验赔率乘似然比。

**例题**　正面率 0.8 与 0.5 先验各半，一次正面后偏币赔率为 1.6，概率为 8/13。

<details>
<summary>概念辨析　似然比直接乘先验概率吗？</summary>

否。乘的是赔率，概率还要归一化。

</details>

<details>
<summary>试一试　随后又一次反面，给定硬币后独立，赔率变多少？</summary>

反面似然比 0.2/0.5，新赔率 0.64。

</details>

## 2　Beta 共轭更新

**不知道偏向程度时，怎样保留全部可能的成功率？**

Beta 密度的两个指数可以吸收成功和失败次数。

给定成功率后试验独立，先验为 Beta(a,b) 且参数为正，观察到 n 次中有 s 次成功。

$$
p\mid s\sim\mathrm{Beta}(a+s,b+n-s)
$$

1. 正参数先验密度正比于 $p^{a-1}(1-p)^{b-1}$。
2. 给定 p 时 n 次独立试验成功 s 次，乘似然后合并指数，与 p 无关的因子被归一化消去。

**例题**　均匀先验下三次试验成功两次，后验为 Beta(3,2)。

<details>
<summary>概念辨析　后验众数一定等于均值吗？</summary>

否。上例众数 2/3，均值 3/5。

</details>

<details>
<summary>试一试　再观察两次失败呢？</summary>

第二个参数增加 2，得到 Beta(3,4)。

</details>

## 3　后验预测

**未来两次都成功的概率能用均值平方吗？**

两次试验共用同一未知参数，应先条件化再平均。

后验为 Beta(A,B)，给定参数后两次未来试验条件独立，联合成功率等于参数的后验二阶矩。

$$
P(11\mid x)=E(p^2\mid x)=\frac{A(A+1)}{(A+B)(A+B+1)}
$$

1. 后验为 Beta(A,B) 时下一次成功概率 A/(A+B)。
2. 第一次成功后再更新参数，第二次成功概率为 (A+1)/(A+B+1)，相乘。

**例题**　Beta(3,2) 得 0.4，大于 0.6²。

<details>
<summary>概念辨析　两种算法的差恰是后验方差吗？</summary>

是。二阶矩减均值平方就是方差。

</details>

<details>
<summary>试一试　均匀先验下未看数据，两次都成功的概率？</summary>

代入 A=B=1，得到 1/3。

</details>

## 选读与练习

- Gelman 等《Bayesian Data Analysis》　先验与后验预测
- Hoff《A First Course in Bayesian Statistical Methods》　共轭更新与模拟

- [中科大试卷 · 贝叶斯分析](ProbStat.md#group-38)
