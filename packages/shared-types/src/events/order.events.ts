/**
 * Order and delivery event payloads for RabbitMQ
 */
export interface OrderConfirmedEvent {
  eventId: string;
  eventType: 'ORDER_CONFIRMED';
  timestamp: string;
  orderId: string;
  orderNumber: string;
  userId: string;
  storeId: string;
  items: Array<{
    productId: string;
    productName: string;
    quantity: number;
    unitPrice: number;
  }>;
  totalAmount: number;
  deliverySlot: string;
  scheduledDate: string;
  paymentMethod: string;
}

export interface RiderLocationEvent {
  eventId: string;
  eventType: 'RIDER_LOCATION_UPDATE';
  timestamp: string;
  riderId: string;
  deliveryId: string;
  orderId: string;
  lat: number;
  lng: number;
  bearing: number;
  speed: number;
  accuracy: number;
}

export interface PaymentConfirmedEvent {
  eventId: string;
  eventType: 'PAYMENT_CONFIRMED';
  timestamp: string;
  orderId: string;
  paymentId: string;
  amount: number;
  method: string;
  gatewayTxnId: string;
}

export interface InventoryReserveEvent {
  eventId: string;
  eventType: 'INVENTORY_RESERVE';
  timestamp: string;
  orderId: string;
  storeId: string;
  items: Array<{
    productId: string;
    quantity: number;
  }>;
}
