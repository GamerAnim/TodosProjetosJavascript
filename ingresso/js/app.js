function comprar() {
    let tipo = document.getElementById('tipo-ingresso');
    let qtd = parseInt(document.getElementById('qtd').value);

    if (tipo.value == 'pista') {
        comprarPista(qtd);
    }

    if (tipo.value == 'inferior') {
        comprarInferior(qtd);
    }

    if (tipo.value == 'superior') {
        comprarSuperior(qtd);
    }
}

function comprarPista(qtd) {
    let qtdPista = parseInt(document.getElementById('qtd-pista').textContent);
    if (qtd > qtdPista) {
        alert ('Numero maximo de ingressos ultrapassado');
    } else {
        alert (`Voce comprou ${qtd} ingressos de pista`);
        qtdPista = qtdPista - qtd;
        document.getElementById('qtd-pista').textContent = qtdPista;
    }
}

function comprarInferior(qtd) {
    let qtdInferior = parseInt(document.getElementById('qtd-inferior').textContent);
    if (qtd > qtdInferior) {
        alert ('Numero maximo de ingressos ultrapassado');
    } else {
        alert (`Voce comprou ${qtd} ingressos de inferior`);
        qtdInferior = qtdInferior - qtd;
        document.getElementById('qtd-inferior').textContent = qtdInferior;
    }
}

function comprarSuperior(qtd) {
    let qtdSuperior = parseInt(document.getElementById('qtd-superior').textContent);
    if (qtd > qtdSuperior) {
        alert ('Numero maximo de ingressos ultrapassado');
    } else {
        alert (`Voce comprou ${qtd} ingressos de superior`);
        qtdSuperior = qtdSuperior - qtd;
        document.getElementById('qtd-superior').textContent = qtdSuperior;
    }
}