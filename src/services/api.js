const URL = "https://jsonplaceholder.typicode.com";

export const fetchUsers = async () => {
  try{
    const res = await fetch(`${URL}/users`);
    if (!res.ok) {
      throw new Error(`Error ${res.status}: ${res.statusText}`);
    }
    const data = await res.json();
    return data;
  } 
  catch (error) {
    console.error("Failed to fetch users:", error);
    throw error;
  }
};