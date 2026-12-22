export async function fetchData(url) {
  let state = { data: [], isLoading: true, error: null };

  try {
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(`Ошибка HTTP: ${response.status}`);
    }
    const data = await response.json();
    
    state = { data, isLoading: false, error: null };
  } catch (error) {
    state = { data: [], isLoading: false, error: error.message };
  }

  return state;
}