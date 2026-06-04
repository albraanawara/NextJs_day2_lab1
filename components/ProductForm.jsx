import { useState } from "react";
import { useRouter } from "next/router";

export default function ProductForm({ initialData }) {
  const router = useRouter();
  const isEdit = !!initialData;

  const [form, setForm] = useState({
    title: initialData?.title || "",
    description: initialData?.description || "",
    category: initialData?.category || "",
    price: initialData?.price || "",
    brand: initialData?.brand || "",
    thumbnail: initialData?.thumbnail || "",
  });
  const [loading, setLoading] = useState(false);

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    const url = isEdit
      ? `/api/products/${initialData._id}`
      : "/api/products";
    const method = isEdit ? "PUT" : "POST";

    try {
      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...form,
          price: Number(form.price),
        }),
      });
      if (!res.ok) throw new Error("Failed to save");
      router.push("/products");
    } catch (err) {
      alert(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="max-w-lg mx-auto space-y-4">
      <h1 className="text-3xl font-bold text-gray-900 mb-6">
        {isEdit ? "Edit Product" : "Add Product"}
      </h1>

      {["title", "description", "category", "price", "brand", "thumbnail"].map(
        (field) => (
          <div key={field}>
            <label className="block text-sm font-medium text-gray-700 mb-1 capitalize">
              {field}
            </label>
            {field === "description" ? (
              <textarea
                name={field}
                value={form[field]}
                onChange={handleChange}
                rows={3}
                className="w-full border border-gray-300 rounded-lg px-3 py-2"
                required
              />
            ) : (
              <input
                name={field}
                type={field === "price" ? "number" : "text"}
                value={form[field]}
                onChange={handleChange}
                className="w-full border border-gray-300 rounded-lg px-3 py-2"
                required
                step={field === "price" ? "0.01" : undefined}
              />
            )}
          </div>
        ),
      )}

      <button
        type="submit"
        disabled={loading}
        className="w-full bg-gray-900 text-white rounded-lg px-4 py-2 hover:bg-gray-800 disabled:opacity-50"
      >
        {loading ? "Saving..." : isEdit ? "Update" : "Create"}
      </button>
    </form>
  );
}
