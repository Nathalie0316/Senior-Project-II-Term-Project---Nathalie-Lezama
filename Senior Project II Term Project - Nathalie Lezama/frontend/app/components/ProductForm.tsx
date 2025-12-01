"use client";

import React, { useRef, FormEvent, ChangeEvent } from "react";

export type FormData = {
  name: string;
  price: string;
  description: string;
  category: string;
  image: string;
};

export const initialFormData: FormData = {
  name: "",
  price: "",
  description: "",
  category: "",
  image: "",
};

interface ProductFormProps {
  formData: FormData;
  setFormData: React.Dispatch<React.SetStateAction<FormData>>;
  onSubmit: (e: FormEvent<HTMLFormElement>) => Promise<void>;
  isSubmitting: boolean;
  submitError: string | null;
}

export default function ProductForm({ formData, setFormData, onSubmit, isSubmitting, submitError }: ProductFormProps) {
  const imageInputRef = useRef<HTMLInputElement>(null);

  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleImageChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) {
      setFormData((prev) => ({ ...prev, image: "" }));
      return;
    }

    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onloadend = () => {
      setFormData((prev) => ({ ...prev, image: reader.result as string }));
    };
    reader.onerror = () => {
      console.error("Failed to read image file.");
    };
  };

  React.useEffect(() => {
    if (!formData.name && !formData.price && imageInputRef.current) {
      imageInputRef.current.value = "";
    }
  }, [formData.name, formData.price]);

  return (
    <form onSubmit={onSubmit} className="bg-white p-6 rounded-lg shadow-lg space-y-4">
      <h2 className="text-2xl font-semibold mb-4 text-gray-900">Add New Product</h2>

      <div>
        <label htmlFor="name" className="block text-sm font-medium text-gray-900">
          Product Name
        </label>
        <input type="text" id="name" name="name" value={formData.name} onChange={handleChange} required className="mt-1 block w-full p-2 border border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 text-gray-900" />
      </div>

      <div>
        <label htmlFor="price" className="block text-sm font-medium text-gray-900">
          Price
        </label>
        <input type="number" id="price" name="price" value={formData.price} onChange={handleChange} required min="0.01" step="0.01" className="mt-1 block w-full p-2 border border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 text-gray-900" />
      </div>

      <div>
        <label htmlFor="description" className="block text-sm font-medium text-gray-900">
          Description
        </label>
        <textarea id="description" name="description" value={formData.description} onChange={handleChange} rows={4} className="mt-1 block w-full p-2 border border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 text-gray-900" />
      </div>

      <div>
        <label htmlFor="category" className="block text-sm font-medium text-gray-900">
          Category
        </label>
        <input type="text" id="category" name="category" value={formData.category} onChange={handleChange} className="mt-1 block w-full p-2 border border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 text-gray-900" />
      </div>

      <div>
        <label htmlFor="image" className="block text-sm font-medium text-gray-900">
          Image
        </label>
        <input type="file" id="image" name="image" ref={imageInputRef} onChange={handleImageChange} accept="image/*" className="mt-1 block w-full text-sm text-gray-900 file:mr-4 file:py-2 file:px-4 file:rounded-md file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100" />
        {formData.image && <img src={formData.image} alt="Preview" className="mt-2 rounded-md h-24 w-auto" />}
      </div>

      <button type="submit" disabled={isSubmitting} className="w-full py-2 px-4 bg-blue-600 text-white font-semibold rounded-md shadow-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:bg-gray-400">
        {isSubmitting ? "Adding Product..." : "Add Product"}
      </button>

      {submitError && <p className="text-sm text-red-600 text-center">{submitError}</p>}
    </form>
  );
}
