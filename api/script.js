const baseUrl = "https://rickandmortyapi.com/api/character";
const container = document.getElementById("characters");
const loader = document.getElementById("loader");

async function cargarPersonajes(url) {
  try {
    loader.classList.remove("hidden");
    container.innerHTML = "";

    const response = await fetch(url);
    const data = await response.json();

    data.results.forEach((character) => {
      const card = document.createElement("div");
      card.classList.add("card");

      const statusClass = character.status.toLowerCase();

      card.innerHTML = `
        <img src="${character.image}" alt="${character.name}">
        <div class="card-content">
          <h3>${character.name}</h3>
          <p class="status ${statusClass}">
            ${character.status}
          </p>
          <p>${character.species}</p>
          <p><small>${character.location.name}</small></p>
        </div>
      `;

      container.appendChild(card);
    });

    document.getElementById("prev").disabled = !data.info.prev;
    document.getElementById("next").disabled = !data.info.next;

    document.getElementById("prev").onclick = () => {
      if (data.info.prev) cargarPersonajes(data.info.prev);
    };

    document.getElementById("next").onclick = () => {
      if (data.info.next) cargarPersonajes(data.info.next);
    };
  } catch (error) {
    container.innerHTML = "<h2>No se encontraron resultados 😢</h2>";
  } finally {
    loader.classList.add("hidden");
  }
}

function buscar() {
  const nombre = document.getElementById("search").value;
  const estado = document.getElementById("status").value;

  let url = `${baseUrl}/?`;
  if (nombre) url += `name=${nombre}&`;
  if (estado) url += `status=${estado}`;

  cargarPersonajes(url);
}

cargarPersonajes(baseUrl);
