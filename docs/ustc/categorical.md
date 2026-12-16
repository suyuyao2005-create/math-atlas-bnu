# 属性数据分析

[返回学习目录](README.md) · [先修课 · 数理统计](https://math-atlas-lrs.jocosechasm32.chatgpt.site/#stats)

**类别之间的关联怎样量化？**

## 1　四格表与优势比

**成功率 80% 和 50% 的优势差几倍？**

优势是成功概率除以失败概率。

四格计数 a、b、c、d 按行列出且均为正，样本优势比等于交叉乘积比。

$$
\widehat{OR}=ad/(bc)
$$

1. 两行计数为 a、b 和 c、d，均正，组内成功比失败即为优势。
2. 两行优势相除后约去行总数。

**例题**　8、2 与 5、5 的优势比为 4，风险比为 1.6。

<details>
<summary>概念辨析　交换两组结果不变吗？</summary>

否。取倒数。

</details>

<details>
<summary>试一试　独立时总体优势比多少？</summary>

两组条件概率相同，正概率下为一。

</details>

## 2　Logit 链接

**线性预测超过 1 怎么办？**

把线性组合解释成对数优势。

二元 logistic 回归中，其余变量固定，x 每增一单位，优势乘以斜率的指数。

$$
p(x)=e^{a+bx}/(1+e^{a+bx})
$$

1. 指数化得到优势。
2. 由优势解出概率，x 增加一单位时优势乘以指数系数。

**例题**　a=0、b=log 2，x 从 0 到 1，概率从 1/2 变为 2/3。

<details>
<summary>概念辨析　优势翻倍概率也翻倍吗？</summary>

否。仍需归一化。

</details>

<details>
<summary>试一试　例中 x=2 的概率呢？</summary>

优势为 4，概率为 4/5。

</details>

## 3　独立性检验

**四格表偏离独立有多远？**

保留行列边际估计独立模型下的计数。

行列总数记为 R、C。独立抽样、固定表格大小且各格总体概率为正时，Pearson 统计量有渐近卡方分布。

$$
E_{ij}=R_i C_j/n,\quad X^2=\sum (O-E)^2/E
$$

1. 独立模型将边际比例相乘，再乘总数。
2. 各格平方误差除以期望后相加。独立抽样且各格概率正时有大样本卡方近似。

**例题**　两行 (30,20)、(20,30)，期望均 25，统计量 4，自由度 1。

<details>
<summary>概念辨析　稀疏小表可无条件用近似吗？</summary>

否。可考虑 Fisher 精确检验。

</details>

<details>
<summary>试一试　三行四列自由度？</summary>

边际固定后前两行三列可自由指定，共 6。

</details>

## 选读与练习

- Agresti《An Introduction to Categorical Data Analysis》　四格表与条件优势比
- McCullagh 与 Nelder《Generalized Linear Models》　链接函数与二项响应

- [中科大试卷 · 属性数据分析](ProbStat.md#group-40)
