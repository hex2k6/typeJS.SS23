import { type Product } from "../App";

type Props = {
  products: Product[];
  onToggle: (id: number) => void;
  onDelete: (id: number) => void;
};

export default function ProductList({ products, onToggle, onDelete }: Props) {
  return (
    <div className="bg-white shadow-md rounded-lg p-6 mt-6">
      <h2 className="text-xl font-semibold mb-4">📋 Danh sách sản phẩm</h2>
      <table className="min-w-full divide-y divide-gray-200">
        <thead className="bg-gray-50">
          <tr>
            <th className="px-6 py-3 text-left text-sm font-medium text-gray-500 uppercase tracking-wider">
              Tên sản phẩm
            </th>
            <th className="px-6 py-3 text-left text-sm font-medium text-gray-500 uppercase tracking-wider">
              Giá
            </th>
            <th className="px-6 py-3 text-left text-sm font-medium text-gray-500 uppercase tracking-wider">
              Trạng thái
            </th>
            <th className="px-6 py-3 text-left text-sm font-medium text-gray-500 uppercase tracking-wider">
              Hành động
            </th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-200">
          {products.length === 0 ? (
            <tr>
              <td colSpan={4} className="text-center py-4 text-gray-500">
                Chưa có sản phẩm nào
              </td>
            </tr>
          ) : (
            products.map((product) => (
              <tr key={product.id}>
                <td
                  className={`px-6 py-4 whitespace-nowrap ${
                    !product.inStock ? "line-through text-gray-400" : ""
                  }`}
                >
                  {product.name}
                </td>
                <td
                  className={`px-6 py-4 whitespace-nowrap font-semibold ${
                    !product.inStock
                      ? "line-through text-gray-400"
                      : "text-green-600"
                  }`}
                >
                  {product.price.toLocaleString("vi-VN")} đ
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span
                    className={`px-3 py-1 rounded-full text-sm font-medium ${
                      product.inStock
                        ? "bg-green-100 text-green-800"
                        : "bg-red-100 text-red-800"
                    }`}
                  >
                    {product.inStock ? "Còn hàng" : "Hết hàng"}
                  </span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap space-x-2">
                  <button
                    onClick={() => onToggle(product.id)}
                    className="px-3 py-1 bg-blue-100 text-blue-700 rounded hover:bg-blue-200"
                  >
                    Đánh dấu
                  </button>
                  <button
                    onClick={() => onDelete(product.id)}
                    className="px-3 py-1 bg-red-100 text-red-700 rounded hover:bg-red-200"
                  >
                    Xóa
                  </button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}
