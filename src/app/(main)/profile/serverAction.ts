"use server";

import axios from "axios";

const URL = "https://69b6c659583f543fbd9e843f.mockapi.io/product";

async function createProduct(formData: FormData) {
  const name = formData.get("name") as string;

  if (!name.trim()) {
    throw new Error("Please enter a name");
  }

  const payload = { name, id: Math.floor(Math.random() * 1000) };
  console.log("Creating data with payload:", payload);

  try {
    await axios.post(URL, payload);
  } catch (error) {
    console.error("Failed to create product:", error);
    throw new Error("Failed to create product");
  }
}

export { createProduct };
