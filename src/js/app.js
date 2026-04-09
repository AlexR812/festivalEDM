document.addEventListener("DOMContentLoaded", function () {
    navegacionFija();
    crearGaleria();
    resaltarScroll();
    scrollNav();
})

function resaltarScroll() {
    document.addEventListener("scroll", function() {
        const sections = document.querySelectorAll("section");
        const navLinks = document.querySelectorAll(".navegacion-principal a")

        let actual = "";
        sections.forEach( section => {
         
            const sectionTop = section.offsetTop;
            const sectionHeigth = section.clientHeight;

            if(window.scrollY >= (sectionTop - sectionHeigth / 3)) {
                actual = section.id;
            }   
        })

        navLinks.forEach(link => {
            link.classList.remove("active");
            if(link.getAttribute("href") === "#" + actual) {
                link.classList.add("active");
            }
        })
    })
}

function navegacionFija() {
    const header = document.querySelector(".header");
    const sobreFestival = document.querySelector(".sobre-festival");

    document.addEventListener("scroll", function () {
        if(sobreFestival.getBoundingClientRect().bottom < 1) {
            header.classList.add("navegacion-fija");
        } else {
            header.classList.remove("navegacion-fija");
        }
    })


}

function crearGaleria() {
    const galeria = document.querySelector(".galeria-imagenes");

    for (let i = 1; i <= 12; i++) {

        const imagen = document.createElement("PICTURE");
        imagen.innerHTML = `
        <source srcset="build/img/gallery/thumb/${i}.avif" type="image/avif">
        <source srcset="build/img/gallery/thumb/${i}.webp" type="image/webp">
        <img loading="lazy" width="200" height="300" src="build/img/gallery/thumb/${i}.jpg" alt="imagen galeria">`;
        
        //Event Handler
        imagen.onclick = function () {
            mostrarImagen(i);
        }

        galeria.appendChild(imagen);
    }
}

function mostrarImagen(i) {
    const modal = document.createElement("DIV");
    modal.classList.add("modal");

    modal.onclick = cerrarModal;

    const botonCerrarModal = document.createElement("BUTTON");
    botonCerrarModal.textContent = "X"
    botonCerrarModal.classList.add("btn-cerrar");
    
    const imagen = document.createElement("PICTURE");
    imagen.innerHTML = `
    <source srcset="build/img/gallery/grande/${i}.avif" type="image/avif">
    <source srcset="build/img/gallery/grande/${i}.webp" type="image/webp">
    <img loading="lazy" width="200" height="300" src="build/img/gallery/grande/${i}.jpg" alt="imagen galeria">
`;
    modal.appendChild(imagen);
    modal.appendChild(botonCerrarModal)
    
    const body = document.querySelector("body");
    body.classList.add("overflow-hidden")
    body.appendChild(modal);

}

function cerrarModal() {
    const modal = document.querySelector(".modal");
    modal.classList.add("fade-out")
    
    setTimeout(() => {
        modal?.remove();

        const body = document.querySelector("body");
        body.classList.remove("overflow-hidden")   
    }, 500);
}

function scrollNav() {
    const navLinks = document.querySelectorAll(".navegacion-principal a");

    navLinks.forEach(link => {
        link.addEventListener("click", e => {
            e.preventDefault();
            const sectionScroll = e.target.getAttribute("href");
            const section = document.querySelector(sectionScroll);

            section.scrollIntoView({behavior: "smooth"})
        })
    })
}