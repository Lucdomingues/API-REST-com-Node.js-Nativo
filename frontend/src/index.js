const btn_get = document.getElementById("get");
const btn_close = document.getElementById("close");
const list = document.getElementById("list");
const formId = document.getElementById("form-get-id");
const inputId = formId.querySelector('input[name="identificador"]');
const formCreate = document.getElementById("form-create");
const nameCreate = formCreate.querySelector('input[name="nome"]');
const emailCreate = formCreate.querySelector('input[name="email"]');
const formUpdate = document.getElementById("form-update");
const inputUpdateId = formUpdate.querySelector('input[name="identificador"]');
const nameUpdate = formUpdate.querySelector('input[name="nome"]');
const emailUpdate = formUpdate.querySelector('input[name="email"]');
const popup = document.querySelector(".popup");
const spanPop = document.querySelector(".popup span");

const useFetch = async (rota, method, headers, body) => {
  const response = await fetch(`http://localhost:3000/${rota}`, {
    method,
    headers,
    body,
  });

  let data = null;

  try {
   data = await response.json(); 
  } catch (error) {
    data = null;
  }

  if (!response.ok) {
    throw new Error(data.error || "Erro Inesperado!");
  }

  return data;
};

const constructorList = (data) => {
  let dataFatored = data;
  if(!(Array.isArray(data))) {
  dataFatored = [data];
  };

  dataFatored.forEach((element) => {
    const li = document.createElement("li");
    const p_name = document.createElement("p");
    const p_email = document.createElement("p");
    const p_id = document.createElement("p");
    const divFeatures = document.createElement("div");
    const deleteUsers = document.createElement("span");
    li.classList.add("users");

    p_id.textContent = `Id: ${element.id}`;
    p_name.textContent = `Nome: ${element.name}`;
    p_email.textContent = `Email: ${element.email}`;
    deleteUsers.innerHTML = '<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"></path><path d="M10 11v6"></path><path d="M14 11v6"></path><path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"></path></svg>';
    btn_close.classList.add("open")
    btn_close.classList.remove("close")

    li.appendChild(p_id);
    li.appendChild(p_name);
    li.appendChild(p_email);
    list.appendChild(li);
    li.appendChild(divFeatures);
    divFeatures.appendChild(deleteUsers);

    deleteUsers.addEventListener("click", async (e) => {
      e.preventDefault();
      await deleteUser(element.id);
    });
  });
};

const constructorAlert = async (classeCSS, message) => {
  popup.classList.add(`${classeCSS}`, "show");
    spanPop.innerText = message;
    
    setTimeout(() => {
     popup.classList.remove(classeCSS, "show");
     spanPop.innerText = "";
  }, 2000);

}

const getUser = async () => {
  try {
    list.style.display = "grid"; // Mostra a lista caso exista
    
    const { data } = await useFetch("users", "GET");
    
    list.innerHTML = "";
    constructorList(data); // condição evita que constructor fique criando várias li's repetidas
  } catch (err) {
    console.error(err.message);
    constructorAlert("popup-red", err.message)
  }
};

const getById = async (e) => {
  e.preventDefault();
  try {  
  const data = await useFetch(`users/${inputId.value}`, "GET");
  list.innerHTML = "";
  constructorList(data);
  formId.reset();
  } catch (err) {
    console.error(err.message);
    formId.reset();
    constructorAlert("popup-red", err.message)
  }  
};

const createUser = async (e) => {
  e.preventDefault();
  try {
  const body = JSON.stringify({name: nameCreate.value, email: emailCreate.value}); 

  const userCreated = await useFetch("users", "POST", {"Content-Type": "application/json"}, body);
  
  constructorAlert("popup-green", "Usuário criado com sucesso!")
  
  list.innerHTML = "";
  constructorList(userCreated);
  formCreate.reset();
  } catch (err) {
    console.error(err.message);
      formCreate.reset();
    constructorAlert("popup-red", err.message)
  }
};

const updateUser = async (e) => {
  e.preventDefault();
  try { 
    const body = JSON.stringify(
      {
      id: inputUpdateId.value,
      name: nameUpdate.value,
      email: emailUpdate.value
    }
    );

    const updatedUser = await useFetch(`users/${inputUpdateId.value}`, "PUT", {"Content-Type": "application/json"}, body);

    constructorAlert("popup-green", "Usuário atualizado com sucesso!")
  
    list.innerHTML = "";
    constructorList(updatedUser);
    formUpdate.reset();
  } catch (err) {
    console.error(err.message);
    formUpdate.reset();
    constructorAlert("popup-red", err.message);
  }
};

const deleteUser = async (id) => {
  try {
    const messageDelete = await useFetch(`users/${id}`, "DELETE");

    constructorAlert("popup-green", messageDelete.message);

    await getUser();
  } catch (err) {
    console.error(err.message);
    constructorAlert("popup-red", err.message);
  }
};

const closeList = () => {
  list.innerHTML = "";
  btn_close.classList.add("close");
  btn_close.classList.remove("open");
};

formCreate.addEventListener("submit", createUser);
formId.addEventListener("submit", getById);
formUpdate.addEventListener("submit", updateUser);
btn_get.addEventListener("click", getUser);
btn_close.addEventListener("click", closeList);

document.addEventListener("DOMContentLoaded", async () => {
  try {
  await useFetch("health");
  console.log("Api Saudável!");
  } catch (err) {
    console.error("Api não saudável!" + err.message);
  }
});
