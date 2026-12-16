# 抽样调查

[返回学习目录](README.md) · [先修课 · 数理统计](https://math-atlas-lrs.jocosechasm32.chatgpt.site/#stats)

**抽样方法怎样决定权重与精度？**

## 1　逆概率加权

**入样机会小的人如何代表总体？**

总体数值固定，随机性来自抽取谁。

已知每个单位正的包含概率 π，用是否入样的指示量 I 构造无偏总量估计。

$$
\hat T=\sum_i I_i y_i/\pi_i
$$

1. 单位入样概率为正且已知，指示量期望等于这项概率。
2. 逐项取期望消去分母，得到总体总量。

**例题**　10、20 按 1/4、3/4 抽一个，估计为 40 或 80/3，期望 30。

<details>
<summary>概念辨析　无偏要求每次都估准吗？</summary>

否。比较的是重复抽样平均。

</details>

<details>
<summary>试一试　若两个单位都必入样呢？</summary>

权重都为一，估计恒为 30。

</details>

## 2　有限总体修正

**普查为什么没有抽样误差？**

不放回抽中大值会让剩余均值变小。

总体大小 N，简单随机不放回抽取 n 个。总体方差 S² 使用 N−1 作分母。

$$
\operatorname{Var}(\bar y_s)=S^2(1-n/N)/n
$$

1. 简单不放回抽样，S² 分母 N−1，单次方差为 (N−1)S²/N。
2. 随机排列总和固定，由对称性两次协方差为 −S²/N。展开均值方差即得。

**例题**　N=100、n=20、S²=25 时方差 1。

<details>
<summary>概念辨析　抽总体一半能忽略修正吗？</summary>

否。方差要乘一半。

</details>

<details>
<summary>试一试　普查时方差呢？</summary>

n=N，修正因子降到零。

</details>

## 3　分层抽样

**每年级抽十人，能直接平均吗？**

样本中各年级比例未必等于全校构成。

层内简单随机抽样，按总体层权重合并得到无偏总体均值估计。

$$
\hat\mu=\sum_h(N_h/N)\bar y_h
$$

1. 层内简单随机抽样，层样本均值无偏。
2. 乘层人数估计层总数，再合计除以总人数。

**例题**　人数比 1∶3，样本均值 60、80，加权均值 75。

<details>
<summary>概念辨析　等额抽样保证等权吗？</summary>

否。要按目标总体构成加权。

</details>

<details>
<summary>试一试　人数比例对调呢？</summary>

四分之三乘 60 加四分之一乘 80 得 65。

</details>

## 选读与练习

- Cochran《Sampling Techniques》　不放回抽样与分层
- Lohr《Sampling: Design and Analysis》　抽样设计与无响应

- [中科大试卷 · 多元统计分析、时间序列分析、抽样调查](ProbStat.md#group-34)
