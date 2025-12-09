export default function Nav() {
    return(
        <header>
            <nav className="navbar navbar-expand-lg navbar-dark bg-black py-3">
                <div className="container">
                    <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#menuNavegacion">
                        <span className="navbar-toggler-icon"></span>
                    </button>
                    <div className="collapse navbar-collapse" id="menuNavegacion">
                        <ul className="navbar-nav ms-auto mb-2 mb-lg-0 gap-4">
                            <li className="nav-item"><a className="nav-link text-light" href="index.html">HOME</a></li>
                            <li className="nav-item"><a className="nav-link text-light" href="project.html">PROYECTOS</a></li>
                            <li className="nav-item"><a className="nav-link text-light" href="newsletter.html">NEWSLETTER</a></li>
                            <li className="nav-item"><a className="nav-link text-light" href="contact.html">CONTACTO</a></li>
                        </ul>
                    </div>
                </div>
            </nav>
        </header>
    )
}