const h2 = document.querySelector('h2'); 
const button = document.querySelector('button'); 
let cookie = 1; 

button.addEventListener('click', function() { 
  h2.textContent = 'You won ' + cookie; 
  cookie = cookie + 1; 
});
