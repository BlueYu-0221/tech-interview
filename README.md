# Tech Interview

基于 [Next.js](https://nextjs.org) + React + TypeScript + Tailwind CSS 构建，采用 SSR（服务端渲染）模式。

## 本地运行

```bash
npm install
npm run dev
```

浏览器打开 [http://localhost:3000](http://localhost:3000)。

## 部署

```bash
npm run build
npm run start
```

生产构建后通过 `npm run start` 启动，默认监听 3000 端口。

## 数据说明

项目没有接入数据库，使用 `public/` 目录下的 JSON 文件作为 mock 数据源：

| 文件 | 说明 |
|------|------|
| `public/mock.data` | 产品列表（商品信息） |
| `public/orders.data` | 订单信息 |
| `public/order-items.data` | 订单明细（SKU、数量、物流分配） |
| `public/tracking.data` | 物流追踪（运单号、物流公司） |

正常场景下这些数据应来自数据库，这里仅为演示用静态文件代替。

另外，`TrackingPanel` 组件按运单号（`TrackingNo`）拼接了物流信息，实际应通过 Auspost/Startrack API 实时查询物流状态，目前没有 API Key，仅展示 `tracking.data` 中的静态数据。
