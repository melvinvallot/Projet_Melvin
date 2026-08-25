import React, { useEffect, useRef } from "react";
//import React { type CSSProperties } from "react";
import { useSelector, useDispatch } from "react-redux";
import type { RootState, AppDispatch } from "./store/store";
import { closeDrawer } from "./store/drawerSlice";
import machine from "./assets/machine.png";
import ButtonDrawer from "./ButtonDrawerTailwind";
import ProductList from "./ProductList";
import viderLePanier from "./ProductList";

export default function Drawer() {
  const isOpen = useSelector((state: RootState) => state.drawer.isOpen);
  const dispatch = useDispatch<AppDispatch>();
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!isOpen) return;
    closeButtonRef.current?.focus();

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        dispatch(closeDrawer());
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, dispatch]);

  /*if (!isOpen) {
    return null;
  }*/

  return (
    <div
      className={`fixed inset-0 z-50 flex justify-end ${isOpen ? "pointer-events-auto" : "pointer-events-none"}`}
    >
      <div
        aria-hidden="true"
        onClick={() => dispatch(closeDrawer())}
        className={`fixed inset-0 bg-black/40 transition-opacity duration-300 ${
          isOpen ? "opacity-100" : "opacity-0"
        }`}
      />
      <div
        //role="dialog"
        aria-modal="true"
        aria-labelledby="drawer-title"
        className={`relative w-105 max-w-[90vw] h-full bg-white flex flex-col shadow-xl z-10 transform ${
          isOpen
            ? "translate-x-0 transition-transform duration-300 ease-out"
            : "translate-x-full transition-none"
        }`}
      >
        <div className="flex items-center justify-between p-5 border-b border-gray-200">
          {/*<span className="font-bold text-lg">Panier</span>*/}
          <h2 id="drawer-title" className="font-bold text-lg">
            Panier
          </h2>
          <button
            ref={closeButtonRef}
            type="button"
            aria-label="Fermer le drawer"
            onClick={() => dispatch(closeDrawer())}
            className="text-xl leading-none text-gray-500 hover:text-black cursor-pointer"
          >
            <span aria-hidden="true">x</span>
          </button>
        </div>

        <div className="flex-1 flex flex-col items-center pt-16 px-6 text-center gap-4">
          {/*<div className="text-5xl">🛒</div>*/}
          <img
            src={machine}
            alt="Machine a sous"
            aria-hidden="true"
            className="w-28 h-auto object-contain"
          />

          <div>
            <h2 className="text-xl font-bold">Ton panier semble vide</h2>
            <p className="mt-1 text-sm text-gray-500">
              Ajoute des produits pour commencer
            </p>
          </div>

          <div className="flex gap-3 mt-2">
            <ButtonDrawer
              variant="outline"
              onClick={() => dispatch(closeDrawer())}
              //className="px-4 py-2 text-sm font-semibold rounded-md border border-gray-900 bg-white hover:bg-gray-50 cursor-pointer"
            >
              Continuer mes achats
            </ButtonDrawer>

            <ButtonDrawer
              variant="rose"
              onClick={() => dispatch(closeDrawer())}
              //className="px-4 py-2 text-sm font-semibold rounded-md border border-gray-900 bg-white hover:bg-gray-50 cursor-pointer"
            >
              Acheter
            </ButtonDrawer>

            <ButtonDrawer variant="outline" onClick={() => viderLePanier()}>
              Vider le panier
            </ButtonDrawer>
          </div>
          <div className="min-h-0 flex-1 overflow-hidden">
            <ProductList />
          </div>
        </div>
      </div>
    </div>
  );
}

//correctif de l'overlay [done]
//nouveau composant drawer pour le panier avec des produits
//creer un composant pour mon tailwind avec props [done]
//bouton pour vider le panier
//afficher le nombre de clics

//react hookForm pour le formulaire de contact

/*//{/*<div*
    //role="dialog"
    //aria-modal="true"
    //{/*tabIndex={-1}
    //{/*onClick={() => dispatch(closeDrawer())}*
    //onKeyDown={(e) => {
    //if (e.key === "Escape") dispatch(closeDrawer());
    }}
    //className={`fixed inset-0 z-50 flex justify-end ${
    // isOpen ? "pointer-events-auto" : "pointer-events-none"
    //}`}
    //style={containerStyle}
    //>
    //<div
    //role="document"
    //onClick={(e) => e.stopPropagation()}
    //style={drawerStyle}
    //className={`w-[420px] max-w-[90vw] h-full bg-white flex flex-col shadow-xl transform ${
    //isOpen
    //? "translate-x-0 transition-transform duration-300 ease-out"
    //: "translate-x-full transition-none"
    //}`}
    //> */
