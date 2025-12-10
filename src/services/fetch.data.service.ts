export async function fetchData(endpoint: string) {
  try {
    const res = await fetch(`http://localhost:4000/${endpoint}`);
    return res.json();
  } catch (error) {
    console.error("Error fetching form schema:", error);
    return null;
  }
}
