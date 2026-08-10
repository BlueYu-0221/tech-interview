import type { OrderDetail } from './type';

/** 将 orderDetails 按 OrderNo 分组 */
function groupByOrder(details: OrderDetail[]) {
  const map = new Map<string, OrderDetail[]>();
  for (const d of details) {
    const list = map.get(d.OrderNo);
    if (list) {
      list.push(d);
    } else {
      map.set(d.OrderNo, [d]);
    }
  }
  return Array.from(map.entries());
}

export default function OrderItems({ data }: { data: OrderDetail[] }) {
  const grouped = groupByOrder(data);

  return (
    <div className="space-y-6">
      <h1 className="text-xl font-bold text-zinc-900 dark:text-zinc-100">Order Items</h1>
      {grouped.map(([orderNo, items]) => {
        const header = items[0];
        const orderTotal = items.reduce((sum, i) => sum + i.QTY * Number(i.RRP), 0);

        return (
          <div key={orderNo} className="border border-zinc-200 dark:border-zinc-800 rounded-lg bg-white dark:bg-zinc-900 overflow-hidden">
            {/* 订单头部信息 */}
            <div className="px-4 py-3 bg-zinc-100 dark:bg-zinc-800 border-b border-zinc-200 dark:border-zinc-700">
              <div className="flex items-center justify-between mb-1">
                <span className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">{header.OrderNo}</span>
                <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${
                  header.OrderStatus === 'Completed'
                    ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400'
                    : 'bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400'
                }`}>
                  {header.OrderStatus}
                </span>
              </div>
              <div className="text-xs text-zinc-500 dark:text-zinc-400">{header.OrderDate}</div>
            </div>

            {/* 客户信息 */}
            <div className="px-4 py-2 border-b border-zinc-100 dark:border-zinc-800">
              <div className="text-sm font-medium text-zinc-800 dark:text-zinc-200">{header.CompanyName}</div>
              <div className="text-xs text-zinc-500 dark:text-zinc-400">
                {header.CustomerName} &middot; {header.Address}
              </div>
            </div>

            {/* 行项目 */}
            <div className="px-4 py-2">
              {items.map((item, idx) => {
                const lineTotal = item.QTY * Number(item.RRP);
                return (
                  <div key={idx} className="flex items-center justify-between py-1.5 border-b border-zinc-50 dark:border-zinc-800 last:border-0">
                    <div className="flex-1 min-w-0 mr-2">
                      <div className="text-sm text-zinc-800 dark:text-zinc-200 truncate">{item.ProductName}</div>
                      <div className="text-xs text-zinc-400 dark:text-zinc-500">
                        ${item.RRP} &times; {item.QTY}
                      </div>
                    </div>
                    <div className="text-sm font-semibold text-zinc-900 dark:text-zinc-100 whitespace-nowrap">
                      ${lineTotal.toFixed(2)}
                    </div>
                  </div>
                );
              })}
            </div>

            {/* 订单总计 */}
            <div className="px-4 py-2 bg-zinc-50 dark:bg-zinc-800/50 border-t border-zinc-200 dark:border-zinc-700 flex justify-between items-center">
              <span className="text-sm font-medium text-zinc-600 dark:text-zinc-400">Order Total</span>
              <span className="text-base font-bold text-zinc-900 dark:text-zinc-100">${orderTotal.toFixed(2)}</span>
            </div>
          </div>
        );
      })}
    </div>
  );
}
