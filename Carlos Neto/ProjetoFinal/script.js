// Número que recebe as mensagens (55 + DDD + número, só dígitos)
const WHATSAPP = '5561992127680';

const campos = ['nome', 'email', 'assunto', 'mensagem'];

function validar() {
  const valores = {};
  campos.forEach(function (id) {
    valores[id] = document.getElementById(id).value.trim();
  });

  const invalido = {
    nome: valores.nome === '',
    email: valores.email.indexOf('@') === -1,
    assunto: valores.assunto === '',
    mensagem: valores.mensagem.length < 10
  };

  let tudoCerto = true;
  campos.forEach(function (id) {
    document.getElementById(id).classList.toggle('campo-invalido', invalido[id]);
    document.getElementById('erro-' + id).classList.toggle('d-none', !invalido[id]);
    if (invalido[id]) tudoCerto = false;
  });
  return tudoCerto;
}

// Some o erro de um campo assim que a pessoa volta a digitar nele
campos.forEach(function (id) {
  document.getElementById(id).addEventListener('input', function () {
    this.classList.remove('campo-invalido');
    document.getElementById('erro-' + id).classList.add('d-none');
  });
});

document.getElementById('form-contato').addEventListener('submit', function (evento) {
  evento.preventDefault();
  if (!validar()) return;

  const nome = document.getElementById('nome').value.trim();
  const email = document.getElementById('email').value.trim();
  const assunto = document.getElementById('assunto').value.trim();
  const mensagem = document.getElementById('mensagem').value.trim();

  const texto = 'Olá, meu nome é ' + nome + '.\n' +
    'Assunto: ' + assunto + '\n' +
    'Mensagem: ' + mensagem + '\n' +
    'Meu e-mail: ' + email;

  window.open('https://wa.me/' + WHATSAPP + '?text=' + encodeURIComponent(texto), '_blank');
});
