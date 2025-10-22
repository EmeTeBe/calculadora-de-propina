import MenuItem from "./components/MenuItem";
import OrderContents from "./components/OrderContents";
import OrderTotal from "./components/OrderTotal";
import TipPercentageForm from "./components/TipPercentageForm";
import { menuItems } from "./data/db";
import useOrder from "./hooks/useOrder";

function App() {
  const { order, addItem, removeItem, tip, setTip, placeOrder } = useOrder();

  return (
    <>
      <header className="bg-blue-400 py-5">
        <h1 className="text-center text-4xl font-black">
          Calculadora de Propinas y Consumos
        </h1>
      </header>
      <main className="max-w-7xl mx-auto py-20 grid md:grid-cols-2">
        <div className="p-5">
          <h2 className="text-3xl font-bold">Menú</h2>
          <div className="space-y-2 mt-6">
            {menuItems.map((item) => (
              <MenuItem key={item.id} item={item} addItem={addItem} />
            ))}
          </div>
        </div>
        <div className="border border-dashed border-gray-400 p-5 rounded-lg space-y-5">
          <h2 className="md:text-center text-3xl font-bold">Consumos</h2>
          <OrderContents order={order} removeItem={removeItem} />

          <TipPercentageForm setTip={setTip} tip={tip} order={order} />

          <OrderTotal order={order} tip={tip} placeOrder={placeOrder} />
        </div>
      </main>
    </>
  );
}

export default App;
