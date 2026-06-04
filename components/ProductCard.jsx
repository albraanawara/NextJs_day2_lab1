import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/router";

export default function ProductCard({ product }) {
  const router = useRouter();

  const handleDelete = async () => {
    if (!confirm("Delete this product?")) return;
    const res = await fetch(`/api/products/${product.id}`, {
      method: "DELETE",
    });
    if (res.ok) router.replace("/products");
    else alert("Failed to delete");
  };

  return (
    <div className="border border-gray-200 rounded-xl p-4 flex flex-col">
      <Image
        src={product.thumbnail}
        alt={product.title}
        width={300}
        height={200}
        className="w-full h-48 object-cover rounded-lg mb-4"
      />
      <h2 className="text-lg font-semibold text-gray-900">{product.title}</h2>
      <p className="text-sm text-gray-500 mt-1 line-clamp-2">
        {product.description}
      </p>
      <p className="text-xl font-bold text-gray-900 mt-2">${product.price}</p>

      <div className="mt-auto flex gap-2 pt-4">
        <Link
          href={`/products/${product.id}`}
          className="flex-1 text-center bg-gray-900 text-white rounded-lg px-4 py-2 hover:bg-gray-800"
        >
          See More...
        </Link>
        <Link
          href={`/products/edit/${product.id}`}
          className="flex-1 text-center bg-blue-600 text-white rounded-lg px-4 py-2 hover:bg-blue-700"
        >
          Edit
        </Link>
        <button
          onClick={handleDelete}
          className="flex-1 bg-red-600 text-white rounded-lg px-4 py-2 hover:bg-red-700"
        >
          Delete
        </button>
      </div>
    </div>
  );
}
