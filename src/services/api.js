const BASE_URL = "https://rickandmortyapi.com/api/character";

export async function fetchCharacters(name = "", status = "", page = 1) {
  let url = `${BASE_URL}?page=${page}`;

  if (name) url += `&name=${name}`;
  if (status) url += `&status=${status}`;

  const response = await fetch(url);

  if (!response.ok) {
    throw new Error("Error al obtener personajes");
  }

  return response.json();
}