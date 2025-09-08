import { type Product } from "../App";

interface Props {
  product: Product;
  onToggle: (id: number) => void;
  onDelete: (id: number) => void;
}

export default function ProductItem({ product, onToggle, onDelete }: Props) {
  return (
    <tr className="border-t">
      <td className="p-3">{product.name}</td>
      <td className="p-3 text-green-600 font-semibold">
        {product.price.toLocaleString()} ₫
      </td>
      <td className="p-3">
        {product.inStock ? (
          <span className="px-2 py-1 bg-green-100 text-green-600 rounded">
            Còn hàng
          </span>
        ) : (
          <span className="px-2 py-1 bg-red-100 text-red-600 rounded">
            Hết hàng
          </span>
        )}
      </td>
      <td className="p-3 flex gap-2">
        <button
          onClick={() => onToggle(product.id)}
          className="px-3 py-1 bg-blue-500 text-white rounded hover:bg-blue-600"
        >
          Đánh dấu
        </button>
        <button
          onClick={() => onDelete(product.id)}
          className="px-3 py-1 bg-red-500 text-white rounded hover:bg-red-600"
        >
          Xóa
        </button>
      </td>
    </tr>
  );
}
