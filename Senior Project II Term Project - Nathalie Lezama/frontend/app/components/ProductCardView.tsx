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

interface ProductCardViewProps {
  products: Product[];
}

export default function ProductCardView({ products }: ProductCardViewProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
      {products.map((product) => (
        <div key={product.id} className="bg-white rounded-lg shadow-md overflow-hidden transition-transform duration-300 hover:shadow-xl">
          <img src={product.image || "https://placehold.co/600x400?text=No+Image"} alt={product.name} className="w-full h-48 object-cover" onError={(e) => (e.currentTarget.src = "https://placehold.co/600x400?text=Image+Error")} />
          <div className="p-4">
            <h3 className="text-lg font-semibold truncate text-gray-900">{product.name}</h3>
            <p className="text-xl font-bold text-blue-600">${product.price}</p>
            <p className="text-sm text-gray-800 mb-2">{product.category}</p>
            <p className="text-sm text-gray-900 h-20 overflow-y-auto">{product.description}</p>
          </div>
        </div>
      ))}
    </div>
  );
}
