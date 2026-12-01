const nome = document.querySelector("#nome").value
const usuario = document.querySelector("#usuario").value
const email = document.querySelector("#email").value
const senha = document.querySelector("#senha").value
const confirmaSenha = document.querySelector("#confirma-senha").value

const avisoCad = document.querySelector("#aviso-senha")

const BD_USUARIOS = JSON.parse(localStorage.getItem("BancoUsuarios")) || []

// Botões do Cadastro
const botaoCadastro = document.querySelector("btn-cadastrar")

// Validação de senha
if (senha != confirmaSenha){
    avisoCad.textContent = "As senhas não coincidem!!!"
}

const usuarioExiste = BD_USUARIOS.find( (u) => {
    u.usuario.lowerCase() == novoUsuario.usuario,lowerCase()
})

const emailExiste = BD_USUARIOS.find( (uganda) => {
    uganda.email.lowerCase() == email.lowerCase()
})
if (usuarioExiste || emailExiste){
    avisoCad.textContent = "Conta já cadastrada!!!"
}



let usuarioList = [] //lista = []

const novoUsuario = {   
    nome: nome.value,
    usuario: usuario.value,
    email: email.value,
    senha: senha.value

} //objetos = {}