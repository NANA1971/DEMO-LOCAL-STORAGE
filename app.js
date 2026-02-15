

// guardar_localstorage();

obtener_localstorage();


function obtener_localstorage() {

    if(  localStorage.getItem(  "nombre" )){

        // se que existe el nombre de localStorage
        let nombre = localStorage.getItem(  "nombre" );
        let persona = JSON.parse(localStorage.getItem(  "persona"  ));


    console.log(  nombre  );
    console.log(  persona  );

    }else{
        console.log("No hay entradas en el local Storage");


}



function guardar_localstorage() {

    let persona = {
        nombre: "Diana",
        edad: 55,
        correo: "nana.ortega71@gmail.com",
        coords: {
            lat: 10,
            lng: -10,
        }
    };

    let nombre = "Veronica";


    localStorage.setItem( "nombre", nombre  );
    localStorage.setItem( "persona",  JSON.stringify(  persona ) );

    }
}