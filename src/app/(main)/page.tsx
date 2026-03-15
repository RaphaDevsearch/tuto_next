"use client";

import axios from "axios";
import { useEffect, useState } from "react";

type Product = {
  id: number;
  name: string;
  price: string;
};

export default function Home() {
  const [products, setProducts] = useState<Product[]>([]);
  const [error, setError] = useState<string | null>(null);

 // const result = await axios.post("",{})
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await axios.get<Product[]>(
          "https://69b6aae2583f543fbd9e413d.mockapi.io/api/produits",
        );
        console.log("API response:", res.data);
        setProducts(res.data);
      } catch (err) {
        console.error("Failed to load products", err);
        setError("Failed to load products");
      }
    };

    fetchProducts();
  }, []);

  return (
    <div className="flex flex-col gap-4 min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <form action="" className="flex flex-col gap-4 border p-4 rounded">
        <input type="text" placeholder="Name" />
        <input type="text" placeholder="Price" />
        <button type="button">submit</button>
      </form>

      {error ? (
        <p className="text-red-600">{error}</p>
      ) : (
        <ul className="space-y-2">
          {products.map((product) => (
            <li key={product.id} className="border p-2 rounded w-72">
              <p className="font-semibold">{product.name}</p>
              <p className="text-sm text-gray-600">{product.price}</p>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
