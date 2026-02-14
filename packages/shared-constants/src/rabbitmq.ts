/**
 * RabbitMQ exchange and queue names for DreamDay message bus
 */
export const EXCHANGES = {
  ORDER_EVENTS: 'dreamday.orders',
  PAYMENT_EVENTS: 'dreamday.payments',
  DELIVERY_EVENTS: 'dreamday.delivery',
  USER_EVENTS: 'dreamday.users',
  NOTIFICATION_EVENTS: 'dreamday.notifications',
  INVENTORY_EVENTS: 'dreamday.inventory',
  ANALYTICS_EVENTS: 'dreamday.analytics',
} as const;

export const QUEUES = {
  ORDER_CONFIRMED_NOTIFY: 'order.confirmed.notify',
  ORDER_PACKED_NOTIFY: 'order.packed.notify',
  ORDER_DISPATCHED_NOTIFY: 'order.dispatched.notify',
  ORDER_DELIVERED_NOTIFY: 'order.delivered.notify',
  ORDER_CANCELLED_NOTIFY: 'order.cancelled.notify',
  ORDER_READY_FOR_PICKUP: 'order.ready.pickup',
  ORDER_ITEMS_RESERVE: 'order.items.reserve',
  ORDER_ITEMS_RELEASE: 'order.items.release',
  ORDER_ITEMS_DEDUCT: 'order.items.deduct',
  ORDER_DELIVERED_EARN_POINTS: 'order.delivered.earn.points',
  ORDER_ANALYTICS_EVENT: 'order.analytics.event',
  PAYMENT_CONFIRMED: 'payment.confirmed',
  PAYMENT_FAILED: 'payment.failed',
  REFUND_PROCESSED: 'refund.processed',
  RIDER_ASSIGNED_NOTIFY: 'rider.assigned.notify',
  RIDER_LOCATION_UPDATE: 'rider.location.update',
  DELIVERY_STATUS_UPDATE: 'delivery.status.update',
  USER_REGISTERED_NOTIFY: 'user.registered.notify',
  PASSWORD_RESET_NOTIFY: 'user.password.reset',
  POINTS_EARNED_NOTIFY: 'loyalty.points.earned',
  LOW_STOCK_ALERT: 'inventory.low.stock',
  DLQ_NOTIFICATIONS: 'dlq.notifications',
  DLQ_ORDERS: 'dlq.orders',
} as const;
