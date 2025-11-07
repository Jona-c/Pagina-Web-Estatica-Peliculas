
var preguntasvarias = document.querySelectorAll(".preguntas .preguntasfrecuentesvarias");

preguntasvarias.forEach(function(preguntasfrecuentesvarias){    
    preguntasfrecuentesvarias.addEventListener("click", function(){
        var preguntasfrecuentesvariasdescripcion = this.nextElementSibling;
        preguntasfrecuentesvariasdescripcion.classList.toggle("displayNone");
    });
});

var menuhamburguesa = document.querySelector(".icon-menu");
var menu = document.querySelector(".menu-responsive");

menuhamburguesa.addEventListener("click", function(){
    menu.classList.toggle("mostrar");
});




