export async function fetchData(endpoint: string) {
  const params = new URL(window.location.href);
  const delay = params.searchParams.get("delay");

  try {
    if (delay && !isNaN(Number(delay)))
      await new Promise((resolve) => setTimeout(resolve, Number(delay)));
    const res = await fetch(`http://localhost:4000/${endpoint}`);
    return res.json();
  } catch (error) {
    console.error("Error fetching form schema:", error);
    return null;
  }
}
