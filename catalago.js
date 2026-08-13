
export default class Catalogo { //essa class pode ser exportada por outros arquivos j.s
    #listDeMidias; // declara uma propriedade e essa propriedade ela é privada ou seja ela so pode ser acessada dentro da classe catalago
    constructor() { / é um metodo especial da classe ela executa automaticamente
        this.listaDeMidias = [];// this é o objeto atual
        // criar um array vazio, ou seja o catalogo começa sem nenhum elemento
    }
    adicionar (midia) {
        this.#listDeMidias.push(midia);
        this.renderizar();

        renderizar() {
            const container = document.getElementById("containerCatalogo");
            container.innerHTML = "";
            this.#listDeMidias.forEach(midia => {
                
                container.innerHTML+= midia .obterDadosHTML();
            });
    }
}

static filtrarPorGenero(catalogoInstanciado, generoAlvo) {
     return catalogoInstanciado.#listDeMidias.filter(
          m => m.genero.toLowerCase() === generoA1
     );
    }
}