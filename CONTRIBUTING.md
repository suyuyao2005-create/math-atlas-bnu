# 一起维护数学研习室

[提交资料或校勘建议](https://github.com/suyuyao2005-create/math-atlas-bnu/issues/new?template=exam.md) · [站内反馈](https://math-atlas-lrs.jocosechasm32.chatgpt.site/#feedback)

请写清院系、原课名、年份、链接，以及希望改动的地方。勘误请附上题目、出错步骤和理由。公开讨论请去除个人信息和账号凭证。试题投稿请按[原站](https://ustcmathexam.github.io/)说明联系维护者。

## 更新索引

索引仅收录公开目录信息与原站链接，使用 Node.js 24 在项目根目录运行。

```sh
git clone --depth 1 https://github.com/ustcmathexam/ustcmathexam.github.io.git ../ustc-source
node scripts/sync-ustc.mjs ../ustc-source
git diff -- public/ustc-data.js
```

已有本地副本时，先在副本中执行 `git pull --ff-only`。核对缺失文件、考试类型、院系和年份。新课在 `scripts/sync-ustc.mjs` 维护对应关系。保留原课名，招生与资格考试单列。

## 讲义与自测

在 `public/seminars.js` 增补导读，保留已有课程标识和小节顺序，避免破坏收藏。每节写动机、定理条件、推导、例题、概念辨析和练习解析，在 `public/seminar-plots.js` 添加图解。原有课程沿用 `public/curriculum`。

按 README 安装依赖后执行 `node test.mjs`、`node test-feedback.mjs` 和 `npm run build`。可从自己的分支提交 Pull Request，附上验证过的课程和资料链接。
