export interface CheckoutCustomer {
  email: string;
  firstName: string;
  lastName: string;
  address: string;
  city: string;
  state: string;
  postalCode: string;
  country: "US";
}

export interface CheckoutItemInput {
  productId: string;
  variantId: string;
  quantity: number;
}

export interface CheckoutRequest {
  customer: CheckoutCustomer;
  items: CheckoutItemInput[];
}

export type CheckoutFailureCode =
  | "INVALID_CUSTOMER"
  | "EMPTY_CART"
  | "INVALID_ITEM"
  | "UNAVAILABLE_ITEM";

export type CheckoutResult =
  | {
      ok: true;
      orderId: string;
      subtotal: number;
      shipping: number;
      total: number;
      itemCount: number;
    }
  | {
      ok: false;
      code: CheckoutFailureCode;
      message: string;
      fields?: Record<string, string>;
    };
