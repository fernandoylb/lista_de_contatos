const nomes = [];
const telefones = [];
const form = document.getElementById('form-contato');
const tabela = document.querySelector('#tabela-contatos tbody');


form.addEventListener('submit', function(e) {
  e.preventDefault(); 
  adicionaContato();
  atualizaTabela();
  form.reset();
});

function adicionaContato() {
  const nome = document.getElementById('nome').value.trim();
  const telefone = document.getElementById('telefone').value.trim();

  if (nome === '' || telefone === '') {
    alert('Por favor, preencha todos os campos!');
    return;
  }

  if (nomes.includes(nome)) {
    alert('Contato já cadastrado!');
    return;
  }

  nomes.push(nome);
  telefones.push(telefone);
}

function atualizaTabela() {
  let linhas = '';

  for (let i = 0; i < nomes.length; i++) {
    linhas += `
      <tr>
        <td>${nomes[i]}</td>
        <td>${telefones[i]}</td>
        <td><button class="btn-excluir" onclick="excluirContato(${i})">Excluir</button></td>
      </tr>
    `;
  }

  tabela.innerHTML = linhas;
}

function excluirContato(indice) {
  if (confirm(`Deseja excluir o contato "${nomes[indice]}"?`)) {
    nomes.splice(indice, 1);
    telefones.splice(indice, 1);
    atualizaTabela();
  }
}
