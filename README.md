# 数学研习室 · 本科数学学习合集

[![点击进入数学研习室](docs/enter-math-atlas.svg)](https://math-atlas-lrs.jocosechasm32.chatgpt.site/)

用手机或电脑[直接在线学习](https://math-atlas-lrs.jocosechasm32.chatgpt.site/)，无需下载代码。

[北师大资料](https://math-atlas-lrs.jocosechasm32.chatgpt.site/#bnu) · [中科大试卷](https://math-atlas-lrs.jocosechasm32.chatgpt.site/#bnu/ustc) · [新增专题导读](https://math-atlas-lrs.jocosechasm32.chatgpt.site/#home/ustc) · [反馈广场](https://math-atlas-lrs.jocosechasm32.chatgpt.site/#feedback)

30 门原有课程和 34 门专题导读，共 800 节。新增专题每门含 3 节入门讲义，可从先修课、问题主线或一份试卷开始。读者可以从章节目录开始，也可以沿着一个问题逐步追问，结合公式索引、例题、图解实验和自测理解证明。

- 在「数学分析」中比较逐点收敛与一致收敛，再检查什么条件允许交换极限和积分。
- 在「测度与概率」中改变信息划分，观察条件期望与均方误差。
- 在北师大专区搜索「数分Ⅱ」「测概」等校内简称，按文件名筛选往年资料并跳转到推荐复习章节。

- 在中科大试卷页搜索「概率论 2025 期末」，或从[回归分析](https://math-atlas-lrs.jocosechasm32.chatgpt.site/#regression)进入数院、管院的对应试卷。

## 本地开发

推荐 Node.js 24 和 npm。在仓库根目录执行以下命令。

```sh
npm ci
npm run dev
```

访问终端输出的本地地址。使用以下命令检查课程结构、公式、图解、校内索引、接口及反馈逻辑，并生成生产构建。

```sh
node test.mjs
node test-feedback.mjs
npm run build
```

两组测试分别模拟外部模型请求和内存数据库，不需要个人 API 密钥。完整应用包含服务端接口，单独部署静态页面不能运行这两个接口。

## 维护指南

| 内容 | 文件 |
| --- | --- |
| 课程元数据、章节与逐节讲义 | `public/data.js`、`public/additions.js`、`public/curriculum/` |
| 问题主线、概念辨析、教材导读 | `public/paths.js`、`public/references.json` |
| 插图与交互实验 | `public/art.js`、`public/diagrams.js`、`public/sketch.js`、`public/slices.js` |
| 北师大资料索引与课程对照 | `public/bnu-data.js`、`public/bnu.js` |
| 课程页面与学习进度 | `public/atlas.js`、`public/atlas.css` |
| 助教、反馈与数据库结构 | `app/api/`、`lib/feedback.ts`、`drizzle/0000_feedback.sql` |

修改已有课程时保留小节标识，避免收藏和进度失效。课程文本中以 @ 开头的行为章标题与导语，以等号开头的行为旧版内容引用。新增小节用波浪线分隔 11 个字段，依次写标识、标题、问题、直觉、条件、主公式、推导、例子、易错点、练习和答案。推导各步用 § 分隔。

## 独立部署与隐私

- 技术栈为 React、Vinext、Cloudflare Workers 和 D1。反馈功能需绑定名为 DB 的数据库，并在新数据库上执行迁移。单独部署时应接入可信身份认证，由网关清除客户端传入的身份头并注入已经验证的用户信息。不要直接信任来自公网的身份头。管理权限可通过服务端变量 FORUM_OWNER_EMAIL 配置。
- 助教由使用者在页面输入自己的 DeepSeek API Key，提问时密钥和问题经站内接口发送给模型服务。学习记录保存在浏览器。仓库不含个人密钥、用户记录、反馈数据库或原站部署标识。
- GitHub 版本默认关闭打赏。自行启用时可在本地放入 `public/wechat-tip.png` 并将 `public/atlas.js` 中的 showSupport 设置为 true。该图片已加入 Git 忽略规则。

## 资料说明

这是个人学习项目。校内资料索引来自 [sunnylovelyday/database_of_BNUmath](https://github.com/sunnylovelyday/database_of_BNUmath)，仅保留目录信息和来源链接。课程对照参考北京师范大学数学科学学院公布的[数学与应用数学](https://math.bnu.edu.cn/bks/pyfa/224869.htm)与[师范方向](https://math.bnu.edu.cn/bks/pyfa/224868.htm)培养方案。复习建议由本站整理，选课及考试要求请以当年通知为准。

中科大试卷索引来自[校友维护的公开试题库](https://ustcmathexam.github.io/)，本次快照涵盖 7 个分区、76 组资料、634 条索引，指向 631 个不同文件。原文件留在来源站。院系和考试名称遵循原目录，专题讲义独立编写，不代表校方课程大纲。试题来源版本保存在 `public/ustc-data.js`。更新索引、补充讲义或提报问题请查看[协作指南](CONTRIBUTING.md)。

第三方资源保留各自的权利与许可声明。KaTeX、界面样式和构建插件的许可分别随文件放在 public/math、vendor 和 scripts/vite 下。
