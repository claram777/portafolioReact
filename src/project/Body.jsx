import { projects } from '../../public/data/data.js';

export default function Body() {
    return(
        <>
            <section className="text-center pt-5">
                <h1 className="fw-bold display-5">Mis Proyectos</h1>
            </section>

            <section className="container pb-5 mt-5">
                <div className="row g-4">

                    {projects.map(project => (
                        <div className="col-md-6 col-lg-4" key={project.id}>
                            <div className="card project-card shadow-sm">
                                <img src={"src/img/" + project.img} className="project-img" alt=""/>
                                <div className="card-body">
                                    <h4 className="card-title fw-bold">{project.title}</h4>
                                    {project.contiene.boostrap?<span class="badge bg-primary badge-tech">Bootstrap</span>:""}
                                    {project.contiene.php?<span class="badge bg-warning text-dark badge-tech">PHP</span>:""}
                                    {project.contiene.html?<span class="badge bg-success badge-tech">HTML</span>:""}
                                    {project.contiene.javascript?<span class="badge bg-danger badge-tech">Javascript</span>:""}
                                    {project.contiene.aframe?<span class="badge bg-info text-dark badge-tech">A-Frame</span>:""}
                                    <p className="card-text mt-2">{project.desc}</p>
                                    <a href={project.projectURL} className="btn btn-primary btn-sm">Ver proyecto</a>
                                </div>
                            </div>
                        </div>
                    ) )}

                </div>

            </section>
        </>
    )
}