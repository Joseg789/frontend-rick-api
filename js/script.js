// const axios = require("axios");

function getInfo() {
  const apiInput = document.getElementById("characterName");
  const apiInfo = document.getElementById("apiInfo");
  const characterName = apiInput.value;
  if (characterName.trim().length >= 1) {
    fetch(`http://localhost:3004/character/${characterName}`)
      .then((response) => response.json())
      .then((data) => {
        const { status, name, species, gender, origin, image } = data;

        apiInfo.innerHTML = `
        <div class="card">
         <h2>${name}</h2>
        <img src="${image}" alt="${name}"/>
        <p>${species}</p>
        <p>${status}</p>
        <p>${gender}</p>
        <p>${origin.name}</p>
        </div>
       
        `;
      })
      .catch((error) => {
        apiInfo.innerHTML = `<p>Imposible obtener los datos: ${error.message}</p>`;
      });
  } else {
    apiInfo.innerHTML = `<p>EL NOMBRE ES REQUERIDO PARA OBTENER LOS DATOS   </p>`;
  }

  //   try {
  //     const response = await axios(
  //       `http://localhost:3004/character/${characterName}`
  //     );

  //     const { data } = response;
  //     const { status, name, species, gender, origin, image } = data;

  //   } catch (error) {
  //     apiInfo.innerHTML = `<p>Imposible obtener los datos ${error.message}</p>`;
  //   }
}

function getInfoAll() {
  const apiInfo = document.getElementById("apiInfo");

  fetch(`http://localhost:3004/character/`)
    .then((response) => response.json())
    .then((data) => {
      const template = data
        .map((c) => {
          const { status, name, species, gender, origin, image } = c;
          return `<ul>
        <li class="card">
            <h2>${name}</h2>
            <img src="${image}" alt="${name}"/>
            <div>
                <p>${species}</p>
                <p>${status}</p>
                <p>${gender}</p>
                <p>${origin.name}</p>
            </div>
           
        </li>
        </ul>`;
        })
        .join("");
      apiInfo.innerHTML = template;
    })
    .catch((error) => {
      apiInfo.innerHTML = `<p>Imposible obtener los datos: ${error.message}</p>`;
    });
}
