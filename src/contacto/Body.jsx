import { useState } from 'react';

export default function Body() {
    let [nombre, setNombre] = useState("");
    let [email, setEmail] = useState(false);
    let [contenidoEmail, setContenidoEmail] = useState("");
    let [titulo, setTitulo] = useState("");
    let [mensaje, setMensaje] = useState("");

    function handlerClick() {
        if (email && titulo !== "" && mensaje !=="" && nombre !== "") {
            alert(`Gracias ${nombre}, nos pondremos en contacto contigo`);

            setEmail(false);
            setTitulo("");
            setMensaje("");
            setNombre("");
            setContenidoEmail("");
        }
    }

  function handleNombre(e){
    setNombre(e.target.value);
  }

function handlerEmail(e) {
    const valor = e.target.value;
    setContenidoEmail(valor);

    let verificar = false;

    if (valor.includes("@")) {
        const partes = valor.split("@");
        if (partes[1] && partes[1].includes(".")) {
            verificar = true;
        }
    }

    setEmail(verificar);
}

    function handleTitulo(e) {
        setTitulo(e.target.value);
    }

    function handleMensaje(e) {
        setMensaje(e.target.value);
    }

    return (
        <section className="py-5 mt-5">
            <div className="container mt-4">
                <div className="row justify-content-center">
                    <div className="col-lg-6 mb-5">
                        <h2 className="fw-bold display-5">Ponte en contacto</h2>
                        <p className="text-muted mt-3">
                            Puedes contactar conmigo a través de este formulario que encontrarás a continuación.
                        </p>
                        <form className="mt-4" onSubmit={(e) => e.preventDefault()}>
                            <div className="row g-3">
                                <div className="col-md-6">
                                    <input type="text" className="form-control contact-input" placeholder="Nombre" required value={nombre} onChange={handleNombre}/>
                                </div>
                                <div className="col-md-6">
                                    <input type="email" className="form-control contact-input" placeholder="Correo electrónico" required value={contenidoEmail} onChange={handlerEmail}/>
                                </div>
                            </div>
                            <div className="mt-3">
                                <input type="text" className="form-control contact-input" placeholder="Título" required value={titulo} onChange={handleTitulo}/>
                            </div>
                            <div className="mt-3">
                                <textarea rows="5" className="form-control contact-input" placeholder="Comentario" required value={mensaje} onChange={handleMensaje}></textarea>
                            </div>
                            <button type="submit" className="btn btn-primary mt-4" onClick={handlerClick}>
                                Enviar Mensaje
                            </button>
                        </form>
                    </div>
                </div>
            </div>
        </section>
    )
}