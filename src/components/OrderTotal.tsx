import { useMemo } from "react";
import type { OrderItem } from "../types";
import { formatCurrency } from "../helpers";
import type { OrderActions } from "../reducers/order-reducer";

type OrderTotalProps = {
  order: OrderItem[];
  tip: number;
  dispatch: React.ActionDispatch<[action: OrderActions]>;
};

export default function OrderTotal({ order, tip, dispatch }: OrderTotalProps) {
  const subtotalAmount = useMemo(
    () => order.reduce((total, item) => total + item.quantity * item.price, 0),
    [order]
  );
  const tipAmount = useMemo(() => subtotalAmount * tip, [tip, subtotalAmount]);
  const totalAmount = useMemo(
    () => subtotalAmount + tipAmount,
    [subtotalAmount, tipAmount]
  );

  return (
    <>
      <div className="space-y-3 border-t border-gray-300 pt-3">
        <h2 className="font-bold">TOTALES:</h2>
        <p>
          Subtotal a Pagar: {""}
          <span className="font-bold">{formatCurrency(subtotalAmount)}</span>
        </p>
        <p>
          Propina: {""}
          <span className="font-bold">{formatCurrency(tipAmount)}</span>
        </p>
        <p>
          Total a Pagar: {""}
          <span className="font-bold">{formatCurrency(totalAmount)}</span>
        </p>
      </div>
      <button
        className="cursor-pointer bg-black text-white font-bold w-full p-3 mt-6 disabled:opacity-50 disabled:cursor-default"
        disabled={totalAmount === 0}
        onClick={() => dispatch({ type: "place-order" })}
      >
        GUARDAR ORDEN
      </button>
    </>
  );
}
