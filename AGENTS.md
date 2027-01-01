# xe-utils 项目规则与结构说明

`xe-utils` 是一个 JavaScript 工具类库，提供 180 个公开方法，覆盖类型判断、对象、数组、日期、数字、字符串、函数、URL 与浏览器操作，支持按需加载。

## 1. 兼容性目标

- README 声明支持 IE 7+、Edge/Chrome/Firefox/Opera 最新版、Safari 6+。

## 2. 目录结构

```
xe-utils/
├── AGENTS.md                 # 本文件：项目结构、约定与开发规则
├── API.md                    # 全量 API 文档与示例（180 个方法全覆盖）
├── README.md / README.en.md  # 中英文说明、安装与按需引入示例
├── LICENSE                   # MIT
├── package.json              # 入口、脚本与 devDependencies
├── package-lock.json         # 锁文件（.gitignore 忽略）
├── tsconfig.json             # TS 检查配置（strict，include src/**/*.ts）
├── eslint.config.js          # ESLint flat config
│
├── src/                      # 唯一源码目录（454 个文件：262 .js + 192 .d.ts）
├── scripts/                  # 8 个构建/清理脚本（详见 §5）
├── test/                     # 8 个 Jest 测试文件（详见 §6）
│
├── dist/                     # 构建产物：UMD 打包、all.esm.js、xe-utils.d.ts
├── es/                       # 构建产物：ESM 逐文件版本 + index.esm.js
├── lib/                      # 构建产物：src 的 CJS 副本 + 4 个 UMD 副本
└── *.js / *.d.ts（根目录）    # 构建产物：src 同名文件直接覆盖到根目录，用于按需引入 xe-utils/xxx
```

> **根目录的 `*.js`、`*.d.ts` 以及 `dist/`、`es/`、`lib/` 全部是构建产物**，由 `npm run lib` 生成，均被 `.gitignore` 忽略。不要手工编辑这些文件或把它们的改动当作源码改动；改源码只需改 `src/`，然后运行构建。

## 3. `src/` 文件分类与命名规则

每个公开方法原则上 **一个 `.js` + 一个同名 `.d.ts`**，另有四类特殊文件：

| 前缀 / 文件名 | 作用 | 是否对外 |
|---|---|---|
| `<method>.js` / `<method>.d.ts` | 公开方法实现与类型声明（180 个） | 是 |
| `helper*.js` | 内部辅助函数（约 50 个），如 `helperParsePath.js`、`helperEqualCompare.js`、`helperCreate*.js` | 否，无 `.d.ts` |
| `static*.js` | 缓存的原生方法引用与常量（18 个），如 `staticParseInt.js`、`staticDayTime.js`、`staticDocument.js` | 否，无 `.d.ts` |
| `index.js` / `index.d.ts` | 全量入口：require 所有方法并 `XEUtils.mixin({...})`；类型入口统一 `export * from './xxx'` + `export default XEUtils` | 是 |
| `ctor.js` / `ctor.d.ts` | 构造函数与核心：`mixin`、`setConfig`/`setup`、`getConfig`、`VERSION`/`version`；`$context` 上下文 | 是 |
| `setupDefaults.js` / `.d.ts` | 全局默认配置：`keyId`、`cookies.path`、`treeOptions`、`parseDateFormat`、`firstDayOfWeek` | 是 |
| `object.js`、`array.js`、`base.js`、`number.js`、`date.js`、`string.js`、`function.js`、`url.js`、`web.js` | 九大分组聚合文件，导出该组方法映射，供 `mixin` 按需批量引入 | 是 |
| `static.js` | 汇总所有 `static*` 模块的内部聚合文件 | 否 |

### 方法分组

- **object（9）**：对象函数
- **array（37）**：数组函数
- **base（64）**：基础函数
- **number（17）**：数值函数
- **date（21）**：日期函数
- **string（16）**：字符串函数
- **function（9）**：方法函数
- **web（4）**：浏览器函数

### 源码编写约定

1. 依赖使用相对路径 `require('./xxx')`，**不带 `.js` 后缀**；模块内先集中声明 `var xxx = require(...)`，再写函数与 JSDoc，最后 `module.exports = xxx`。
2. 公开方法 JSDoc 使用 `@param { Type } name 描述`、`@return {Type}` 风格；签名可选参数用 `[]` 标注。
3. 版本号在 `ctor.js` 中用占位符 `'@VERSION'`，由构建脚本替换为 `package.json` 的 `version`。
4. 浏览器环境 API（`staticWindow`、`staticLocation`、`staticDocument`）必须先判空再使用，保证 Node 环境可安全 import。
5. `XEUtils.$context` 用于 `mixin` 包装函数的上下文透传，调用后立即置空；不要在嵌套调用中假设外层 `$context` 仍存在。

## 4. 类型声明规则

- 每个公开方法 `<method>.js` 对应 `<method>.d.ts`，格式为：
  ```ts
  export declare function <method>(...): ReturnType;

  declare module './ctor' {
    interface XEUtilsMethods {
      <method>: typeof <method>;
    }
  }

  export default <method>
  ```
  180 个公开方法均有 `declare module './ctor'` 增强；聚合文件、入口与 `setupDefaults.d.ts` 除外。
