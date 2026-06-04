import { getServerSession } from "next-auth";
import connectDB from "@/lib/mongoose";
import Product from "@/lib/models/Product";

export default async function handler(req, res) {
  const session = await getServerSession(req, res);
  if (!session) return res.status(401).json({ message: "Unauthorized" });

  await connectDB();

  if (req.method === "GET") {
    const product = await Product.findById(req.query.id);
    if (!product) return res.status(404).json({ message: "Not found" });
    return res.status(200).json(product);
  }

  if (req.method === "PUT") {
    const product = await Product.findByIdAndUpdate(req.query.id, req.body, {
      new: true,
    });
    if (!product) return res.status(404).json({ message: "Not found" });
    return res.status(200).json(product);
  }

  if (req.method === "DELETE") {
    const product = await Product.findByIdAndDelete(req.query.id);
    if (!product) return res.status(404).json({ message: "Not found" });
    return res.status(200).json({ message: "Deleted" });
  }

  res.status(405).json({ message: "Method not allowed" });
}
