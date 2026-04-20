document.getElementById('encuestaForm').addEventListener('submit', async (e) => {
    e.preventDefault();

    const formData = {
        nombre: document.getElementById('nombre').value,
        edad: parseInt(document.getElementById('edad').value),
        programa: document.getElementById('programa').value,
        tipoUsuario: document.querySelector('input[name="tipoUsuario"]:checked').value,
        genero: document.getElementById('genero').value
    };

    const mensajeDiv = document.getElementById('mensaje');

    try {
        const response = await fetch('/api/guardar', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(formData)
        });

        const result = await response.json();

        if (response.ok) {
            mensajeDiv.textContent = '✅ ¡Encuesta enviada correctamente!';
            mensajeDiv.className = 'mensaje exito';
            document.getElementById('encuestaForm').reset();
        } else {
            throw new Error(result.mensaje || 'Error desconocido');
        }
    } catch (error) {
        mensajeDiv.textContent = '❌ Error: ' + error.message;
        mensajeDiv.className = 'mensaje error';
    }
});