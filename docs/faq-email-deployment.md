# FAQ 留言邮件部署说明

FAQ 表单向同域 `POST /api/faq-question` 提交 JSON。Vercel Function 完成服务器验证后，通过 Resend 将邮件发送至 `lisa@nisdon.com`。浏览器端不包含邮件密钥。

## 1. Resend 发信域名

1. 在 Resend 添加并验证 `nisdon.com` 发信域名。
2. 按 Resend 提供的值，在当前 DNS 管理平台增加 SPF/DKIM 等发信验证记录。
3. 保留 Hostinger 企业邮箱现有 MX 记录，不要用 Resend 的记录覆盖 MX。
4. 验证完成后，使用已验证域名的地址，例如 `website@nisdon.com`，作为发件人。

## 2. Vercel 环境变量

在 Vercel 项目的 Production、Preview（按需要）环境中设置：

- `RESEND_API_KEY`：Resend API 密钥。
- `FAQ_FROM_EMAIL`：已验证的发件人，例如 `NISDON Website <website@nisdon.com>`。
- `FAQ_TO_EMAIL`：固定为 `lisa@nisdon.com`。

不要将真实密钥写入 `.env.example`、前端代码、Git 或任何以 `VITE_` 开头的变量。

## 3. 部署和检查

1. 本地运行 `pnpm test -- --run` 和 `pnpm run build`。
2. 将项目部署到 Vercel；Vite 静态站点和 `api/faq-question.js` 会一起发布。
3. 打开 `/faq`，使用测试邮箱提交一条内容明确的测试问题。
4. 确认页面显示成功状态、`lisa@nisdon.com` 收到邮件、邮件 Reply-To 是客户填写的地址。
5. 分别测试错误邮箱、空必填项和重复点击；确认不会发送。
6. 检查 8 种网站语言；尤其检查阿拉伯语 RTL 和手机宽度。

## 4. 故障排查

- 页面显示发送失败：先检查 Vercel Function 日志、三个环境变量是否设置，以及 Resend 域名是否已验证。
- Resend 接受但未收到：检查 Resend 投递记录和收件箱垃圾邮件目录；确认 `FAQ_TO_EMAIL` 正确。
- Hostinger 收件异常：核对 DNS 变更，确保原 MX 记录仍存在且未被修改。
- 垃圾提交增多：当前已有蜜罐和最短填写时间检查；再评估增加 Cloudflare Turnstile。

生产切换前，必须先用测试提交完成一次端到端收件验证。未配置真实 Resend 密钥时，本地页面可展示和校验表单，但不能完成真实邮件投递。
