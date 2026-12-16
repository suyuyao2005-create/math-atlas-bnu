# 多元统计分析

[返回学习目录](README.md) · [先修课 · 数理统计](https://math-atlas-lrs.jocosechasm32.chatgpt.site/#stats)

**把相关指标压成少数方向，会遗失多少变化？**

## 1　协方差矩阵

**两项分数总一起涨，怎样记录？**

把每项减去均值，观察偏差的乘积。

随机向量有有限二阶矩时，线性组合的方差由协方差矩阵 Σ 的二次型给出。

$$
\operatorname{Var}(a^\top X)=a^\top\Sigma a
$$

1. 二阶矩有限时将投影中心化后平方。
2. 各项取期望得到协方差，按权重组合。

**例题**　两个单位方差指标协方差为 0.8，和的方差为 3.6，差的为 0.4。

<details>
<summary>概念辨析　零协方差保证独立吗？</summary>

否。标准正态和它的平方是反例。

</details>

<details>
<summary>试一试　两个指标平均值的方差？</summary>

和的方差除以四，得 0.9。

</details>

## 2　主成分

**哪个方向保留的方差最大？**

限定单位方向，避免靠放大尺度获胜。

协方差矩阵的最大特征值就是单位投影方差的最大值。

$$
\max_{\|a\|=1}a^\top\Sigma a=\lambda_1
$$

1. 在协方差矩阵的正交特征基中展开向量。
2. 方差变成特征值的加权平均，沿最大特征向量取到上界。

**例题**　上例主方向为 (1,1)/√2，方差 1.8，占总方差 90%。

<details>
<summary>概念辨析　方向正负唯一吗？</summary>

否。取反不改变投影方差。

</details>

<details>
<summary>试一试　去掉主方向损失多少方差？</summary>

去掉最大特征值 1.8，只剩 0.2。

</details>

## 3　马氏距离

**同样偏离一个单位，哪个方向更罕见？**

沿每个主轴用自己的标准差量长度。

协方差正定时，马氏距离等于白化后的欧氏距离。

$$
d^2=(x-\mu)^\top\Sigma^{-1}(x-\mu)
$$

1. 协方差正定时将偏差旋转到主轴坐标。
2. 逐项平方除以相应特征值，再相加得到逆矩阵二次型。

**例题**　不相关且方差 9、1，偏差 (3,1) 的距离平方是 2。

<details>
<summary>概念辨析　完全共线能直接求逆吗？</summary>

否。须先处理零特征值。

</details>

<details>
<summary>试一试　偏差 (0,2) 与 (3,0) 哪个更远？</summary>

平方距离 4 与 1，前者更远。

</details>

## 选读与练习

- Johnson 与 Wichern《Applied Multivariate Statistical Analysis》　从散点图到协方差椭圆
- Anderson《An Introduction to Multivariate Statistical Analysis》　用特征分解推导主成分

- [中科大试卷 · 多元统计分析、时间序列分析、抽样调查](ProbStat.md#group-34)
- [中科大试卷 · 多元统计分析A](ProbStat.md#group-42)
