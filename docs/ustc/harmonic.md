# 调和分析

[返回学习目录](README.md) · [先修课 · 傅里叶分析](https://math-atlas-lrs.jocosechasm32.chatgpt.site/#fourier)

**给频率加权为何能更可靠地重建函数？**

## 1　Dirichlet 核

**截断频率在空间里做什么？**

把系数积分合并为卷积。

圆周上取两侧至 n 频的对称部分和，其卷积核有显式表达。

$$
D_n(t)=\sum_{k=-n}^ne^{ikt}=\frac{\sin((n+1/2)t)}{\sin(t/2)}
$$

1. 交换有限和与积分，圆周卷积按 2π 归一。
2. 提取最低频后用等比和公式，零点连续延拓。

**例题**　n=1 得 1+2cos t，在 π 处为 −1。

<details>
<summary>概念辨析　积分归一保证非负吗？</summary>

否。该核振荡。

</details>

<details>
<summary>试一试　零点核高是多少？</summary>

每项一，共 2n+1。

</details>

## 2　Fejér 核

**再平均一次为什么消除负权？**

按频率统计出现次数。

从零阶起对前 n 个部分和取平均，所得核非负且归一化积分为一。

$$
F_n(t)=n^{-1}\left|\sum_{k=0}^{n-1}e^{ikt}\right|^2
$$

1. 展开模方，按指标差分组。
2. 系数为 1−|k|/n，恰为从零阶起 n 个部分和的平均权重。

**例题**　n=2 得 1+cos t，处处非负。

<details>
<summary>概念辨析　最高频与常数项同权吗？</summary>

否。最高频权重是 1/n。

</details>

<details>
<summary>试一试　n=5 时频率 2 的权重？</summary>

出现三次，权重 3/5。

</details>

## 3　一致逼近

**尖核为何能重建连续函数？**

将误差按距离分为近处与远处。

Fejér 平均对每个连续周期函数一致收敛。

$$
\|F_n*f-f\|_\infty\to0
$$

1. 连续周期函数一致连续，近处误差小，非负归一核保持这个界。
2. 远离零的基本周期部分用等比和公式把核控制为常数除以 n。

**例题**　cos t 的振幅变成 1−1/n，最大误差 1/n。

<details>
<summary>概念辨析　跳跃函数也能这样一致逼近吗？</summary>

否。连续函数的一致极限连续。

</details>

<details>
<summary>试一试　常数项的误差多大？</summary>

零频权重为一，误差为零。

</details>

## 选读与练习

- Katznelson《An Introduction to Harmonic Analysis》　比较两种求和核
- Stein 与 Shakarchi《Fourier Analysis》　卷积与近似恒等

- [中科大试卷 · 调和分析](APDE.md#group-8)
