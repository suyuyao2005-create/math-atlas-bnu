# 时间序列分析

[返回学习目录](README.md) · [先修课 · 随机过程初步](https://math-atlas-lrs.jocosechasm32.chatgpt.site/#process)

**今天的扰动会在未来留下多久的痕迹？**

## 1　弱平稳与自协方差

**相邻两天为什么相关？**

弱平稳要求均值恒定，二阶矩有限且协方差只依赖时差。

相邻两个独立同分布中心噪声相加构成弱平稳过程，噪声方差记为 σ²。

$$
X_t=e_t+e_{t-1},\quad\gamma(1)=\sigma^2
$$

1. 取独立同分布中心噪声，方差 σ²。展开相邻观测乘积。
2. 不同时点噪声的乘积均值为零，只剩共享噪声的平方。

**例题**　方差 2σ²，一阶相关 1/2，二阶相关为零。

<details>
<summary>概念辨析　弱平稳要求独立吗？</summary>

否。共享噪声就可产生相关。

</details>

<details>
<summary>试一试　两天前的相关是多少？</summary>

不再共享噪声，协方差为零。

</details>

## 2　一阶自回归

**冲击怎样逐期传播？**

旧状态乘固定系数再加新噪声。

系数绝对值小于一且新息独立同分布、均值零、方差有限为正时，因果平稳解的相关按几何规律衰减。

$$
X_t=\phi X_{t-1}+e_t,\quad\rho(k)=\phi^{|k|}
$$

1. 独立中心噪声方差有限且为正，系数绝对值小于一，反复代入得平方可和的因果平稳解。
2. 与过去状态求协方差，新噪声项消失，每期多乘一次系数。

**例题**　系数 −0.5 时前两阶相关为 −0.5、0.25。

<details>
<summary>概念辨析　负系数意味着震荡发散吗？</summary>

否。符号交替，绝对值决定衰减。

</details>

<details>
<summary>试一试　系数 0.8，三期后冲击剩多少？</summary>

连续乘三次得到 0.512。

</details>

## 3　多步预测

**预报越远误差会无限增大吗？**

把未来拆成已知状态和未出现的冲击。

在前述平稳模型中，给定过去的 h 步最优均方预测的误差方差如下。

$$
\operatorname{MSE}_h=\sigma^2\sum_{j=0}^{h-1}\phi^{2j}
$$

1. 上节模型中未来噪声条件均值为零，最优均方预测为 $\phi^hX_t$。
2. 预测误差只含未来独立冲击，按系数平方加总方差。

**例题**　φ=1/2，单位噪声方差，两步误差 1.25，极限 4/3。

<details>
<summary>概念辨析　平稳模型中误差一定发散吗？</summary>

否。几何和收敛。

</details>

<details>
<summary>试一试　上述模型一步预测误差方差是多少？</summary>

只含下一期噪声，方差为一。

</details>

## 选读与练习

- Brockwell 与 Davis《Introduction to Time Series and Forecasting》　白噪声与自回归
- Shumway 与 Stoffer《Time Series Analysis and Its Applications》　预测误差与诊断

- [中科大试卷 · 多元统计分析、时间序列分析、抽样调查](ProbStat.md#group-34)
- [中科大试卷 · 时间序列分析A](ProbStat.md#group-43)
