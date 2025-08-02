import React from "react";
import { useSelector } from "react-redux";
import ProductCard from "../components/ProductCard";
import AddProduct from "../components/product/AddProduct";

const Home = () => {
  const products = useSelector((state) => state.products);

  
  return (
    <div className="py-8">
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
        <div className="col-span-2">
          <div className="grid gap-4 gap-y-8 lg:grid-cols-2">
            {products.length ? (
              products.map((product, index) => (
                <ProductCard key={index} data={product} />
              ))
              
            ) : (
              <p>No product Found!</p>
            )}
          </div>
        </div>
        <div>
          <AddProduct />
        </div>
      </div>
    </div>
  );
};

export default Home;
