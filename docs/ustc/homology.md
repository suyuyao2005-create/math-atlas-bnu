# 同调代数

[返回学习目录](README.md) · [先修课 · 代数学选讲](https://math-atlas-lrs.jocosechasm32.chatgpt.site/#algtopics)

**如何量出一串映射离正合还差多少？**

## 1　链复形与同调

**连续映射两次总归零说明什么？**

前一映射的像包含于后一映射的核，多出部分由同调度量。

链复形某处正合，当且仅当该处同调为零。

$$
H_n=\ker d_n/\operatorname{im}d_{n+1}
$$

1. 相邻微分复合为零使商有意义。
2. 商为零恰好表示每个闭元素都有原像，即此处正合。

**例题**　整数先乘二再零映射到零群，中间同调 Z/2。

<details>
<summary>概念辨析　复合为零就正合吗？</summary>

否。奇数不在第一步的像中。

</details>

<details>
<summary>试一试　第一步换成恒等呢？</summary>

像覆盖全部，故中间同调为零。

</details>

## 2　链映射

**怎样将同调类送到另一个复形？**

先映射代表元，再排除选择代表元的影响。

逐次与微分交换的映射诱导同调群之间的同态。

$$
d'f=fd\Longrightarrow H(f)[x]=[f(x)]
$$

1. 若 dx=0，交换关系使 f(x) 仍在核中。
2. 若代表相差 dy，像相差 d′f(y)，在目标商中相等。

**例题**　对上例各层乘三，诱导恒等映射。

<details>
<summary>概念辨析　诱导恒等要求原映射恒等吗？</summary>

否。商去边界后差异会消失。

</details>

<details>
<summary>试一试　各层乘二诱导什么？</summary>

像都是偶数，得到零映射。

</details>

## 3　张量与 Tor

**为什么换成模 m 后乘 n 会失去单射？**

先用自由整数模之间乘 n 表示 Z/n，再逐项张量。

对正整数 m、n，第一 Tor 群可以通过求模 m 的乘法映射的核计算。

$$
\operatorname{Tor}_1^{\mathbb Z}(\mathbb Z/n,\mathbb Z/m)\cong\mathbb Z/\gcd(n,m)
$$

1. 正整数 n 下乘 n 在整数上单射，余核 Z/n，得到自由分解。
2. 张量后计算模 m 乘 n 的核，由 m/gcd(n,m) 的类生成。

**例题**　模 6 乘 4 的核为 0、3。

<details>
<summary>概念辨析　张量总保单射吗？</summary>

否。例中 3 被送到零。

</details>

<details>
<summary>试一试　n 与 m 互素时呢？</summary>

乘 n 可逆，核为零。

</details>

## 选读与练习

- Weibel《An Introduction to Homological Algebra》　核、像和自由分解
- Rotman《An Introduction to Homological Algebra》　张量与 Tor

- [中科大试卷 · 同调代数](AlgNT.md#group-49)
