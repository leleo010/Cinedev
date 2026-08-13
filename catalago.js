
export default class Catalago {
    #listDeMidias;
    constructor() {
        this.listaDeMidias = [];
    }
    adicionar (midia) {
        this.#listDeMidias.push(midia);
        this.renderizar();

        renderizar() {
            const container = document.getElementById("containerCatalago");
            container.innerHTML = "";
            this.#listDeMidias.forEach(midia => {
                
                container.innerHTML+= midia .obterDadosHTML();
            });
    }
}