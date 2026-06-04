import Image from "next/image";
import { useState } from "react";

export default function ProductDetails({ product }) {
  const [loaded, setLoaded] = useState(false);

  return (
    <div className="flex flex-col md:flex-row gap-8">
      <div className="relative w-full md:w-96 h-80 rounded-xl overflow-hidden bg-gray-200">
        {!loaded && (
          <div className="absolute inset-0 bg-gray-200 animate-pulse" />
        )}
        <Image
          src={product.thumbnail}
          alt={product.title}
          width={500}
          height={400}
          className={`w-full h-full object-cover transition-opacity duration-300 ${loaded ? "opacity-100" : "opacity-0"}`}
          onLoad={() => setLoaded(true)}
        />
      </div>
      <div>
        <h1 className="text-3xl font-bold text-gray-900 mb-6">
          {product.title}
        </h1>
        <p className="text-gray-600 text-lg">{product.description}</p>
        <p className="text-3xl font-bold text-gray-900 mt-4">
          ${product.price}
        </p>
        <p className="text-sm text-gray-500 mt-2">
          Brand: {product.brand} | Category: {product.category}
        </p>
        <p className="text-sm text-gray-500">
          Rating: {product.rating} | Stock: {product.stock}
        </p>
      </div>
    </div>
  );
}
