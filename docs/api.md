# Lumena API 文档

基础地址：`https://portal.lumenaistudio.co`

## 认证

正式环境使用 `Authorization: Bearer <jwt>`。当前实现提供演示 JWT 形态，后续接入真实密码哈希、邮箱验证码与 Redis 限流。

## 用户认证

### POST /api/auth/register

请求：

```json
{
  "email": "user@example.com",
  "password": "strong-password",
  "code": "123456",
  "nickname": "张三"
}
```

### POST /api/auth/login

请求：

```json
{
  "email": "zhang.wei@example.com",
  "password": "demo"
}
```

## 套餐与节点

### GET /api/plans

返回可见套餐，包含价格、周期、流量、并发在线 IP、节点组、AI/Netflix/P2P 支持。

### GET /api/nodes

返回后台节点清单，包含地区、协议、端口、状态、负载和节点组。

## 订阅

### GET /api/subscriptions/:token

默认返回 Shadowrocket base64 订阅。

### GET /api/subscriptions/:token?client=clash

返回 Clash YAML 配置。

安全规则：

- 订阅链接使用独立 token。
- token 可重置。
- 过期且超过宽限期后拒绝返回节点。
- 节点按用户套餐的 nodeGroups 过滤。

## 订单

### POST /api/orders

请求：

```json
{
  "userId": "usr_1001",
  "planId": "pro",
  "method": "alipay"
}
```

返回待支付订单与续费后的到期时间预览。支付宝回调完成后应写入 `payments`、更新订单为 `paid`，并按套餐时长叠加用户到期时间。

## 管理后台

### GET /api/admin/overview

返回管理员概览：活跃用户、收入、在线节点、平均负载、用户列表、套餐、订单与独享 IP。
