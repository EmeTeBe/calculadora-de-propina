import type { OrderActions } from "../reducers/order-reducer";
import type { OrderItem } from "../types";

const tipOptions = [
  {
    id: "tip-10",
    value: 0.1,
    label: "10%",
  },
  {
    id: "tip-20",
    value: 0.2,
    label: "20%",
  },
  {
    id: "tip-30",
    value: 0.3,
    label: "30%",
  },
];

type TipPercentageFormProps = {
  dispatch: React.ActionDispatch<[action: OrderActions]>;
  tip: number;
  order: OrderItem[];
};

export default function TipPercentageForm({
  dispatch,
  tip,
  order,
}: TipPercentageFormProps) {
  return (
    <div>
      <h3 className="font-bold text-xl">Propina:</h3>
      <form action="">
        {tipOptions.map((tipOption) => (
          <div key={tipOption.id} className="flex gap-2">
            <label htmlFor={tipOption.id}>{tipOption.label}</label>
            <input
              type="radio"
              id={tipOption.id}
              name="tip"
              value={tipOption.value}
              checked={tip === tipOption.value}
              disabled={order.length === 0}
              onChange={(e) =>
                dispatch({
                  type: "set-tip",
                  payload: { value: +e.target.value },
                })
              }
            />
          </div>
        ))}
      </form>
    </div>
  );
}
