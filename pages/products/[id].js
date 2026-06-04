import Head from "next/head";
import ProductDetailsComponent from "@/components/ProductDetails";
import AuthGuard from "@/components/AuthGuard";
import connectDB from "@/lib/mongoose";
import Product from "@/lib/models/Product";

export default function ProductDetails({ product }) {
  if (!product)
    return <div className="text-center py-16 text-gray-500">Loading...</div>;

  return (
    <AuthGuard>
      <Head>
        <title>{product.title}</title>
      </Head>
      <ProductDetailsComponent product={product} />
    </AuthGuard>
  );
}

export async function getStaticPaths() {
  await connectDB();
  const products = await Product.find({}).select("_id").lean();
  const paths = products.map((p) => ({ params: { id: p._id.toString() } }));
  return { paths, fallback: "blocking" };
}

export async function getStaticProps(context) {
  await connectDB();
  const product = await Product.findById(context.params.id).lean();
  if (!product) return { notFound: true };
  return { props: { product: JSON.parse(JSON.stringify(product)) } };
}
