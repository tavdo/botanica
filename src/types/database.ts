export type Occasion =
  | "birthday"
  | "wedding"
  | "anniversary"
  | "sympathy"
  | "just_because";

export type OrderStatus =
  | "pending_payment"
  | "paid"
  | "in_progress"
  | "delivered"
  | "cancelled";

export type PaymentStatus =
  | "pending"
  | "processing"
  | "paid"
  | "failed"
  | "refunded";

export interface Flower {
  id: string;
  name_ka: string;
  price_per_stem: number;
  image_url: string | null;
  in_stock: boolean;
  created_at: string;
}

export interface Bouquet {
  id: string;
  name_ka: string;
  description_ka: string | null;
  price: number;
  image_urls: string[];
  occasion: Occasion | null;
  active: boolean;
  created_at: string;
}

export interface Order {
  id: string;
  customer_name: string;
  phone: string;
  address: string;
  delivery_date: string;
  items: OrderItem[];
  delivery_fee: number;
  total_price: number;
  status: OrderStatus;
  payment_id: string | null;
  payment_status: PaymentStatus;
  note: string | null;
  created_at: string;
}

export interface CustomFlowerSelection {
  flowerId: string;
  name: string;
  quantity: number;
  pricePerStem: number;
}

export interface CustomAddOns {
  wrapping?: string;
  ribbonColor?: string;
  greetingCard?: boolean;
  greetingMessage?: string;
}

export interface BouquetCartItem {
  type: "bouquet";
  bouquetId: string;
  name: string;
  price: number;
  quantity: number;
  imageUrl?: string;
}

export interface CustomCartItem {
  type: "custom";
  id: string;
  flowers: CustomFlowerSelection[];
  addOns?: CustomAddOns;
  price: number;
  quantity: number;
}

export type CartItem = BouquetCartItem | CustomCartItem;

export type OrderItem = CartItem;

export interface Setting {
  key: string;
  value: string;
}

export const OCCASION_LABELS: Record<Occasion, string> = {
  birthday: "დაბადების დღე",
  wedding: "ქორწილი",
  anniversary: "წლიური",
  sympathy: "თანაგრძნობა",
  just_because: "უბრალოდ ასე",
};

export const ORDER_STATUS_LABELS: Record<OrderStatus, string> = {
  pending_payment: "გადახდის მოლოდინში",
  paid: "გადახდილი",
  in_progress: "მზადდება",
  delivered: "მიწოდებული",
  cancelled: "გაუქმებული",
};

export const PAYMENT_STATUS_LABELS: Record<PaymentStatus, string> = {
  pending: "მოლოდინში",
  processing: "მუშავდება",
  paid: "გადახდილი",
  failed: "წარუმატებელი",
  refunded: "დაბრუნებული",
};

export const WRAPPING_OPTIONS = [
  { id: "classic", label: "კლასიკური", price: 5 },
  { id: "premium", label: "პრემიუმ", price: 10 },
  { id: "eco", label: "ეკო", price: 7 },
];

export const RIBBON_OPTIONS = [
  { id: "white", label: "თეთრი" },
  { id: "pink", label: "ვარდისფერი" },
  { id: "gold", label: "ოქროსფერი" },
  { id: "sage", label: "მწვანე" },
];

export const GREETING_CARD_PRICE = 3;
