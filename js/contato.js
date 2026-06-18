function mostrarDadosForm(event){

    event.preventDefault();

    let nome = document.getElementById("ipNome").value;
    let email = document.getElementById("ipEmail").value;
    let nascimento = document.getElementById("ipNascimento").value;

    let partes = nascimento.split("-");
    let data = new Date(partes[0], partes[1]-1, partes[2]);
    let dataFormatada = data.toLocaleDateString("pt-BR");

    let sexo = document.getElementById("slSexo");
    let sexoSelecionado = sexo.options[sexo.selectedIndex].text;

    let modalidade = document.getElementById("slModalidade");
    let modalidadeSelecionada = modalidade.options[modalidade.selectedIndex].text;

    let pais = document.getElementById("slPais");
    let paisSelecionado = pais.options[pais.selectedIndex].text;

    let mensagem = document.getElementById("taMensagem").value;

    let retorno = "Olá, " + nome + ", confira os dados informados:";

    document.getElementById("resposta").innerText = retorno;

    document.getElementById("pNome").innerText =
        "Nome: " + nome;

    document.getElementById("pEmail").innerText =
        "E-mail: " + email;

    document.getElementById("pNascimento").innerText =
        "Data de nascimento: " + dataFormatada;

    document.getElementById("pSexo").innerText =
        "Sexo: " + sexoSelecionado;

    document.getElementById("pModalidade").innerText =
        "Modalidade favorita: " + modalidadeSelecionada;

    document.getElementById("pPais").innerText =
        "País de interesse: " + paisSelecionado;

    document.getElementById("pMensagem").innerText =
        "Mensagem: " + mensagem;
}