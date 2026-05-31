const btn_cargar_ejemplo = document.getElementById('id-btn-cargar-ejemplo');
const select_ejemplo = document.getElementById('id-select-ejemplo');

const btn_ventas = document.getElementById('id-btn-ventas');
const txt_ventas = document.getElementById('id-txt-ventas');
const btn_superan = document.getElementById('id-btn-superan');
const txt_superan = document.getElementById('id-txt-superan');
const btn_critico = document.getElementById('id-btn-critico');
const txt_critico = document.getElementById('id-txt-critico');
const btn_porcentaje = document.getElementById('id-btn-porcentaje');
const txt_porcentaje = document.getElementById('id-txt-porcentaje');

const bancoCategorias = ["Arroz", "Azúcar", "Leche", "Aceite", "Pan", "Bebidas", "Galletas"];

let categorias = [];
let ventas = [];
inicializarDatos();

btn_cargar_ejemplo.addEventListener('click', function(e) {
    inicializarDatos();
    txt_ventas.value = "¡Nuevos datos aleatorios generados!\nHaz clic en 'Mostrar Ventas'.";
});

btn_ventas.addEventListener('click', function(e) {
    let resultado = "";
    for (let i = 0; i < categorias.length; i++) {
        resultado += `${categorias[i]}: ${ventas[i]} artículos\n`;
    }
    txt_ventas.value = resultado;
});

btn_superan.addEventListener('click', function(e) {
    txt_superan.value = categoriasSuperanPromedio();
});

btn_critico.addEventListener('click', function(e) {
    txt_critico.value = ventasCriticas();
});

btn_porcentaje.addEventListener('click', function(e) {
    txt_porcentaje.value = porcentajeVentas();
});

function inicializarDatos() {
    const dimension = parseInt(select_ejemplo.value);
    
    categorias = bancoCategorias.slice(0, dimension);
    
    ventas = [];
    
    for (let i = 0; i < dimension; i++) {
        ventas[i] = Math.floor(Math.random() * 300);
    }
    
    txt_ventas.value = "";
    txt_superan.value = "";
    txt_critico.value = "";
    txt_porcentaje.value = "";
}

function categoriasSuperanPromedio() {
    if (ventas.length === 0) return 0;
    
    let total = 0; 
    
    for (let i = 0; i < ventas.length; i++) {
        total += ventas[i];
    }
    
    let promedio = total / ventas.length;
    let contadorSuperan = 0; 
    
    for (let i = 0; i < ventas.length; i++) {
        if (ventas[i] > promedio) {
            contadorSuperan++;
        }
    }
    
    return `Promedio: ${promedio.toFixed(2)}\nSuperan el promedio: ${contadorSuperan} categorías`; 
}

function ventasCriticas() {
    let critico = 0; 
    
    for(let i = 0; i < ventas.length; i++){
        if(ventas[i] < 100){
            critico++;
        }
    }
    return critico; 
}

function porcentajeVentas() {
    if (ventas.length === 0) return "No hay datos";

    let total = 0; 
    let resultadoFinal = "";

    for(let i = 0; i < ventas.length; i++){
        total += ventas[i];
    }

    for(let i = 0; i < categorias.length; i++){
        let porcentaje = (ventas[i] / total) * 100;
        resultadoFinal += `${categorias[i]}: ${porcentaje.toFixed(2)}%\n`;
    }
    
    return resultadoFinal; 
}