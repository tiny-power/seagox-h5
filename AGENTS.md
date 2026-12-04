# seagox-h5 Instructions

这是 Vue 2 + vant UI 前端项目，目录位于 `/Users/xie/Documents/project/seagox-h5`。

配套后端项目位于 `/Users/xie/Documents/project/seagox-api`。

前端约定：
。
- 接口请求使用现有 `this.$axios`。
- 后端接口默认会从 token 解析并注入 `companyId` 和 `userId` 参数；接口请求不要手动传当前组织 ID和用户 ID。
- 不要手动修改 `dist/` 或 `node_modules/`。
- 提交或交付前必须使用项目内 Prettier 配置格式化本次修改的 Vue、JavaScript 等前端文件。

验证：

```bash
npm run build
```
