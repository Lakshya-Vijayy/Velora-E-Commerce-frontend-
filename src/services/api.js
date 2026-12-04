const BASE_URL = "https://dummyjson.com";

async function request(path) {
  const res = await fetch(`${BASE_URL}${path}`);
  if (!res.ok) {
    throw new Error(`Request failed with status ${res.status}`);
  }
  return res.json();
}

// Fetch a large batch once and do search/filter/sort on the client via Redux
export async function getAllProducts() {
  const data = await request("/products?limit=100");
  return data.products;
}