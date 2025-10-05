class DispositivoEletronico {
    constructor(marca, modelo) {
        if (new.target === DispositivoEletronico) {
            throw new Error("A classe DispositivoEletronico é abstrata.");
        }
        this.marca = marca;
        this.modelo = modelo;
        this.ligado = false;
    }

    iniciarSistema() {
        throw new Error("O método 'iniciarSistema()' deve ser implementado.");
    }

    ligar() {
        if (!this.ligado) {
            this.ligado = true;
            return `${this.marca} ${this.modelo} ligando...`;
        }
        return `${this.marca} ${this.modelo} já está ligado.`;
    }

    desligar() {
        if (this.ligado) {
            this.ligado = false;
            return `${this.marca} ${this.modelo} desligado.`;
        }
        return `${this.marca} ${this.modelo} já está desligado.`;
    }
}

class Smartphone extends DispositivoEletronico {
    constructor(marca, modelo, tamanhoTela) {
        super(marca, modelo);
        this.tamanhoTela = tamanhoTela;
    }

    iniciarSistema() {
        return `Iniciando Android/iOS na tela de ${this.tamanhoTela} polegadas.`;
    }

    fazerLigacao() {
        return `Ligação sendo efetuada pelo ${this.modelo}.`;
    }
}

class Notebook extends DispositivoEletronico {
    constructor(marca, modelo, processador) {
        super(marca, modelo);
        this.processador = processador;
    }

    iniciarSistema() {
        return `Inicializando Windows/MacOS. Processador: ${this.processador}.`;
    }

    abrirAplicativo(app) {
        return `Abrindo o aplicativo '${app}' no ${this.modelo}.`;
    }
}

// --- Execução ---

const galaxy = new Smartphone("Samsung", "Galaxy S23", 6.1);
const macbook = new Notebook("Apple", "MacBook Air", "M2");
const thinkpad = new Notebook("Lenovo", "ThinkPad X1", "Intel i7");

console.log("--- Instância 1: Samsung Galaxy ---");
console.log(galaxy.ligar());
console.log(galaxy.iniciarSistema());
console.log(galaxy.fazerLigacao());
console.log(galaxy.desligar());

console.log("\n--- Instância 2: MacBook Air ---");
console.log(macbook.ligar());
console.log(macbook.iniciarSistema());
console.log(macbook.abrirAplicativo("Terminal"));

console.log("\n--- Instância 3: ThinkPad X1 ---");
console.log(`Dispositivo: ${thinkpad.marca} ${thinkpad.modelo}`);
console.log(thinkpad.ligar());
console.log(thinkpad.iniciarSistema());