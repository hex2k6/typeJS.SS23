import { useState } from "react";
import Header from "./component/Header";
import ProductForm from "./component/ProductForm";
import ProductList from "./component/ProductList";

export interface Product {
  id: number;
  name: string;
  price: number;
  inStock: boolean;
}

export default function App() {
  const [products, setProducts] = useState<Product[]>([]);


  const addProduct = (product: Product) => {
    setProducts([...products, product]);
  };

  const toggleStock = (id: number) => {
    setProducts(
      products.map((p) =>
        p.id === id ? { ...p, inStock: !p.inStock } : p
      )
    );
  };

  const deleteProduct = (id: number) => {
    setProducts(products.filter((p) => p.id !== id));
  };

  return (
    <div className="p-6 bg-gray-100 min-h-screen">
      <Header />
      <ProductForm onAdd={addProduct} />
      <ProductList products={products} onToggle={toggleStock} onDelete={deleteProduct} />
    </div>
  );
}
