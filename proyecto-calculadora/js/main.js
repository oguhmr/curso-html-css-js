const botones = document.querySelectorAll('button');

//Obtener el valor del campo input
const campoEntrada = document.getElementById('resultado');

for(let i=0; i<botones.length; i++){
    botones[i].addEventListener('click',() => {
        const valorBoton = botones[i].textContent;
    
    //Validaciones
    if(valorBoton === 'C'){
        borrarResultado();
    }else if(valorBoton === '='){
        calcularResultado();
    }else{
        anexarValor(valorBoton);
    }


    })
}

function borrarResultado(){
    campoEntrada.value = '';
}

function anexarValor(valor){
    campoEntrada.value += valor;
}

function calcularResultado(){
    try{
        //La funcion eval evalua una cadena de texto como si fuera código JavaScript
        campoEntrada.value = eval(campoEntrada.value);
    }catch(error){
        campoEntrada.value = 'Error';
    }
}