- 新增方法必须同步在 `src/index.d.ts` 添加 `export * from './<method>'`，并保证与 `src/index.js` 的 `mixin` 键**一一对应**。
- `tsconfig.json`：`strict: true`、`moduleResolution: "bundler"`、`types: ["webpack-env"]`；当前环境未安装 `@types/webpack-env`，直接运行 `npx tsc --noEmit` 会报 `TS2688: Cannot find type definition file for 'webpack-env'`，属既有依赖缺失。

## 5. 构建与产物规则

`npm run lib` → `node scripts/build.js`，按顺序执行三个脚本，任一失败即中断：

1. `scripts/build-lib.js`：清理并重建 `lib/`（复制 `src/` 并替换 `@VERSION`）；同时把 `src/` 同名文件**直接覆盖**到根目录（不清理其他文件），以模拟 npm 发布结构。
2. `scripts/build-esm.js`：读取 `lib/`，用正则把 CJS 转成 ESM（`require` → `import`、`module.exports` → `export default`），对 `index.js` 额外注入具名导出，输出 `es/`；`.d.ts` 直接复制。依赖 `lib/` 已存在。
3. `scripts/build-umd.js`：按 `setupDefaults`、`ctor`、`helper*`、`UTILS_FUNCS` 九大分组的方法、`index.js` 顺序拼接源码，strip CJS 后生成 `dist/xe-utils.umd.js`、terser 压缩版 `dist/xe-utils.umd.min.js`、别名 `dist/index.umd.js`/`dist/index.umd.min.js`；用 esbuild 从 `es/index.js` 打包 `dist/all.esm.js` 并复制为 `es/index.esm.js`；拼接分组 `.d.ts` 生成 `dist/xe-utils.d.ts`；再把 4 个 UMD 文件复制到 `lib/`。

`scripts/build-config.js` 定义路径与 `fileName: 'xe-utils'`、`exportName: 'XEUtils'`、`version`。
`scripts/clean-dir.js` 提供带安全校验的 `cleanDir`，**保护目录**：`src`、`scripts`、`node_modules`、`.git`、`.vscode`，并拒绝清理项目外路径。
`scripts/clean-build.js`（`npm run clean:build`）删除根目录副本及 `lib/`、`es/`、`dist/`，支持 `--dry-run` 预演。
`scripts/clean-all.js`（`npm run clean:all`）额外删除 `node_modules`、`package-lock.json`、`pnpm-lock.yaml`、`.eslintcache`、根目录 `*.zip`。

## 6. 测试规则

- 测试框架 Jest（无独立 jest.config，使用默认约定），测试文件位于 `test/*.test.js`，统一 `const XEUtils = require('../src')`。
- 8 个文件按模块划分：`array.test.js`、`base.test.js`、`date.test.js`、`function.test.js`、`locat.test.js`、`number.test.js`、`object.test.js`、`string.test.js`；以 `test('methodName()', () => { ... })` 组织。
- 日期相关测试对时区敏感，CI 覆盖 7 个时区，按维度选型：
  - 基础：`UTC`（零偏移）、`Asia/Shanghai`（+8 无夏令时）
  - 北半球夏令时：`Europe/Berlin`（+1/+2）、`America/New_York`（-5/-4）
  - 半小时偏移：`Asia/Kolkata`（+5:30，覆盖 parseTimeZone 分钟算术）
  - 南半球夏令时：`Australia/Sydney`（+10/+11，夏令时跨年 10月–4月）
  - 极端偏移：`Pacific/Kiritimati`（+14，覆盖日期加减的跨天/跨月越界）
  - `npm test` = `npm run lib && jest`
  - `npm run test:all-tz` = 构建后依次跑上述 7 个 `test:tz:*` 脚本

## 7. 代码风格与检查

- 编码严格遵循 eslint 标准风格。
- 常用命令：
  ```shell
  npm run update                   # 安装依赖
  npm run lib                      # 构建全部产物
  npm test                         # 构建 + 全量测试
  npm run lint:es                  # eslint src/**
  npm run esfix                    # 自动修复
  npm run test:all-tz              # 在不同时区执行测试用例
  ```
- 只使用 eslint 相关命令，ox 只是作为保留，禁止执行

## 8. 新增或修改公开方法的标准清单

1. 在 `src/` 新增/修改 `<method>.js` 与同名 `<method>.d.ts`（含 `declare module './ctor'` 增强）。
2. 在 `src/index.js` 顶部 `require` 并加入 `XEUtils.mixin({...})` 的键。
3. 在 `src/index.d.ts` 添加 `export * from './<method>'`。
4. 在对应的 `src/<group>.js` 聚合文件中 `require` 并加入导出映射（否则 UMD 与 `dist/xe-utils.d.ts` 会缺失）。
5. 更新 `API.md` 的签名、描述与示例（示例需真实执行校验，不能凭猜测写输出）。
6. 在 `test/<group>.test.js` 补充用例；涉及日期时验证多时区。
7. 运行 `npm run lib`、`npm test`、`npm run lint:es`。

