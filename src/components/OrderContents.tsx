import { formatCurrency } from "../helpers";
import type { OrderActions } from "../reducers/order-reducer";
import type { OrderItem } from "../types";

type OrderContentsProps = {
  order: OrderItem[];
  dispatch: React.ActionDispatch<[action: OrderActions]>;
};

export default function OrderContents({ order, dispatch }: OrderContentsProps) {
  return (
    <div className="space-y-3 mt-6">
      {order.length === 0 ? (
        <p className="text-center font-bold">No hay orden en lista</p>
      ) : (
        order.map((item) => (
          <div
            key={item.id}
            className="flex justify-between items-center border-t border-gray-300 pt-3"
          >
            <div>
              <p className="text-lg font-medium">
                {item.name} - {formatCurrency(item.price)}
              </p>
              <p>
                Cantidad: <span className="font-bold">{item.quantity}</span> -
                Subtotal: {formatCurrency(item.price * item.quantity)}
              </p>
            </div>
            <button
              className="bg-red-600 h-8 w-8 rounded-full text-white font-black cursor-pointer"
              onClick={() =>
                dispatch({ type: "remove-item", payload: { itemId: item.id } })
              }
            >
              X
            </button>
          </div>
        ))
      )}
    </div>
  );
}
