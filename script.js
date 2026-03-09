let abrir = document.getElementById("abrir");
let fechar = document.getElementById("fechar");
let modal = document.getElementById("fundoModal");
abrir.onclick = function(){
   modal.style.display = "flex";
}
fechar.onclick = function(){
   modal.style.display = "none";
}