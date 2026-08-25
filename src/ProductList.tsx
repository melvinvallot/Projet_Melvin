import { useState } from "react";
import machine from "./assets/machine.png";

export interface CardItem {
  id: number;
  title: string;
  description: string;
  price: number;
  quantity: number;
}

const INITIAL_ITEMS: CardItem[] = [
  {
    id: 1,
    title: "Tomates coeur de boeuf",
    description: "Tomates coeur de boeuf",
    price: 2.5,
    quantity: 1,
  },
  {
    id: 2,
    title: "Lait",
    description: "Lait entier",
    price: 1.2,
    quantity: 1,
  },
  {
    id: 3,
    title: "Pain",
    description: "Pain de campagne",
    price: 3.0,
    quantity: 1,
  },
  {
    id: 4,
    title: "Oeufs",
    description: "Oeufs bio",
    price: 4.5,
    quantity: 1,
  },
  {
    id: 5,
    title: "Fromage",
    description: "Fromage de chèvre",
    price: 5.0,
    quantity: 1,
  },
  {
    id: 6,
    title: "Poulet",
    description: "Poulet fermier",
    price: 8.0,
    quantity: 1,
  },
  {
    id: 7,
    title: "Pâtes",
    description: "Pâtes complètes",
    price: 2.0,
    quantity: 1,
  },
  {
    id: 8,
    title: "Riz",
    description: "Riz basmati",
    price: 3.5,
    quantity: 1,
  },
  {
    id: 9,
    title: "Pommes",
    description: "Pommes Golden",
    price: 2.8,
    quantity: 1,
  },
  {
    id: 10,
    title: "Bananes",
    description: "Bananes bio",
    price: 3.2,
    quantity: 1,
  },
];

const viderLePanier = (
  setItems: React.Dispatch<React.SetStateAction<CardItem[]>>,
) => {
  setItems((prevItems) => prevItems.map((item) => ({ ...item, quantity: 0 })));
};
export default function ProductList() {
  const [items, setItems] = useState<CardItem[]>(INITIAL_ITEMS);

  const totalQuantity = items.reduce((acc, item) => acc + item.quantity, 0);

  const updateQuantity = (id: number, newQuantity: number) => {
    setItems((prevItems) =>
      prevItems.map((item) =>
        item.id === id ? { ...item, quantity: newQuantity } : item,
      ),
    );
  };

  const totalPrice = items.reduce(
    (total, item) => total + item.price * item.quantity,
    0,
  );
  if (totalQuantity === 0) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center pt-16 px-6 text-center gap-4 h-full">
        <img
          src={machine}
          alt="Panier vide"
          className="w-28 h-auto object-contain"
        />
        <div>
          <h2 className="text-xl font-bold text-gray-900">
            Ton panier semble vide
          </h2>
          <p className="mt-1 text-sm text-gray-500">
            Ajoute des produits pour commencer
          </p>
        </div>
        <div className="flex gap-3 mt-2">
          <button
            type="button"
            className="px-4 py-2 text-sm font-semibold rounded-md border border-gray-900 bg-white hover:bg-gray-50 cursor-pointer"
          >
            Continuer mes achats
          </button>
          <button
            type="button"
            className="px-4 py-2 text-sm font-semibold rounded-md border border-gray-900 bg-white hover:bg-gray-50 cursor-pointer"
          >
            Vider le panier
          </button>
          <button
            type="button"
            onClick={() => updateQuantity(1, 1)}
            className="px-4 py-2 text-sm font-semibold rounded-md bg-rose-600 text-white hover:bg-rose-700 cursor-pointer"
          >
            Acheter
          </button>
        </div>
      </div>
    );
  }
  return (
    <div className="grid grid-cols-1 h-full">
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {items.map((item) => (
          <div
            key={item.id}
            className="border border-gray-100 rounded-xl p-3 shadow-xs bg-white space-y-3"
          >
            <div className="flex gap-3 items-center">
              <div className="w-16 h-16 bg-gray-100 rounded-lg flex items-center justify-center text-2xl shrink-0">
                Image de mes produits
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="text-sm font-bold text-gray-900 truncate">
                  {item.title}
                </h3>
                <p className="text-xs text-gray-500 line-clamp-2">
                  {item.description}
                </p>
              </div>
            </div>
            <div className="flex items-center justify-between pt-1">
              <span className="font-bold text-base text-gray-900">
                {item.price.toFixed(2)} €
              </span>

              {item.quantity === 0 ? (
                <button
                  type="button"
                  onClick={() => updateQuantity(item.id, 1)}
                  className="w-8 h-8  bg-red-600 hover:bg-red-700 text-white flex items-center justify-center font-bold text-sm cursor-pointer"
                >
                  +
                </button>
              ) : (
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => updateQuantity(item.id, item.quantity - 1)}
                    className="w-6 h-6  bg-white text-gray-700 border border-gray-300 flex items-center justify-center font-bold hover:bg-gray-100 cursor-pointer"
                  >
                    -
                  </button>
                  <span className="text-xs font-bold text-gray-900 min-w-4 text-center">
                    {item.quantity}
                  </span>
                  <button
                    type="button"
                    onClick={() => updateQuantity(item.id, item.quantity + 1)}
                    className="w-6 h-6  bg-red-600 text-white flex items-center justify-center font-bold hover:bg-red-700 cursor-pointer"
                  >
                    +
                  </button>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
      <div className="p-4 border-t border-gray-200 bg-gray-50">
        <div className="flex justify-between items-center mb-3">
          <span className="text-sm font-medium text-gray-600">Total :</span>
          <span className="text-lg font-extrabold text-gray-900">
            {totalPrice.toFixed(2)} €
          </span>
        </div>
        <button
          type="button"
          className="w-full py-2.5 bg-red-600 hover:bg-red-700 text-white rounded-lg font-semibold text-sm transition cursor-pointer"
        >
          Commander
        </button>
      </div>
    </div>
  );
}
