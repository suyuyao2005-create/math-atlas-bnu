# 高等概率论

[返回学习目录](README.md) · [先修课 · 测度与概率](https://math-atlas-lrs.jocosechasm32.chatgpt.site/#measure)

**信息越来越细时，条件期望如何逼近真实观测？**

## 1　条件期望

**只知道骰子奇偶，怎样猜点数？**

能用的预测在可观测信息的每一块上只能取同一值。

对可积变量和由有限分割生成的信息，在正概率块 A 上条件期望为块内平均。

$$
E[X\mid\mathcal G](\omega)=E[X1_A]/P(A),\quad \omega\in A
$$

1. 对有限分割生成的 σ 代数和可积 X，设正概率块 A 上预测为 c。
2. 令块上积分 cP(A) 等于原变量在该块的积分，再除以概率。

**例题**　公平骰子在奇数块上预测 3，偶数块上预测 4。

<details>
<summary>概念辨析　条件期望总是常数吗？</summary>

否。不同信息块可给出不同的值。

</details>

<details>
<summary>试一试　只报告点数大于 4，大于时猜多少？</summary>

5、6 等可能，平均 5.5。

</details>

## 2　塔式性质

**先听详细报告再抹掉细节，和直接听摘要一样吗？**

粗信息中的事件在细信息中也可以辨认。

两层 σ 代数嵌套时，细层的条件期望再向粗层投影，等于直接向粗层投影，等式几乎处处成立。

$$
\mathcal G\subseteq\mathcal H\Rightarrow E[E(X\mid\mathcal H)\mid\mathcal G]=E(X\mid\mathcal G)
$$

1. 取任一粗事件，外层条件期望在其上的积分等于内层变量的积分。
2. 该事件也属于细层，再用一次定义回到 X。唯一性给出几乎处处相等。

**例题**　把奇偶两预测按各自概率平均得到 3.5。

<details>
<summary>概念辨析　合并两块总能直接算术平均吗？</summary>

否。概率不同时必须加权。

</details>

<details>
<summary>试一试　两块预测 2、8，概率 3/4、1/4，合并得多少？</summary>

乘权求和为 3.5。

</details>

## 3　闭鞅与均方误差

**多拿一次观测，预测会更差吗？**

平方可积时，条件期望是投影，更新量与旧信息正交。

把平方可积变量 X 在递增信息下的条件期望记为 M，连续两次均方误差之差等于预测增量的二阶矩。

$$
E(X-M_n)^2-E(X-M_{n+1})^2=E(M_{n+1}-M_n)^2
$$

1. 递增信息下令 $M_n=E[X\mid\mathcal F_n]$，塔式性质给出鞅关系。
2. 旧误差等于新误差加预测增量，新误差在新信息下条件均值为零，交叉项消失。

**例题**　从只知骰子奇偶到知道点数，原来的块内方差 8/3 全部消失。

<details>
<summary>概念辨析　每个样本上都更准吗？</summary>

否。这里比较平均平方损失。

</details>

<details>
<summary>试一试　若两次预测几乎处处相同，损失改善多少？</summary>

增量为零，改善量为零。

</details>

## 选读与练习

- Durrett《Probability: Theory and Examples》　条件期望和鞅
- Williams《Probability with Martingales》　信息更新和停止时刻

- [中科大试卷 · 高等概率论](ProbStat.md#group-32)
