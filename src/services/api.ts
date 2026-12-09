export interface Item {
  id: number;
  name: string;
  value: number;
}

export async function fetchItems(): Promise<Item[]> {
  const res = await fetch("/api/items");
  if (!res.ok) {
    throw new Error("Failed to fetch items");
  }
  return res.json();
}

export async function saveEstimate(payload: {
  name: string;
  count: number;
}) {
  const res = await fetch("/api/estimates", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(payload),
  });
  if (!res.ok) {
    throw new Error("Failed to save estimate");
  }
  return res.json();
}
