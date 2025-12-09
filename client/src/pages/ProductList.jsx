import React, { useState } from "react";
import SearchFilter from "../components/SearchFilter";
import CategoryFilter from "../components/CategoryFilter";
import ProductCard from "../components/ProductCard";

import { useCart } from "../context/CardContex";

const ProductList = () => {
  // console.log('my product', useCart)
  const { product } = useCart();
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  const filterProduct = product.filter((products) => {
    const matchSearch = products.name.toLowerCase().includes(searchTerm.toLowerCase()) || products.description.toLowerCase().includes(searchTerm.toLowerCase())

    const matchesCategory = selectedCategory === "All" || products.category === selectedCategory;

    return matchSearch && matchesCategory;
  })

  return (
    <>
      <div className="contaiter mx-auto px-4 md:px-8 pt-8">
        <SearchFilter searchTerm={searchTerm} setSearchTerm={setSearchTerm} />
        <CategoryFilter selectedCategory={selectedCategory} setSelectedCategory={setSelectedCategory} />

        <h2 className="text-2xl font-extrabold mx-auto px-4 md:px-4 pt-4">
          Featured Gear ({product.length} Items)
        </h2>

        <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8 justify-center items-center">
          {filterProduct.map((products, indx) => (
            <ProductCard key={indx} products={products} />
          ))}
        </div>
      </div>
    </>
  );
};

export default ProductList;
