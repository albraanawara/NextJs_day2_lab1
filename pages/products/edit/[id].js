import Head from "next/head";
import AuthGuard from "@/components/AuthGuard";
import ProductForm from "@/components/ProductForm";
import connectDB from "@/lib/mongoose";
import Product from "@/lib/models/Product";

export default function EditProduct({ product }) {
  return (
    <AuthGuard>
      <Head>
        <title>Edit Product</title>
      </Head>
      <ProductForm initialData={product} />
    </AuthGuard>
  );
}

export async function getServerSideProps(context) {
  await connectDB();
  const product = await Product.findById(context.params.id).lean();
  if (!product) return { notFound: true };
  return { props: { product: JSON.parse(JSON.stringify(product)) } };
}
