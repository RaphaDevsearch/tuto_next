"use client";

import React, { useEffect, useState } from "react";
import axios from "axios";
import { createProduct } from "./serverAction";

type Product = {
  id: number;
  name: string;
};

const URL = "https://69b6c659583f543fbd9e843f.mockapi.io/product";

export default function Profile() {
  const [products, setProducts] = useState<Product[]>([]);

  const fetchProducts = async () => {
    const res = await axios.get(URL);
    setProducts(res.data);
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const my_class = " flex flex-col border p-2 rounded w-72 gap-2";

  return (
    <div className="flex flex-col gap-4 min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <div className="flex flex-col gap-4 w-[300px] mx-auto mt-10">
        <form
          action={createProduct}
          className="flex flex-col gap-4 border p-4 rounded"
        >
          <input
            type="text"
            id="name"
            name="name"
            placeholder="Name"
            required
          />
          <button type="submit">Submit</button>
        </form>
      </div>

      <ul className="space-y-2">
        {products.map((product: Product) => (
          <li key={product.id} className={my_class}>
            <h2>Name : {product.name}</h2>
          </li>
        ))}
      </ul>
    </div>
  );
}
