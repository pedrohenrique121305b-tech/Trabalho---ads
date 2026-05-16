function openPage(id){

  document.getElementById('users').classList.add('hide');
  document.getElementById('cats').classList.add('hide');
  document.getElementById('posts').classList.add('hide');

  document.getElementById(id).classList.remove('hide');
}

// usuarios

let users = JSON.parse(localStorage.getItem('users')) || [
  {
    nome:'Carlos',
    email:'carlos@email.com',
    status:'Ativo'
  }
];

function saveUser(){

  const nome = userName.value;
  const email = userEmail.value;

  if(!nome || !email){
    alert('Preencha os dados');
    return;
  }

  users.push({
    nome:nome,
    email:email,
    status:'Ativo'
  });

  localStorage.setItem('users', JSON.stringify(users));

  userName.value = '';
  userEmail.value = '';

  renderUsers();
}

function renderUsers(){

  let html = '';

  users.forEach((item, i) => {

    html += `
      <tr>
        <td>${i + 1}</td>
        <td>${item.nome}</td>
        <td>${item.email}</td>

        <td>
          <span class="tag">${item.status}</span>
        </td>

        <td>
          <button class="btn blue" onclick="editUser(${i})">
            Editar
          </button>

          <button class="btn red" onclick="removeUser(${i})">
            Excluir
          </button>
        </td>
      </tr>
    `;
  });

  userTable.innerHTML = html;
}

function removeUser(index){

  users.splice(index,1);

  localStorage.setItem('users', JSON.stringify(users));

  renderUsers();
}

function editUser(i){

  let novoNome = prompt('Nome', users[i].nome);

  if(!novoNome) return;

  users[i].nome = novoNome;

  localStorage.setItem('users', JSON.stringify(users));

  renderUsers();
}

// categorias

const categorias = JSON.parse(localStorage.getItem('categorias')) || [];

function addCategoria(){

  if(catName.value == ''){
    alert('Digite uma categoria');
    return;
  }

  categorias.push({
    nome: catName.value
  });

  localStorage.setItem('categorias', JSON.stringify(categorias));

  catName.value = '';

  listarCats();
}

function listarCats(){

  catTable.innerHTML = '';

  categorias.forEach(function(cat, index){

    catTable.innerHTML += `
      <tr>
        <td>${index + 1}</td>
        <td>${cat.nome}</td>

        <td>
          <button class="btn red" onclick="deleteCat(${index})">
            Remover
          </button>
        </td>
      </tr>
    `;
  });

}

function deleteCat(index){

  categorias.splice(index,1);

  localStorage.setItem('categorias', JSON.stringify(categorias));

  listarCats();
}

// posts

let posts = JSON.parse(localStorage.getItem('posts')) || [];

function savePost(){

  if(
    titulo.value == '' ||
    autor.value == '' ||
    data.value == '' ||
    texto.value == ''
  ){
    alert('Preencha tudo');
    return;
  }

  posts.push({
    titulo:titulo.value,
    autor:autor.value,
    data:data.value,
    texto:texto.value
  });

  localStorage.setItem('posts', JSON.stringify(posts));

  titulo.value = '';
  autor.value = '';
  data.value = '';
  texto.value = '';

  renderPosts();
}

function renderPosts(){

  let linhas = '';

  posts.forEach((post, i) => {

    linhas += `
      <tr>
        <td>${i + 1}</td>
        <td>${post.titulo}</td>
        <td>${post.autor}</td>
        <td>${post.data}</td>

        <td>
          <button class="btn red" onclick="removePost(${i})">
            Excluir
          </button>
        </td>
      </tr>
    `;
  });

  postTable.innerHTML = linhas;
}

function removePost(index){

  posts.splice(index,1);

  localStorage.setItem('posts', JSON.stringify(posts));

  renderPosts();
}

renderUsers();
listarCats();
renderPosts();