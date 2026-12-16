# 交换代数

[返回学习目录](README.md) · [先修课 · 近世代数](https://math-atlas-lrs.jocosechasm32.chatgpt.site/#abstract)

**只看素理想附近能恢复多少整体信息？**

## 1　素理想

**取商怎样避免非零元相乘为零？**

元素的剩余类为零恰好表示它属于理想。

含幺交换环中的真理想 P 为素理想，当且仅当商环为整环。

$$
ab\in P\Rightarrow a\in P\ \text{或}\ b\in P
$$

1. 含幺交换环中对真理想取商，两个类乘积为零表示乘积属于 P。
2. 翻译整环无零因子的条件，恰得素理想定义。

**例题**　整数模 6，2 与 3 相乘为零，所以 (6) 不素。

<details>
<summary>概念辨析　素理想都极大吗？</summary>

否。整数环零理想素而不极大。

</details>

<details>
<summary>试一试　整数模 7 呢？</summary>

商为域，故 (7) 极大且素。

</details>

## 2　局部化

**怎样只保留一个素理想附近的信息？**

允许 P 外的元素作分母，素性保证分母的乘积合法。

整环在素理想 P 处局部化后，一个分数是单位当且仅当分子在 P 之外。

$$
R_P=\{a/s:s\notin P\}
$$

1. 整环中分子在 P 外的分数可直接倒置。
2. 分子在 P 内时，乘积的分子仍在 P，不可能等于分母在 P 外的单位元。

**例题**　整数在 (3) 处局部化后 1/2 合法，1/3 不合法。

<details>
<summary>概念辨析　6/5 在这里可逆吗？</summary>

否。分子被 3 整除。

</details>

<details>
<summary>试一试　2/5 能倒置吗？</summary>

分子不被 3 整除，逆为 5/2。

</details>

## 3　从局部到整体

**非零模能在每个局部都消失吗？**

把能杀死非零元素的所有系数收集成湮灭理想。

含幺交换环上的模若在所有极大理想处局部化后均为零，原模也为零。

$$
M=0\iff M_{\mathfrak m}=0\quad\forall\mathfrak m\text{ 极大}
$$

1. 若 x 非零，湮灭子是真理想，包含于某个极大理想。
2. 若该处 x/1 为零，则有极大理想之外的系数杀死 x，矛盾。

**例题**　Z/6 在 (5) 处消失，因 6 可逆又杀死全模。

<details>
<summary>概念辨析　只看一个极大理想够吗？</summary>

否。同一模在 (2) 处不消失。

</details>

<details>
<summary>试一试　上例为何在 (2) 处仍非零？</summary>

剩余类 1 的湮灭子 (6) 包含于 (2)。

</details>

## 选读与练习

- Atiyah 与 Macdonald《Introduction to Commutative Algebra》　商环和局部化
- Eisenbud《Commutative Algebra》　素理想的几何解释

- [中科大试卷 · 交换代数](AlgNT.md#group-47)
