export async function fetchData(url) {
  const state = {
    data: null,
    isLoading: true,
    error: null
  };

  try {
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(`HTTP Error: ${response.status}`);
    }

    const json = await response.json();
    state.data = json;
    state.isLoading = false;
  } catch (err) {
    state.error = err.message;
    state.isLoading = false;
  }

  return state;
}
