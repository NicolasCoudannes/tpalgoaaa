const opciones = document.querySelectorAll('.opcion');
let indice = 0;

function actualizarSeleccion() {
  opciones.forEach(op => op.classList.remove('seleccionada'));
  opciones[indice].classList.add('seleccionada');
}

document.addEventListener('keydown', (e) => {
 
  if (e.key === 's' || e.key === 'ArrowDown') {
    indice = (indice + 1) % opciones.length;
    actualizarSeleccion();
  }

  
  if (e.key === 'w' || e.key === 'ArrowUp') {
    indice = (indice - 1 + opciones.length) % opciones.length;
    actualizarSeleccion();
  }

  
  if (e.key === 'a' || e.key === 'Enter') {
    const seleccion = opciones[indice].querySelector('img').alt;
    console.log('Seleccionaste:', seleccion);
   
  }

  
  if (e.key === 'd') {
    console.log('Botón D (Círculo) presionado');
    
  }
});
