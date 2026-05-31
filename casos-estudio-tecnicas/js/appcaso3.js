const btn_cargar_ejemplo = document.getElementById('id-btn-cargar-ejemplo');
const select_ejemplo = document.getElementById('id-select-ejemplo');

const btn_envios = document.getElementById('id-btn-envios');
const txt_envios = document.getElementById('id-txt-envios');
const btn_superan = document.getElementById('id-btn-superan');
const txt_superan = document.getElementById('id-txt-superan');
const btn_critico = document.getElementById('id-btn-critico');
const txt_critico = document.getElementById('id-txt-critico');
const btn_porcentaje = document.getElementById('id-btn-porcentaje');
const txt_porcentaje = document.getElementById('id-txt-porcentaje');

const bancoZonas = ["Norte", "Sur", "Este", "Oeste", "Centro", "Noroeste", "Sureste"];

let zonas = [];
let envios = [];

inicializarDatos();

btn_cargar_ejemplo.addEventListener('click', function(e) {
    inicializarDatos();
    txt_envios.value = "¡Nuevos envíos registrados!\nHaz clic en 'Mostrar Envíos'.";
});

btn_envios.addEventListener('click', function(e) {
    let resultado = "";
    for (let i = 0; i < zonas.length; i++) {
        resultado += `${zonas[i]}: ${envios[i]} paquetes\n`;
    }
    txt_envios.value = resultado;
});

btn_superan.addEventListener('click', function(e) {
    txt_superan.value = zonasSuperanPromedio();
});

btn_critico.addEventListener('click', function(e) {
    txt_critico.value = servicioCritico();
});

btn_porcentaje.addEventListener('click', function(e) {
    txt_porcentaje.value = porcentajeEnvios();
});


function inicializarDatos() {
    const dimension = parseInt(select_ejemplo.value);
    
    zonas = bancoZonas.slice(0, dimension);
    
    envios = [];
    for (let i = 0; i < dimension; i++) {
        envios[i] = Math.floor(Math.random() * 300);
    }
    
    // Limpieza visual
    txt_envios.value = "";
    txt_superan.value = "";
    txt_critico.value = "";
    txt_porcentaje.value = "";
}

function zonasSuperanPromedio() {
    if (envios.length === 0) return 0;
    
    let total = 0; 
    
    for (let i = 0; i < envios.length; i++) {
        total += envios[i];
    }
    
    let promedio = total / envios.length;
    let contadorSuperan = 0; 
    
    for (let i = 0; i < envios.length; i++) {
        if (envios[i] > promedio) {
            contadorSuperan++;
        }
    }
    
    return `Promedio: ${promedio.toFixed(2)}\nZonas por encima: ${contadorSuperan}`; 
}

function servicioCritico() {
    let critico = 0; 
    
    for(let i = 0; i < envios.length; i++){
        if(envios[i] < 100){
            critico++;
        }
    }
    return critico; 
}

function porcentajeEnvios() {
    if (envios.length === 0) return "No hay datos";

    let total = 0; 
    let resultadoFinal = "";

    for(let i = 0; i < envios.length; i++){
        total += envios[i];
    }

    for(let i = 0; i < zonas.length; i++){
        let porcentaje = (envios[i] / total) * 100;
        resultadoFinal += `${zonas[i]}: ${porcentaje.toFixed(2)}%\n`;
    }
    
    return resultadoFinal; 
}