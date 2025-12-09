import { useState, useEffect } from 'react';
import { newsletter } from "../../public/data/data.js";

export default function Body() {

    const [email, setEmail] = useState(false);
    let [contenidoEmail, setContenidoEmail] = useState("");
    const [mostrar, setMostrar] = useState(false);

    useEffect(() => {
        if (mostrar) {
            alert(`Gracias por suscribirte`);
            setTimeout(() => {
                setMostrar(false);
                setContenidoEmail("");
                setEmail(false);
            }, 0);
        }
    }, [mostrar]);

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


    function handlerClick() {
        if (email) {
            setMostrar(true);
        }
    }

    return(
        <>
            <section className="hero text-center">
                <div className="container">
                    <h1 className="fw-bold display-5">Únete a mi Newsletter</h1>
                    <p className="lead mb-4">Recibe actualizaciones exclusivas de mis proyectos, consejos de diseño y desarrollo web directamente en tu correo.</p>

                    <form className="row g-2 justify-content-center mt-4" onSubmit={(e) => e.preventDefault()}>
                        <div className="col-md-4 col-sm-6">
                            <input type="email" className="form-control form-control-lg" placeholder="Tu correo electrónico" onChange={handlerEmail} value={contenidoEmail} required/>
                        </div>
                        <div className="col-auto">
                            <button type="submit" className="btn btn-light btn-lg" onClick={handlerClick}>Suscribirse</button>
                        </div>
                    </form>
                </div>
            </section>

            <section className="py-5">
                <div className="container">
                    <h2 className="text-center mb-5">¿Por qué suscribirse?</h2>
                    <div className="row g-4">

                        {newsletter.map(newsletter => (
                            <div className="col-md-4" key={newsletter.id}>
                                <div className="card h-100 text-center border-1 p-4">
                                    <div className="feature-icon mb-3">{newsletter.icon}</div>
                                    <h5 className="card-title mb-2 fw-bold">{newsletter.title}</h5>
                                    <p className="card-text">{newsletter.desc}</p>
                                </div>
                            </div>
                        ))}

                    </div>
                </div>
            </section>
        </>
    )
}