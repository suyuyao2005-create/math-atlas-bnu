# 代数数论

[返回学习目录](README.md) · [先修课 · 数论初步](https://math-atlas-lrs.jocosechasm32.chatgpt.site/#number)

**元素分解失去唯一性后，理想能找回什么规律？**

## 1　代数整数

**有分母还可能是代数整数吗？**

满足首一整系数多项式的数叫代数整数。

有理数中的代数整数恰好是普通整数。

$$
(a/b)^n+c_1(a/b)^{n-1}+\cdots+c_n=0
$$

1. 对有理数取既约分数，等式乘 b 的 n 次方。
2. 除首项外全部含 b，所以 b 整除 a 的 n 次方，只能为单位。

**例题**　黄金比例虽然写有分母 2 却满足 x²−x−1=0，它是无理数。

<details>
<summary>概念辨析　每个代数数都是代数整数吗？</summary>

否。1/2 就不满足。

</details>

<details>
<summary>试一试　√3 是代数整数吗？</summary>

它满足首一式 x²−3=0。

</details>

## 2　非唯一分解

**怎样证明一个因子再也拆不开？**

在 Z[√−5] 中乘共轭得非负整数范数，且范数保乘法。

在 Z[√−5] 中，整数 6 存在两种不等价的不可约分解。

$$
6=2\cdot3=(1+\sqrt{-5})(1-\sqrt{-5})
$$

1. 范数 a²+5b² 不能取 2 或 3。
2. 四个因子的范数为 4、9、6、6，均不能分成两个非单位范数。两组范数不同。

**例题**　2 整除右边乘积，却不整除任一个因子。

<details>
<summary>概念辨析　不可约元必为素元吗？</summary>

否。这里的 2 就是反例。

</details>

<details>
<summary>试一试　该环的单位有哪些？</summary>

范数必须为一，解得 ±1。

</details>

## 3　素理想分歧

**理想 (2) 怎样拆？**

记 s=√−5，把 2 与 1+s 放进同一理想。

在同一个环里，(2) 是一个素理想的平方。

$$
P=(2,1+s),\quad P^2=(2)
$$

1. 模 P 后 2 为零，s 等于 1，商为二元域，故 P 素。
2. 平方理想由 4、2+2s、−4+2s 生成，全是偶数倍。后两者相减得 6，再减 4 得 2。

**例题**　素理想出现二次方，对应分歧。

<details>
<summary>概念辨析　P 是主理想吗？</summary>

否。若有生成元，平方关系迫使其范数为 2。

</details>

<details>
<summary>试一试　为什么 (2) 不是素理想？</summary>

1+s 的类非零，平方却为零。

</details>

## 选读与练习

- Marcus《Number Fields》　二次数域和范数
- Stewart 与 Tall《Algebraic Number Theory and Fermat’s Last Theorem》　元素与素理想分解

- [中科大试卷 · 代数数论](AlgNT.md#group-50)
