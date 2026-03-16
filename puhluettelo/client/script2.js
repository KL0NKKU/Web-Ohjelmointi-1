(loadPage = () => {
  fetch("http://localhost:3000/items")
    .then((res) => res.json())
    .then((data) => {
      displayUser(data);
    });
})();

const userDisplay = document.querySelector(".table"); //haetaan taulukko elementti

displayUser = (data) => {
  userDisplay.innerHTML = `
      <thead>
      <tr>
          <th>Id</th>
          <th>Nimi</th>
          <th>Puhelin</th>
          <th>Poista</th>
          <th>Muokkaa</th>
      </tr>
  
      </thead>
  
      `;
  displayRow(data);
};

displayRow = (data) => {
  data.forEach((user) => {
    userDisplay.innerHTML += `
          <tbody>
          <tr>
              <td>${user.id}</td>
              <td>${user.nimi}</td>
              <td>${user.puhelin}</td>
              <td><input type="button" onClick="removeRow(${user.id})" value="X"/></td>
              <td><input type="button" onClick="editRow(${user.id}, '${user.nimi}', '${user.puhelin}')" value="Muokkaa"/></td>
          </tr>
          </tbody>
          `;
  });
};

removeRow = async (id) => {
  console.log(id);
  let polku = "http://localhost:3000/items/" + id;

  await fetch(polku, { method: "DELETE" }).then(() =>
    console.log("poisto onnistui"),
  );

  //ladataan sivu uudelleen - huono tapa: pitäisi päivittää vain joku alue sivusta
  window.location.reload();
};

async function postFormDataAsJson({ url, formData }) {
  const plainFormData = Object.fromEntries(formData.entries());
  const formDataJsonString = JSON.stringify(plainFormData);

  const fetchOptions = {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    body: formDataJsonString,
  };

  const response = await fetch(url, fetchOptions);

  if (!response.ok) {
    const errorMessage = await response.text();
    throw new Error(errorMessage);
  }
  return response.json();
}

async function handleFormSubmit(event) {
  event.preventDefault(); //estää lomakkeen lähettämisen eli estää lomakkeen oletustapahtuman

  const form = event.currentTarget; //tapahtuman kohde eli lomake
  const url = form.action; //lomakkeen action eli minne lomake lähetetään

  try {
    const formData = new FormData(form); //luodaan uusi FormData olio ja annetaan sille lomake
    const responseData = await postFormDataAsJson({ url, formData }); //lähetetään lomake fetchillä
    await loadPage(); //ladataan sivu uudelle
    console.log({ responseData });
  } catch (error) {
    console.error(error);
  }
}

editRow = (id, nimi, puhelin) => {
  const uusiNumero = prompt(
    "Anna uusi puhelinnumero henkilölle " + nimi,
    puhelin,
  );

  if (uusiNumero) {
    updateUser(id, nimi, uusiNumero);
  }
};

updateUser = async (id, nimi, puhelin) => {
  let polku = "http://localhost:3000/items/" + id;

  const updatedUser = {
    id: id,
    nimi: nimi,
    puhelin: puhelin,
  };

  await fetch(polku, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(updatedUser),
  });

  await loadPage();
};

const exampleForm = document.getElementById("puhelintieto_lomake"); //haetaan lomake
exampleForm.addEventListener("submit", handleFormSubmit); //kuunnellaan lomakkeen lähettämistä
