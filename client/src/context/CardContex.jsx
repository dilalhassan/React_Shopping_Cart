import { ToastContainer, toast, Bounce } from "react-toastify";
import { createContext, useContext, useState, useMemo } from "react";

const CardContext = createContext();
import { initialProducts } from "../data/product";

export const CardProvider = (props) => {
  const [cart, setCart] = useState([]);

  const product = initialProducts;

  // Add item into cart
  const addToCart = (product) => {
    toast.success("Item Add Successfully", {
      position: "top-right",
      autoClose: 1500,
      hideProgressBar: false,
      closeOnClick: false,
      pauseOnHover: true,
      draggable: true,
      progress: undefined,
      theme: "dark",
      transition: Bounce,
    });
    setCart((prevCart) => {
      const existingItem = prevCart.find((item) => item.id === product.id);
      if (existingItem) {
        return prevCart.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      } else {
        return [...prevCart, { ...product, quantity: 1 }];
      }
    });
  };

  // remove Item from cart
  const removeFromCart = (productId, removeAll = false) => {
    toast.success("Item remove Successfully", {
      position: "top-right",
      autoClose: 1500,
      hideProgressBar: false,
      closeOnClick: false,
      pauseOnHover: true,
      draggable: true,
      progress: undefined,
      theme: "dark",
      transition: Bounce,
    });

    setCart((prevCart) => {
      const existingItem = prevCart.find((item) => item.id === productId);
      if (!existingItem) return prevCart;

      if (removeAll || existingItem.quantity === 1) {
        return prevCart.filter((item) => item.id !== productId);
      } else {
        return prevCart.map((item) =>
          item.id === productId
            ? { ...item, quantity: item.quantity - 1 }
            : item
        );
      }
    });
  };

  const clerCart = () => setCart([]);

  const cartCount = useMemo(
    () => cart.reduce((total, item) => total + item.quantity, 0),
    [cart]
  );

  const cartTotal = useMemo(
    () => cart.reduce((total, item) => total + item.price * item.quantity, 0),
    [cart]
  );

  return (
    <CardContext.Provider
      value={{
        product,
        cart,
        addToCart,
        clerCart,
        removeFromCart,
        cartTotal,
        cartCount,
      }}
      className=""
    >
      {props.children}
    </CardContext.Provider>
  );
};

export const useCart = () => useContext(CardContext);
