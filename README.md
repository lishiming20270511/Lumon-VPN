HEAD
# Lumena AI Studio VPN Platform

面向订阅制 VPN 业务的 Next.js 管理平台原型，包含官网、用户中心、后台配置、订阅输出、Docker 部署和 Nginx 反代配置。

## 已实现

- 首页：套餐、节点区域、客服入口、分设备使用教程。
- 用户中心：订阅状态、流量、在线 IP、订阅链接、iOS/Android/Windows/macOS 导入教程。
- 管理后台：运营配置、套餐配置、节点配置、用户列表、订单列表。
- API：登录、注册、套餐、节点、订单、后台配置、Shadowrocket/Clash 订阅。
- 支付策略：仅支持支付宝。
- 域名策略：门户使用 `portal.lumenaistudio.co`，节点使用 `us01.lumenaistudio.co` 这类二级域名。
- 数据：当前使用 `data/store.json` 本地持久化，Docker 已挂载 `app_data` volume，重建容器不会丢配置。

## 本地运行

```bash
npm install
npm run dev
```

访问：

- 首页：`http://localhost:3000`
- 用户中心：`http://localhost:3000/dashboard`
- 管理后台：`http://localhost:3000/admin`
- Shadowrocket 订阅：`http://localhost:3000/api/subscriptions/demo_zhangwei_token`
- Clash 订阅：`http://localhost:3000/api/subscriptions/demo_zhangwei_token?client=clash`

## 生产部署

1. 复制环境变量：

```bash
cp .env.example .env
```

2. 修改 `.env`：

```env
APP_URL=https://portal.lumenaistudio.co
PUBLIC_ROOT_DOMAIN=lumenaistudio.co
ADMIN_USERNAME=admin
ADMIN_PASSWORD=换成数字和字母组合的强密码
JWT_SECRET=换成强随机字符串
SUBSCRIPTION_TOKEN_SECRET=换成强随机字符串
ALIPAY_APP_ID=你的支付宝应用 ID
ALIPAY_PRIVATE_KEY=你的支付宝应用私钥
ALIPAY_PUBLIC_KEY=支付宝公钥
SUPPORT_QQ=你的 QQ 客服
SUPPORT_WECHAT=你的微信客服
```

3. 启动服务：

```bash
docker compose up -d --build
```

4. 配置 HTTPS 证书：

当前 Nginx 配置读取：

```text
certbot/conf/live/portal.lumenaistudio.co/fullchain.pem
certbot/conf/live/portal.lumenaistudio.co/privkey.pem
```

如果服务器已有证书，可以把证书放到对应目录，或修改 `deploy/nginx/default.conf` 指向现有证书路径。

## Cloudflare / DNS 建议

- `portal.lumenaistudio.co`：A 记录指向服务器，可以开启代理。
- `us01.lumenaistudio.co`、`jp01.lumenaistudio.co` 等节点域名：A 记录指向节点服务器，建议 DNS only，不要开代理，避免影响 Reality/Hysteria2。

## 今天上线前必填

- 服务器 SSH 登录信息。
- 服务器系统版本和是否已安装 Docker / Docker Compose。
- `portal.lumenaistudio.co` 是否已解析到服务器 IP。
- 是否已有 SSL 证书；如果没有，需要用 certbot 申请。
- 支付宝开放平台应用信息：APP_ID、应用私钥、支付宝公钥。
- 客服 QQ、微信号或第三方客服插件代码。
- 至少一个真实节点的域名、IP、协议、端口、Reality/Hysteria2 参数。
- 管理后台必须加访问保护。最快方案是在 Nginx 对 `/admin` 启用 Basic Auth，配置位置见 `deploy/nginx/default.conf` 注释。

## 后续需要补强

- 当前后台有管理员登录 API，但页面守卫仍建议上线时先用 Nginx Basic Auth 保护 `/admin`。
- 当前支付宝只保留配置位，还没有完整创建支付单和异步回调验签。
- 当前节点订阅参数是演示生成，真实商用需要接入节点控制面板或保存真实 Reality/Hysteria2 密钥。
- 当前数据用 JSON 本地持久化，后续建议迁移到 MySQL + Prisma。

# Lumon-VPN
467bbd218d16caa5862268d076fbbefb21224cf0
