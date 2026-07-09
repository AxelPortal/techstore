import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import api from "../service/api";

type Product = {
  id: number;
  name: string;
  description: string;
  category: string;
  price: number;
  stock: number;
};

function ProductDetail() {
  const { productId } = useParams();

  const [product, setProduct] = useState<Product | null>(null);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadProduct() {
      try {
        const response = await api.get<Product>(`/products/${productId}`);
        setProduct(response.data);
      } catch (err) {
        setError("No se pudo cargar el producto");
      }
    }

    loadProduct();
  }, [productId]);

  if (error) {
    return <p className="p-6 text-red-500">{error}</p>;
  }

  if (!product) {
    return <p className="p-6">Cargando producto...</p>;
  }

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <Link to="/products" className="text-blue-600">
        ← Volver
      </Link>

      <div className="mt-4 rounded bg-white p-6 shadow">
        <h1 className="text-3xl font-bold">{product.name}</h1>

        <p className="mt-2 text-gray-600">{product.category}</p>

        <p className="mt-4">{product.description}</p>

        <p className="mt-4 text-2xl font-bold">
          S/ {product.price.toFixed(2)}
        </p>

        <p className="mt-2">Stock: {product.stock}</p>
      </div>
    </div>
  );
}

export default ProductDetail;