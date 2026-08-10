import type { TrackingItem, OrderDetail } from './type';

interface TrackingPanelProps {
  trackingItems: TrackingItem[];
  orderDetails: OrderDetail[];
}

export default function TrackingPanel({ trackingItems, orderDetails }: TrackingPanelProps) {
  // 按 AssignedTracking 分组订单
  const orderByTracking = new Map<string, OrderDetail[]>();
  for (const d of orderDetails) {
    if (!d.AssignedTracking) continue;
    const list = orderByTracking.get(d.AssignedTracking);
    if (list) list.push(d);
    else orderByTracking.set(d.AssignedTracking, [d]);
  }

  return (
    <div className="space-y-6 pl-6">
      <h1 className="text-xl font-bold text-zinc-900 dark:text-zinc-100">Logistics Tracking</h1>
      {trackingItems.map((track) => {
        const orders = orderByTracking.get(track.AssignedTracking) ?? [];

        return (
          <div key={track.AssignedTracking} className="border border-zinc-200 dark:border-zinc-800 rounded-lg bg-white dark:bg-zinc-900 overflow-hidden">
            {/* 物流头部 */}
            <div className="px-4 py-3 bg-blue-50 dark:bg-blue-950/30 border-b border-zinc-200 dark:border-zinc-700">
              <div className="flex items-center justify-between mb-1">
                <span className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">
                  {track.AssignedTracking}
                </span>
              </div>
              <div className="text-xs text-zinc-500 dark:text-zinc-400">
                物流企业：{track.LogisticsCompany}
              </div>
              <div className="text-xs text-zinc-500 dark:text-zinc-400 font-mono">
                运单号：{track.TrackingNo}
              </div>
            </div>

            {/* 关联订单 */}
            {orders.length > 0 && (
              <div className="px-4 py-2">
                <div className="text-xs font-medium text-zinc-500 dark:text-zinc-400 mb-2">Assigned Orders</div>
                {orders.map((order, idx) => (
                  <div key={idx} className="flex items-center justify-between py-1.5 border-b border-zinc-50 dark:border-zinc-800 last:border-0">
                    <div className="flex-1 min-w-0 mr-2">
                      <div className="text-sm text-zinc-800 dark:text-zinc-200 truncate">{order.OrderNo}</div>
                      <div className="text-xs text-zinc-400 dark:text-zinc-500">
                        {order.ProductName} &times; {order.QTY}
                      </div>
                    </div>
                    <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${
                      order.OrderStatus === 'Completed'
                        ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400'
                        : 'bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400'
                    }`}>
                      {order.OrderStatus}
                    </span>
                  </div>
                ))}
              </div>
            )}

            {orders.length === 0 && (
              <div className="px-4 py-3 text-xs text-zinc-400 dark:text-zinc-500">No assigned orders</div>
            )}
          </div>
        );
      })}
    </div>
  );
}
