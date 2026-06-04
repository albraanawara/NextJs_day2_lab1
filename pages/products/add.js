import Head from "next/head";
import AuthGuard from "@/components/AuthGuard";
import ProductForm from "@/components/ProductForm";

export default function AddProduct() {
  return (
    <AuthGuard>
      <Head>
        <title>Add Product</title>
      </Head>
      <ProductForm />
    </AuthGuard>
  );
}
