//Desafio do Felipao segundo desafio

function calcularSaldo(vitorias, derrotas){
    return vitorias - derrotas;

};

function definirNivel(vitorias){
if (vitorias >= 0 && vitorias <= 10) {
        return "Ferro";
    } else if (vitorias >= 11 && vitorias <= 20) {
        return "Bronze";
    } else if (vitorias >= 21 && vitorias <= 50) {
        return "Prata";
    } else if (vitorias >= 51 && vitorias <= 80) {
        return "Ouro";
    } else if (vitorias >= 81 && vitorias <= 90) {
        return "Diamante";
    } else if (vitorias >= 91 && vitorias <= 100) {
        return "Lendário";
    } else if (vitorias >= 101) {
        return "Imortal";
    } else {
        return "Sem Elo";
    }

}

const partidas = [
    {vitorias: 8, derrotas: 3},
    {vitorias: 25, derrotas: 10},
    {vitorias: 115, derrotas: 20},
    {vitorias: -2, derrotas: -2}
];

for(let i = 0; i < partidas.length; i++){
    const vitorias = partidas[i].vitorias;
    const derrotas = partidas[i].derrotas;

    const saldoVitorias = calcularSaldo(vitorias, derrotas);
    const nivel = definirNivel(vitorias);

    console.log(`O Herói tem de saldo de **${saldoVitorias}** está no nível de **${nivel}**`)
}