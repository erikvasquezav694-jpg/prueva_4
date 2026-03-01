let fotoBase64 = "";

document.getElementById("foto").addEventListener("change", function(e){
    const reader = new FileReader();
    reader.onload = function(){
        fotoBase64 = reader.result;
        document.getElementById("previewFoto").src = fotoBase64;
    }
    reader.readAsDataURL(e.target.files[0]);
});

function agregarExperiencia(){
    const div = document.createElement("div");
    div.innerHTML = `
        <input type="text" placeholder="Empresa">
        <input type="text" placeholder="Cargo">
        <textarea placeholder="Descripción"></textarea>
    `;
    document.getElementById("experiencias").appendChild(div);
}

function generarPDF(){

    const nombre = document.getElementById("nombre").value;
    const apellido = document.getElementById("apellido").value;
    const direccion = document.getElementById("direccion").value;
    const pais = document.getElementById("pais").selectedOptions[0].text;
    const telefono = document.getElementById("telefono").value;
    const email = document.getElementById("email").value;
    const perfil = document.getElementById("perfil").value;
    const formacion = document.getElementById("formacion").value;
    const habilidadesTecnicas = document.getElementById("habilidadesTecnicas").value;
    const habilidadesBlandas = document.getElementById("habilidadesBlandas").value;
    const idiomas = document.getElementById("idiomas").value;
    const fuente = document.getElementById("fuente").value;
    const tamano = document.getElementById("tamanoLetra").value;

    let experienciasHTML = "";
    const experiencias = document.querySelectorAll("#experiencias div");
    experiencias.forEach(exp=>{
        const inputs = exp.querySelectorAll("input, textarea");
        experienciasHTML += `
            <p><strong>${inputs[0].value}</strong><br>
            ${inputs[1].value}<br>
            ${inputs[2].value}</p>
        `;
    });

    const contenido = `
        <div class="cv-layout" style="font-family:${fuente}; font-size:${tamano}px">
            <div>
                <h2>${nombre} ${apellido}</h2>
                <p>${direccion}</p>
                <p>${pais} ${telefono}</p>
                <p>${email}</p>

                <h3>Perfil Profesional</h3>
                <p>${perfil}</p>

                <h3>Experiencia Laboral</h3>
                ${experienciasHTML}

                <h3>Formación Académica</h3>
                <p>${formacion}</p>

                <h3>Habilidades Técnicas</h3>
                <p>${habilidadesTecnicas}</p>

                <h3>Habilidades Blandas</h3>
                <p>${habilidadesBlandas}</p>

                <h3>Idiomas</h3>
                <p>${idiomas}</p>
            </div>

            <div class="cv-foto">
                ${fotoBase64 ? `<img src="${fotoBase64}">` : ""}
            </div>
        </div>
    `;

    const element = document.createElement("div");
    element.innerHTML = contenido;

    html2pdf().from(element).save("Curriculum.pdf");
}