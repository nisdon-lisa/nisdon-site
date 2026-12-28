# Product 001 电绝缘火花特效 Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** 仅在 Product 001 第一张主图内加入鼠标跟随的蓝白电弧与少量橙色火花，同时保留后面 5 张图片原有的局部放大功能。

**Architecture:** 新建独立的 Canvas 特效组件，负责指针坐标、粒子生成、逐帧衰减和尺寸同步；`ProductDetail` 根据当前图片索引在第一张挂载火花特效，并在后面 5 张继续启用原有局部放大。移动端和减少动态偏好通过媒体查询/运行时检查保持稳定浏览。

**Tech Stack:** React 19、HTML Canvas 2D、CSS media queries、Vitest、Testing Library、Vite

**Spec:** `docs/superpowers/specs/2026-11-19-product-001-insulation-spark-design.md`

## Global Constraints

- 仅第一张主图启用火花特效；第 2–6 张不显示火花，但保留局部放大。
- 主色为冷蓝白，品牌橙只作少量点缀；不得遮挡鞋子主体或大面积持续闪烁。
- 触屏/手机端不启用互动动画。
- `prefers-reduced-motion: reduce` 下不启用强动画。
- 不增加第三方动画依赖。
- 只更新本地预览，不发布正式网站。
- 当前工作区不是 Git 仓库，因此本计划不包含提交步骤；以测试与构建证据作为变更记录。

## Review Focus

- Canvas 2D 上下文不可用时页面仍正常显示图片且不报错——由 Task 1 的降级测试覆盖。
- 图片容器尺寸变化后画布分辨率和坐标仍同步——由 Task 1 的 resize 测试覆盖。
- 鼠标快速连续移动不会无限累积粒子或动画循环——由 Task 1 的粒子上限测试覆盖。
- 第一张与后续图片来回切换时，特效层正确挂载和卸载——由 Task 2 的切换测试覆盖。
- 触控/减少动态环境不启动 Canvas 动画——由 Task 1 的媒体偏好测试覆盖。

---

### Task 1: 独立电绝缘火花组件

**Files:**
- Create: `src/components/InsulationSparkEffect.jsx`
- Create: `src/components/InsulationSparkEffect.test.jsx`
- Modify: `src/styles.css`

**Interfaces:**
- Consumes: 父容器尺寸与其 PointerEvent 坐标。
- Produces: `InsulationSparkEffect({ enabled: boolean })`，在启用且支持细指针/正常动态时渲染 `.insulation-spark-canvas`；禁用或环境不支持时不启动动画。

- [ ] **Step 1: 写组件失败测试**

覆盖：启用时渲染 Canvas；禁用时不渲染；Canvas 上下文不可用时不抛错；`prefers-reduced-motion` 或 coarse pointer 时不启动动画；resize 同步画布；连续 pointer move 保持粒子数量上限。

- [ ] **Step 2: 运行测试并确认失败**

Run: `pnpm exec vitest run src/components/InsulationSparkEffect.test.jsx`

Expected: FAIL，因为组件尚不存在。

- [ ] **Step 3: 实现 `InsulationSparkEffect({ enabled })`**

使用一个绝对定位、`pointer-events: none` 的 Canvas；监听父容器 `pointermove`，每次生成有限数量、寿命约 180–420ms 的蓝白电弧/粒子，并以约 15% 的概率生成橙色火花；单实例粒子总量限制在 70 以内。使用 `ResizeObserver` 同步 CSS 尺寸与 DPR，卸载时取消动画帧和所有监听器。

- [ ] **Step 4: 增加特效层 CSS**

`.insulation-spark-canvas` 覆盖主图但不接收事件；用轻量 `mix-blend-mode: screen` 和受控透明度提升光感；coarse pointer 与 reduced motion 媒体查询隐藏特效层。

- [ ] **Step 5: 运行组件测试并确认通过**

Run: `pnpm exec vitest run src/components/InsulationSparkEffect.test.jsx`

Expected: PASS。

### Task 2: Product 001 主图集成与后续图片放大共存

**Files:**
- Modify: `src/components/ProductDetail.jsx`
- Modify: `src/components/ProductDetail.test.jsx`
- Modify: `src/styles.css`

**Interfaces:**
- Consumes: Task 1 的 `InsulationSparkEffect({ enabled })`。
- Produces: `ProductDetail` 在 `product.id === '001' && selectedImageIndex === 0` 时挂载火花；`selectedImageIndex > 0` 时保留局部放大且不显示火花。

- [ ] **Step 1: 替换旧放大测试为火花范围测试**

断言：Product 001 第一张存在 `.insulation-spark-canvas`；点击第 2–6 张后火花消失且出现 `.is-zoomable`；指针位置更新放大原点；切回第一张重新出现火花且没有放大；其他产品第一张不出现火花。

- [ ] **Step 2: 运行 ProductDetail 测试并确认失败**

Run: `pnpm exec vitest run src/components/ProductDetail.test.jsx`

Expected: FAIL，因为第一张尚未集成火花或后续图片放大没有与火花范围正确分离。

- [ ] **Step 3: 集成特效并保留后续图片放大逻辑**

主图容器仅在 Product 001 第一张时渲染 `<InsulationSparkEffect enabled />`；后续图片继续使用 `isZoomable`、指针坐标和缩放原点逻辑；缩略图切换时将缩放原点复位。

- [ ] **Step 4: 保留并隔离放大 CSS**

保留 `.product-detail-image.is-zoomable`、`transform-origin`、`scale(1.8)` 与 zoom cursor 规则，确保只对第 2–6 张生效，不影响第一张火花主图。

- [ ] **Step 5: 运行聚焦测试**

Run: `pnpm exec vitest run src/components/InsulationSparkEffect.test.jsx src/components/ProductDetail.test.jsx`

Expected: PASS。

- [ ] **Step 6: 运行完整验证**

Run: `pnpm test -- --run`

Expected: 所有测试通过。

Run: `pnpm run build`

Expected: Vite 生产构建成功。

- [ ] **Step 7: 本地预览检查**

打开 `http://127.0.0.1:5176/products/001`，确认第一张在桌面鼠标移动时显示克制火花，第 2–6 张继续支持局部放大且无火花，手机宽度不出现火花动画；不执行正式部署。

## Self-Review

- Spec coverage：第一张专属、后 5 张静态、移动端/减少动态、视觉配色、性能上限和本地-only 均有对应任务。
- Step scan：每一步有单一可验证结果，没有要求额外重构。
- Type consistency：Task 1 仅产出 `InsulationSparkEffect({ enabled })`，Task 2 按同名接口集成。
- Review focus：Canvas 降级、resize、粒子上限、图片切换和媒体偏好均分配到具体测试。
- Proportion：两项任务分别对应独立特效与页面集成，未扩展到其他产品或正式部署。
