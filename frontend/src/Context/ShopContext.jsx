import React, { createContext } from "react";
import all_products from "../data/products";

// Create context
export const ShopContext = createContext(null);

// Context Provider
const ShopContextProvider = ({ children }) => {
  const contextValue = { all_products };

  return (
    <ShopContext.Provider value={contextValue}>
      {children}
    </ShopContext.Provider>
  );
};

export default ShopContextProvider;
