"use client";

export interface Product {
  id: number;
  name: string;
  price: string;
  description: string;
  category: string;
  image: string;
  createdAt?: string;
  updatedAt?: string;
}

interface ProductTableViewProps {
  products: Product[];
}

export default function ProductTableView({ products }: ProductTableViewProps) {
  return (
    <div className="overflow-x-auto">
      <table className="min-w-full bg-white border border-gray-200">
        <thead className="bg-gray-100">
          <tr>
            <th className="py-2 px-4 border-b text-left text-gray-900 font-semibold">Image</th>
            <th className="py-2 px-4 border-b text-left text-gray-900 font-semibold">Name</th>
            <th className="py-2 px-4 border-b text-left text-gray-900 font-semibold">Price</th>
            <th className="py-2 px-4 border-b text-left text-gray-900 font-semibold">Category</th>
            <th className="py-2 px-4 border-b text-left text-gray-900 font-semibold">Description</th>
          </tr>
        </thead>
        <tbody>
          {products.map((product) => (
            <tr key={product.id} className="hover:bg-gray-50">
              <td className="py-2 px-4 border-b">
                <img src={product.image || "https://placehold.co/100x100?text=N/A"} alt={product.name} className="w-16 h-16 object-cover rounded" onError={(e) => (e.currentTarget.src = "https://placehold.co/100x100?text=Error")} />
              </td>
              <td className="py-2 px-4 border-b font-medium text-gray-900">{product.name}</td>
              <td className="py-2 px-4 border-b text-gray-900">${product.price}</td>
              <td className="py-2 px-4 border-b text-gray-800">{product.category}</td>
              <td className="py-2 px-4 border-b max-w-xs truncate text-gray-800">{product.description}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
