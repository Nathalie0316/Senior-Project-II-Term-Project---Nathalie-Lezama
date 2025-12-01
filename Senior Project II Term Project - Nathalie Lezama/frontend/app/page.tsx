"use client";

import { useState, useEffect, FormEvent } from "react";
import { Product } from "./types/product";
import ProductForm, { FormData, initialFormData } from "./components/ProductForm";
import ProductCardView from "./components/ProductCardView";
import ProductTableView from "./components/ProductTableView";

export default function HomePage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [formData, setFormData] = useState<FormData>(initialFormData);

  const [loading, setLoading] = useState(true);
  const [fetchError, setFetchError] = useState<string | null>(null);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [viewMode, setViewMode] = useState<"card" | "table">("card");

  const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3001";

  useEffect(() => {
    const fetchProducts = async () => {
      setLoading(true);
      setFetchError(null);
      try {
        const res = await fetch(`${API_URL}/products`);
        if (!res.ok) {
          throw new Error("Failed to fetch products from API");
        }
        const data: Product[] = await res.json();
        setProducts(data);
      } catch (err) {
        setFetchError(err instanceof Error ? err.message : "An unknown error occurred");
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, [API_URL]);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitError(null);
    setIsSubmitting(true);

    // Basic validation
    if (!formData.name || !formData.price) {
      setSubmitError("Product Name and Price are required.");
      setIsSubmitting(false);
      return;
    }

    try {
      const res = await fetch(`${API_URL}/products`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...formData,
          price: parseFloat(formData.price), // Convert price to number for the API
        }),
      });

      if (!res.ok) {
        const errData = await res.json();
        throw new Error(errData.error || "Failed to add product");
      }

      const newProduct: Product = await res.json();

      // Update state: add new product to the list and reset form
      setProducts((prev) => [newProduct, ...prev]);
      setFormData(initialFormData);
    } catch (err) {
      setSubmitError(err instanceof Error ? err.message : "An unknown error occurred");
    } finally {
      setIsSubmitting(false);
    }
  };

  const renderProductContent = () => {
    if (loading) {
      return <p className="text-center text-gray-800 text-lg">Loading products...</p>;
    }
    if (fetchError) {
      return <p className="text-center text-red-600 text-lg">{fetchError}</p>;
    }
    if (products.length === 0) {
      return <p className="text-center text-gray-800 text-lg">No products found.</p>;
    }

    if (viewMode === "card") {
      return <ProductCardView products={products} />;
    }

    if (viewMode === "table") {
      return <ProductTableView products={products} />;
    }
  };

  return (
    <main className="min-h-screen bg-gray-100 p-4 md:p-8">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-3xl md:text-4xl font-bold text-gray-800 text-center mb-8">Product Management Dashboard</h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-1 h-fit lg:sticky lg:top-8">
            <ProductForm formData={formData} setFormData={setFormData} onSubmit={handleSubmit} isSubmitting={isSubmitting} submitError={submitError} />
          </div>

          <div className="lg:col-span-2">
            <div className="bg-white p-6 rounded-lg shadow-lg">
              <div className="flex flex-col sm:flex-row justify-between items-center mb-4 gap-4">
                <h2 className="text-2xl font-semibold text-gray-900">Product List</h2>

                <div className="flex gap-2 rounded-md p-1 bg-gray-200">
                  <button onClick={() => setViewMode("card")} className={`py-1 px-3 rounded-md text-sm font-medium ${viewMode === "card" ? "bg-white text-blue-600 shadow-sm" : "text-gray-900 hover:bg-gray-100"}`}>
                    Card
                  </button>
                  <button onClick={() => setViewMode("table")} className={`py-1 px-3 rounded-md text-sm font-medium ${viewMode === "table" ? "bg-white text-blue-600 shadow-sm" : "text-gray-900 hover:bg-gray-100"}`}>
                    Table
                  </button>
                </div>
              </div>

              {renderProductContent()}
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
