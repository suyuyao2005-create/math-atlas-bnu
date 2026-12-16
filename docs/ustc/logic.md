# 数理逻辑

[返回学习目录](README.md) · [先修课 · 集合论](https://math-atlas-lrs.jocosechasm32.chatgpt.site/#sets)

**所有模型都为真，和能够证明有何联系？**

## 1　语义蕴涵

**一个推理什么时候有效？**

让所有前提真而结论假的赋值叫反模型。

语义蕴涵等价于前提和结论的否定不可同时满足。

$$
\Gamma\models P\iff\Gamma\cup\{\neg P\}\text{ 不可满足}
$$

1. 若右侧公式集可以满足，满足它的赋值恰为反模型。
2. 若存在反模型，则它使前提与结论的否定同时为真。

**例题**　由 P 和 P 蕴涵 Q 能推出 Q，因为令 Q 假会使某条前提假。

<details>
<summary>概念辨析　由 Q 和 P 蕴涵 Q 能推出 P 吗？</summary>

否。取 P 假 Q 真。

</details>

<details>
<summary>试一试　P 和非 P 能同时满足吗？</summary>

不能。任何赋值都使一项为假。

</details>

## 2　量词次序

**每人有一本喜欢的书，能推出人人喜欢同一本吗？**

存在量词放在全称之后，见证可以依赖先前的变量。

存在统一见证可以推出逐个存在，反向一般不成立。

$$
\exists y\,\forall x\,R(x,y)\Rightarrow\forall x\,\exists y\,R(x,y)
$$

1. 若先取到统一见证，每个 x 都能复用。
2. 反向在两元集合上取相等关系，每人选自己即可，却没有共同对象。

**例题**　每个整数都有更大的整数，却没有比所有整数都大的整数。

<details>
<summary>概念辨析　否定全称时仍用全称吗？</summary>

否。一个反例足够。

</details>

<details>
<summary>试一试　否定每个人都喜欢某本书。</summary>

存在一个人，所有书都不喜欢。

</details>

## 3　紧致性定理

**每个有限部分都能满足，整体能满足吗？**

标准一阶逻辑的形式证明只有有限步。

标准一阶逻辑中，一组语句可满足当且仅当每个有限子集可满足。

$$
\Gamma\text{ 可满足}\iff\text{每个有限子集可满足}
$$

1. 整体若无模型，由完备性得到矛盾的形式证明。
2. 证明仅用有限个前提，由可靠性这个有限部分无模型，矛盾。反向限制模型即可。

**例题**　对每个 n 要求至少 n 个元素，任何有限部分有有限模型，全体只有无限模型。

<details>
<summary>概念辨析　各有限部分有有限模型能保证整体有有限模型吗？</summary>

否。任意有限大小都会被更大要求排除。

</details>

<details>
<summary>试一试　再要求至多十个元素呢？</summary>

取至少十一与至多十，有限子集已矛盾。

</details>

## 选读与练习

- Enderton《A Mathematical Introduction to Logic》　语法与满足关系
- Boolos 等《Computability and Logic》　可证明性和紧致性

- [中科大试卷 · 数理逻辑](AMCM.md#group-58)
