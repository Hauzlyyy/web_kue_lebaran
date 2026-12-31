# Web Kue Lebaran — Modern Cookie Shop Demo

[Bahasa Indonesia](README.md) · [English](README.en.md) · [简体中文](README.zh-CN.md)

![Next.js](https://img.shields.io/badge/Next.js-16.4.5-7dd3fc?labelColor=0c4a6e) ![TypeScript](https://img.shields.io/badge/TypeScript-5.9.3-7dd3fc?labelColor=0c4a6e) ![React](https://img.shields.io/badge/React-19.3.0-7dd3fc?labelColor=0c4a6e) ![ESLint](https://img.shields.io/badge/ESLint-9.39.5-7dd3fc?labelColor=0c4a6e) ![License](https://img.shields.io/badge/License-MIT-7dd3fc?labelColor=0c4a6e) ![Status](https://img.shields.io/badge/Status-Portfolio%20demo-7dd3fc?labelColor=0c4a6e)

**Demo Kue** 是一名信息学专业学生的作品集项目。这个响应式网店以印度尼西亚开斋节饼干为主题，使用 Next.js 和 TypeScript 实现商品浏览、购物车、收藏、模拟结算和本地存储。

## 体验购物流程

搜索 **Nastar**，将它加入收藏，再把两罐饼干放入购物车。小计应为 **170,000 印尼盾**。刷新页面，确认购物车仍保留商品。结算时输入虚构的昵称，勾选模拟交易确认框，完成后即可在历史记录中查看订单。

| 模块 | 功能 |
| --- | --- |
| 商品目录 | 浏览三个类别的十款饼干，按名称搜索，按价格或名称排序。 |
| 购物车和收藏 | 收藏商品、调整数量、移除商品并查看以印尼盾计价的小计。 |
| 账户和结算 | 模拟注册、登录、退出和结算。去掉首尾空白后，昵称长度须为 2 至 40 个字符。 |
| 历史记录和管理页面 | 查看最近八次模拟结算记录和只读管理面板。 |
| 无障碍体验 | 支持键盘导航、移动端菜单、跳转至主要内容和减少动画效果。 |

## 技术栈和目录结构

项目使用 Next.js App Router 管理路由，使用 React 和 TypeScript 实现界面与购物逻辑，通过响应式 CSS 适配不同屏幕。自动化测试使用 Node.js 测试运行器和无头 Chrome。

```text
src/app/          页面、元数据、网站图标和 CSS
src/components/   导航、商品目录、表单和购物组件
src/lib/          商品数据、校验、小计计算和 localStorage
public/media/     商品 SVG 占位图
scripts/          本地服务器启动脚本
tests/            单元测试、浏览器测试和模拟数据
third-party/      图标源文件和第三方许可声明
```

## 安装和开发

请安装 Node.js 22.18 或更高版本、npm 和 Git。无需环境配置文件、数据库或 API 密钥。

```sh
git clone https://github.com/Hauzlyyy/web_kue_lebaran.git
cd web_kue_lebaran
npm ci
npm run dev
```

请确保端口 3000 可用，然后在浏览器中打开 `http://localhost:3000`。执行生产构建前，请按 Ctrl+C 停止开发服务器。

### 本地生产构建

```sh
npm run build
npm start
```

### 运行测试

重新构建前请先停止服务器。浏览器测试会启动独立的本地服务器，并使用隔离的 Chrome 或 Chromium 配置。如果无法自动找到浏览器，请将环境变量 `CHROME_BIN` 设置为浏览器可执行文件的路径。

```sh
npm test
npm run typecheck
npm run lint
npm audit
npm run build
npm run test:browser
```

如需测试在 `http://localhost:3000` 上运行的应用，请在构建后运行 `npm start`，然后在另一个终端运行 `npm run test:canonical`。测试会在打开页面之前检查 Demo Kue 的响应头，结束后服务器会继续运行。

两种模式都会将成功的测试报告写入 `.qa/browser-<id>/report.json`。Git 会忽略 `.qa/` 目录。

## 质量检查

以下结果来自本版本在 Windows、Node.js 24 和无头 Chrome 环境下的本地测试。

| 检查项目 | 结果 |
| --- | --- |
| 单元测试和浏览器测试 | 分别通过 67/67 和 59/59 项 |
| 类型检查、ESLint 和生产构建 | 全部通过，生成 24/24 个页面 |
| 导航和媒体 | 已验证 21 个页面、18 个重定向、10 张商品 SVG 占位图和网站图标 |
| 回归测试 | 结算结果页和历史记录页的滚动位置、浏览器返回操作及昵称校验均通过 |
| 链接、资源和错误 | 未发现失效的内部链接、缺失的资源、控制台错误或运行时错误 |

模拟屏幕宽度为 320、375、390、430、768、1024、1365 和 1920 像素。此次测试未覆盖实体设备、Safari 或 Firefox。

## 使用限制和隐私

- 本项目仅供演示，不会生成真实订单、处理付款或安排配送。价格、重量和库存均为示例数据。
- 账户状态仅保留在当前标签页的内存中。昵称不会被保存或发送，请使用虚构的名字。
- 购物车、收藏和历史记录使用当前浏览器的 `localStorage`。如果浏览器禁用本地存储，数据仅保留在内存中。重置演示数据需要确认。
- 商品图片为中性的 SVG 占位图。Demo Kue 与任何商店品牌均无隶属或合作关系。

## 许可和开发者

应用原创代码采用 [MIT 许可证](LICENSE)。Lucide 图标、源自 Feather 的内容、Next.js、React、React DOM 及其他依赖项均保留各自的许可条款。详情请参阅[素材来源](ASSET-CREDITS.md)和[第三方许可声明](THIRD-PARTY-NOTICES.md)。

**Ega Maulana Arda Saputra** · 信息学专业学生 · [GitHub @Hauzlyyy](https://github.com/Hauzlyyy)
