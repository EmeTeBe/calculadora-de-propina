import type { MenuItem, OrderItem } from "../types";

export type OrderActions =
  | { type: "add-item"; payload: { item: MenuItem } }
  | { type: "remove-item"; payload: { itemId: OrderItem["id"] } }
  | { type: "place-order" }
  | { type: "set-tip"; payload: { value: number } };

export type OrderState = {
  order: OrderItem[];
  tip: number;
};

export const initialState: OrderState = {
  order: [],
  tip: 0,
};

export const orderReducer = (
  state: OrderState = initialState,
  action: OrderActions
) => {
  if (action.type === "add-item") {
    const existingItem = state.order.find(
      (orderItem) => orderItem.id === action.payload.item.id
    );
    let updatedOrder: OrderItem[] = [];
    if (existingItem) {
      updatedOrder = state.order.map((orderItem) =>
        orderItem.id === action.payload.item.id
          ? { ...orderItem, quantity: orderItem.quantity + 1 }
          : orderItem
      );
    } else {
      const newItem: OrderItem = { ...action.payload.item, quantity: 1 };
      updatedOrder = [...state.order, newItem];
    }
    return {
      ...state,
      order: updatedOrder,
    };
  }

  if (action.type === "remove-item") {
    const updatedOrder = state.order.filter(
      (orderItem) => orderItem.id !== action.payload.itemId
    );
    return {
      ...state,
      order: updatedOrder,
    };
  }

  if (action.type === "place-order") {
    return {
      order: [],
      tip: 0,
    };
  }

  if (action.type === "set-tip") {
    const setTip = action.payload.value;
    return {
      ...state,
      tip: setTip,
    };
  }

  return state;
};
