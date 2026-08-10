import fs from 'node:fs';
import path from 'node:path';
import type { ProductRow, Order, OrderItem, OrderDetail, TrackingItem } from './type';
import OrderItems from './OrderItems';
import TrackingPanel from './TrackingPanel';

interface MockData {
  limit: number;
  where: null;
  select: string[];
  rowCount: number;
  rows: ProductRow[];
  table: string;
}

interface OrdersData {
  limit: number;
  where: null;
  select: string[];
  rowCount: number;
  rows: Order[];
  table: string;
}

interface OrderItemsData {
  limit: number;
  where: null;
  select: string[];
  rowCount: number;
  rows: OrderItem[];
  table: string;
}

/** 在后端 JOIN 三份数据，生成前端可直接展示的订单明细 */
function buildOrderDetails(
  products: ProductRow[],
  orders: Order[],
  orderItems: OrderItem[],
): OrderDetail[] {
  const productMap = new Map<string, ProductRow>();
  for (const p of products) {
    productMap.set(p.SKU, p);
  }

  const orderMap = new Map<string, Order>();
  for (const o of orders) {
    orderMap.set(o.OrderNo, o);
  }

  return orderItems.map((item) => {
    const product = productMap.get(item.SKU);
    const order = orderMap.get(item.OrderNo);

    return {
      OrderNo: item.OrderNo,
      OrderDate: order?.OrderDate ?? '',
      OrderStatus: order?.Status ?? '',
      CompanyName: order?.CompanyName ?? '',
      CustomerName: order?.CustomerName ?? '',
      PhoneNumber: order?.PhoneNumber ?? '',
      Email: order?.Email ?? '',
      Address: order?.Address ?? '',
      SKU: item.SKU,
      ProductName: product?.ProductName ?? '',
      Barcode: product?.Barcode ?? '',
      Size: product?.Size ?? '',
      Schedule: product?.Schedule ?? '',
      RRP: product?.RRP ?? '',
      DosageType: product?.DosageType ?? '',
      ProductType: product?.ProductType ?? '',
      PlantSpecies: product?.PlantSpecies ?? '',
      Spectrum: product?.Spectrum ?? '',
      StrainLineage: product?.StrainLineage ?? '',
      Description: product?.Description ?? '',
      QTY: item.QTY,
      AssignedTracking: item.AssignedTracking,
    };
  });
}

function readJsonFile<T>(...segments: string[]): T {
  const filePath = path.join(process.cwd(), ...segments);
  const fileContent = fs.readFileSync(filePath, 'utf-8');
  return JSON.parse(fileContent) as T;
}

export default function Home() {
  const productsData = readJsonFile<MockData>('public', 'mock.data'); // 产品表
  const ordersData = readJsonFile<OrdersData>('public', 'orders.data'); // 订单表
  const orderItemsData = readJsonFile<OrderItemsData>('public', 'order-items.data');//
  const trackingData = readJsonFile<{ limit: number; rowCount: number; rows: TrackingItem[]; table: string }>('public', 'tracking.data');

  const orderDetails = buildOrderDetails(
    productsData.rows,
    ordersData.rows,
    orderItemsData.rows,
  );

  return (
    <div className="p-6 bg-zinc-50 dark:bg-black min-h-screen">
      <h1 className="text-2xl font-bold mb-4 text-zinc-900 dark:text-zinc-100">
        Product List ({productsData.rows.length} items)
      </h1>
      <div className="overflow-x-auto rounded-lg shadow">
      </div>
      <div className="flex">
          <div className="w-[30%]"><OrderItems data={orderDetails} /></div>
          <div className="flex-1"><TrackingPanel trackingItems={trackingData.rows} orderDetails={orderDetails} /></div>
        </div>
    </div>
  );
}
