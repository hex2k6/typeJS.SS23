import { useState } from "react";
import { type Product } from "../App";

interface Props {
  onAdd: (product: Product) => void;
}

export default function ProductForm({ onAdd }: Props) {
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [inStock, setInStock] = useState(true);

  const handleSubmit = () => {
    if (!name.trim() || !price) {
      alert("Vui lòng nhập đầy đủ thông tin!");
      return;
    }
    const newProduct: Product = {
      id: Date.now(),
      name,
      price: Number(price),
      inStock,
    };
    onAdd(newProduct);
    setName("");
    setPrice("");
    setInStock(true);
  };

  return (
    <div className="bg-white p-4 rounded-lg shadow mb-6 flex gap-4 items-center">
      <input
        className="border p-2 rounded flex-1"
        placeholder="Tên sản phẩm"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <input
        className="border p-2 rounded w-32"
        placeholder="Giá"
        type="number"
        value={price}
        onChange={(e) => setPrice(e.target.value)}
      />
      <label className="flex items-center gap-2">
        <input
          type="checkbox"
          checked={inStock}
          onChange={(e) => setInStock(e.target.checked)}
        />
        Còn hàng
      </label>
      <button
        onClick={handleSubmit}
        className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
      >
        Thêm
      </button>
    </div>
  );
}
