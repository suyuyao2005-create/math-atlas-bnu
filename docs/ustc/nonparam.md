# 非参数统计

[返回学习目录](README.md) · [先修课 · 数理统计](https://math-atlas-lrs.jocosechasm32.chatgpt.site/#stats)

**只保留顺序，还能检验什么？**

## 1　符号检验

**极端大值会改变中位数检验吗？**

只记观测落在候选中位数的哪一侧。

独立同分布连续样本在中位数假设下，正号数有精确的二项零分布。

$$
S=\sum_i1_{\{X_i>m_0\}}\sim B(n,1/2)
$$

1. 独立同分布连续样本在中位数假设下左右各半。
2. 独立指示量相加得到精确零分布。

**例题**　五个全落右侧单侧概率 1/32，两端合计 1/16。

<details>
<summary>概念辨析　这是检验总体均值吗？</summary>

否。偏态总体均值和中位数可不同。

</details>

<details>
<summary>试一试　三次全在右侧的概率？</summary>

独立相乘为 1/8。

</details>

## 2　秩和检验

**两组同分布时，第一组占哪些名次？**

合并样本从小到大编号，零假设下标签可交换。

独立连续样本量为 m、n，同分布假设下第一组的秩和 W 有如下均值。

$$
EW=m(m+n+1)/2
$$

1. 连续独立样本量为 m、n，每个秩进入第一组概率为 m/(m+n)。
2. 乘所有秩之和即得期望。

**例题**　各两人，第一组占第 1、4 位，秩和 5 恰好是期望。

<details>
<summary>概念辨析　严格递增变换会改变秩吗？</summary>

否。次序保持。

</details>

<details>
<summary>试一试　第一组占最小两个位置的概率？</summary>

六个子集等可能，故为 1/6。

</details>

## 3　经验分布函数

**不选分布族怎样估计概率？**

每个观测放上相等质量。

固定 x，独立同分布样本的经验分布函数是总体分布函数的无偏估计。

$$
F_n(x)=n^{-1}\sum_i1_{\{X_i\le x\}}
$$

1. 固定 x，每项为成功率 F(x) 的指示量。
2. 独立同分布时均值无偏，方差为 F(x)(1−F(x))/n。

**例题**　样本 1、2、2、4 在 2 处跳跃 1/2，取值 3/4。

<details>
<summary>概念辨析　逐点方差趋零直接证明一致收敛吗？</summary>

否。还要同时控制所有位置。

</details>

<details>
<summary>试一试　固定点经验分布的最大方差？</summary>

成功率一半时达到 1/(4n)。

</details>

## 选读与练习

- Hollander 等《Nonparametric Statistical Methods》　符号和秩统计量
- Wasserman《All of Nonparametric Statistics》　经验分布与平滑估计

- [中科大试卷 · 非参数统计](ProbStat.md#group-37)
