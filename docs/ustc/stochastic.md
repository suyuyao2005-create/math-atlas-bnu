# 随机过程

[返回学习目录](README.md) · [先修课 · 随机过程初步](https://math-atlas-lrs.jocosechasm32.chatgpt.site/#process)

**相邻时刻的规律怎样决定一条路径？**

## 1　转移半群

**两天后回到原地有哪些途径？**

先按第一天所在状态分组。齐次 Markov 链只需当前位置即可预测下一步。

离散时间齐次 Markov 链按中间状态求和，转移矩阵按时间相乘。

$$
P^{m+n}_{ij}=\sum_k P^m_{ik}P^n_{kj}
$$

1. 用行表示起点，对中间时刻作全概率分解。
2. Markov 性去掉早期历史，时间齐次性让第二段只取决于时长。

**例题**　两行分别为 (0.8,0.2)、(0.3,0.7)，两步从 1 回到 1 的概率是 0.64+0.06=0.70。

<details>
<summary>概念辨析　两步返回必须每步都留在原地吗？</summary>

否。还可先走再回来。

</details>

<details>
<summary>试一试　从 1 走两步到 2 的概率？</summary>

路径贡献 0.16 和 0.14，合计 0.30。

</details>

## 2　连续时间生成矩阵

**每一瞬间都可能跳，怎样描述变化？**

在短时间 h 内从 1 到 2 的概率约为 ah，反向约为 bh。

有限状态齐次连续时间链的生成矩阵 Q 是转移矩阵在零点的右导数。

$$
P'(t)=P(t)Q,\quad Q=\begin{pmatrix}-a&a\\b&-b\end{pmatrix}
$$

1. 有限状态连续时间齐次链满足半群公式，把 P(t+h) 写成 P(t)P(h)。
2. 减去 P(t) 除以 h，右侧出现零点导数 Q。

**例题**　a=2、b=1，第一状态的平衡概率满足 2p=1−p，解为 1/3。

<details>
<summary>概念辨析　生成矩阵对角元是停留概率吗？</summary>

否。它是离开速率的相反数。

</details>

<details>
<summary>试一试　两速率相等且为正时的稳态？</summary>

两方向流量相等，两状态各占一半。

</details>

## 3　布朗运动二次变差

**越切越细，增量平方和为什么不消失？**

标准布朗运动不相交区间的增量独立，长度 h 对应中心正态方差 h。

将区间从零到 t 等分为 n 份，布朗运动的平方增量和均方收敛到 t。

$$
E\sum(\Delta B)^2=t,\quad\operatorname{Var}\sum(\Delta B)^2=2t^2/n
$$

1. 等分 [0,t]，每段长度 h=t/n。四阶矩 3h² 给出平方的方差 2h²。
2. 独立性使方差可加，所以平方和均方收敛到 t。

**例题**　t=1 分成 100 段，平方和方差为 0.02。

<details>
<summary>概念辨析　光滑路径也有这一极限吗？</summary>

否。导数有界时各项至多常数乘 h²，总和趋零。

</details>

<details>
<summary>试一试　分段数翻四倍，平方和标准差呢？</summary>

方差除以四，标准差减半。

</details>

## 选读与练习

- Norris《Markov Chains》　从两状态链出发
- Ross《Stochastic Processes》　从等待时间进入连续时间链

- [中科大试卷 · 随机过程（本研贯通，数院）](ProbStat.md#group-33)
