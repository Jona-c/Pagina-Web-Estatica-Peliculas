const URL = 'https://matiassctt.com/panel/api/entradas';
const APIKEY = '26e631c2ab4dbd59c9a8a988e1575bbf';

var containerbanner = document.querySelector(".container");
var select = document.querySelector("select");
var nombre = document.querySelector(".nombre");
var descripcion = document.querySelector(".descripcion");

var crearButton = document.querySelector(".crear");
var actualizarButton = document.querySelector(".actualizar");

listarTabla();
crearButton.addEventListener("click", crear);
actualizarButton.addEventListener("click", actualizar);

function listarTabla() {
	const myHeaders = getHeaders();

	const requestOptions = {
	method: "GET",
	headers: myHeaders,
	};

	fetch(URL, requestOptions)
	.then((response) => response.json())
	.then((result) => {
		result.results.forEach((entrada) => {
            console.log(entrada);
			containerbanner.innerHTML += `
				<article class="banner">
					<div>
                        <img src="https://matiassctt.com${entrada.path}">
                    </div>
                    <div>
                        <p class="titulo">${entrada.nombre_es}</p>
                        <div class="descripcion">${entrada.descripcion_es}</div>
                    </div>
				</article>
	`;

	select.innerHTML += `
		<option>${entrada.id}</option>
		`;

})
	})
	.catch((error) => console.error(error));
}

function get() {

}

function crear() {
	var valueNombre = nombre.value;
	var valueDescripcion = descripcion.value;

	const myHeaders = getHeaders();

const raw = JSON.stringify({
	"nombre": valueNombre,
	"descripcion": valueDescripcion
});

const requestOptions = {
	method: "POST",
	headers: myHeaders,
	body: raw
};

fetch(URL, requestOptions)
	.then((response) => response.json())
	.then((result) => {
	location.reload();
})
	.catch((error) => console.error(error));
}

function actualizar() {
	var valueNombre = nombre.value;
	var valueDescripcion = descripcion.value;
	var id = select.value;

	const myHeaders = getHeaders();

const raw = JSON.stringify({
	"nombre": valueNombre,
	"descripcion": valueDescripcion
});

const requestOptions = {
	method: "PUT",
	headers: myHeaders,
	body: raw
};

fetch(URL+"/"+id, requestOptions)
	.then((response) => response.json())
	.then((result) => {
		location.reload();
})
	.catch((error) => console.error(error));
}

function eliminar(id) {
	const myHeaders = getHeaders();

const requestOptions = {
	method: "DELETE",
	headers: myHeaders
};

fetch(URL+"/"+id, requestOptions)
	.then((response) => response.json())
	.then((result) => {
	location.reload();
})
	.catch((error) => console.error(error));
}

function getHeaders() {
	const myHeaders = new Headers();
	myHeaders.append("Authorization", APIKEY);
	myHeaders.append("Content-Type", "application/json");
	return myHeaders;	
}