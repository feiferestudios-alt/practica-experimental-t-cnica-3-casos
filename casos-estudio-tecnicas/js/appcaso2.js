const btn_numero_citas = document.getElementById('id-btn-numero-citas');
const txt_numero_citas = document.getElementById('id-txt-numero-citas');
const btn_promedio = document.getElementById('id-btn-promedio');
const txt_promedio = document.getElementById('id-txt-promedio');
const btn_critico = document.getElementById('id-btn-critico');
const txt_critico = document.getElementById('id-txt-critico');
const btn_porcentaje = document.getElementById('id-btn-porcentaje');
const txt_porcentaje = document.getElementById('id-txt-porcentaje');

const btn_cargar_ejemplo = document.getElementById('id-btn-cargar-ejemplo');
const select_ejemplo = document.getElementById('id-select-ejemplo');

const bancoEspecialidades = ["Ortodoncia", "Periodoncia", "Endodoncia", "Estética", "Implantes", "Urgencias", "Limpieza"];

let especialidades = [];
let numerodecitas = [];

inicializarDatos();


btn_cargar_ejemplo.addEventListener('click', function(e) {
    inicializarDatos();
    txt_numero_citas.value = "¡Datos cargados! Haz clic en los botones para calcular.";
});

btn_numero_citas.addEventListener('click', function(e){
    txt_numero_citas.value = numerodecitas.join(', ');
});

btn_promedio.addEventListener('click', function(e){
    txt_promedio.value = promediocitas();
});

btn_critico.addEventListener('click', function(e){
    txt_critico.value = citascriticas();
});

btn_porcentaje.addEventListener('click', function(e){
    txt_porcentaje.value = porcentajedecitas();
});



function inicializarDatos() {
    const dimension = parseInt(select_ejemplo.value);
    
    especialidades = bancoEspecialidades.slice(0, dimension);
    
    numerodecitas = [];
    
    cargarcitas();
    
    txt_promedio.value = "";
    txt_critico.value = "";
    txt_porcentaje.value = "";
}

function cargarcitas(){
  for (let i = 0; i < especialidades.length; i++){
    numerodecitas[i] = Math.floor(Math.random() * 1000);
  }
  return numerodecitas;
}

function promediocitas() {
  if (numerodecitas.length === 0) return 0;
  
  let total = 0;
  for (let i = 0; i < numerodecitas.length; i++) {
    total += numerodecitas[i];
  }
  
  let prom = total / numerodecitas.length;
  return prom.toFixed(2);
}

function citascriticas(){
  let critico = 0;
  for(let i = 0; i < numerodecitas.length; i++){
    if(numerodecitas[i] < 100){
        critico++;
    }
  }
  return critico;
}

function porcentajedecitas(){
  if (numerodecitas.length === 0) return "No hay datos";

  let total = 0;
  let resultadoFinal = "";

  for(let i = 0; i < numerodecitas.length; i++){
      total += numerodecitas[i];
  }

  for(let i = 0; i < especialidades.length; i++){
      let porcentaje = (numerodecitas[i] / total) * 100;
      resultadoFinal += `${especialidades[i]}: ${porcentaje.toFixed(2)}%\n`;
  }
  
  return resultadoFinal; 
}