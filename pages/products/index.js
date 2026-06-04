import Head from "next/head";
import Link from "next/link";
import ProductCard from "@/components/ProductCard";
import AuthGuard from "@/components/AuthGuard";
import connectDB from "@/lib/mongoose";
import Product from "@/lib/models/Product";

export default function Products({ products }) {
  return (
    <AuthGuard>
      <Head>
        <title>Products</title>
      </Head>
      <div>
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Products</h1>
          <Link
            href="/products/add"
            className="bg-gray-900 text-white rounded-lg px-4 py-2 hover:bg-gray-800"
          >
            Add Product
          </Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {products.map((p) => (
            <ProductCard key={p._id} product={{ ...p, id: p._id }} />
          ))}
        </div>
      </div>
    </AuthGuard>
  );
}

export async function getStaticProps() {
  await connectDB();
  const products = await Product.find({}).lean();
  return {
    props: { products: JSON.parse(JSON.stringify(products)) },
    revalidate: 10,
  };
}
