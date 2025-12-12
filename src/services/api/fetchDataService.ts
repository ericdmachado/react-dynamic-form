const API_PATH = import.meta.env.PUBLIC_API_PATH;

export async function fetchData(endpoint: string) {
  const params = new URL(window.location.href);
  const delay = params.searchParams.get("delay");

  try {
    if (delay && !isNaN(Number(delay)))
      await new Promise((resolve) => setTimeout(resolve, Number(delay)));
    const res = await fetch(`${API_PATH}/${endpoint}`);
    return res.json();
  } catch (error) {
    console.error("Error fetching form schema:", error);
    return null;
  }
}
