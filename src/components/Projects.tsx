import '../styles/components/_buttons.scss';
import '../styles/components/_projects.scss';
import projects1 from '../assets/illustrations/projects-1.webp';
import projects2 from '../assets/illustrations/projects-2.webp';
import projects3 from '../assets/illustrations/projects-3.webp';

const Projects = () => {
    return (
        <section className="projects" id="projects">
            <div className="container projects__container">

                <h2 className="projects__title">Selected Projects</h2>

                <div className="projects__container-cards">
                    <a href="#" className="projects__card">
                        <img src={projects1} alt="" className="projects__card-img" />

                        <div className="projects__card-content">
                            <h3 className="projects__card-content-title">Travel Log</h3>
                            <p className="projects__card-content-text">A personal travel journal web app built with React.</p>

                            <div className="projects__pill-container">
                                <span className="pill">React</span>
                                <span className="pill">TypeScript</span>
                                <span className="pill">CSS</span>
                            </div>
                        </div>
                    </a>

                    <a href="#" className="projects__card">
                        <img src={projects2} alt="" className="projects__card-img" />

                        <div className="projects__card-content">
                            <h3 className="projects__card-content-title">Travel Log</h3>
                            <p className="projects__card-content-text">A personal travel journal web app built with React.</p>

                            <div className="projects__pill-container">
                                <span className="pill">React</span>
                                <span className="pill">TypeScript</span>
                                <span className="pill">CSS</span>
                            </div>
                        </div>
                    </a>

                    <a href="#" className="projects__card">
                        <img src={projects3} alt="" className="projects__card-img" />

                        <div className="projects__card-content">
                            <h3 className="projects__card-content-title">Travel Log</h3>
                            <p className="projects__card-content-text">A personal travel journal web app built with React.</p>

                            <div className="projects__pill-container">
                                <span className="pill">React</span>
                                <span className="pill">TypeScript</span>
                                <span className="pill">CSS</span>
                            </div>
                        </div>
                    </a>
                </div>
            </div>
        </section>
    );
};

export default Projects;
