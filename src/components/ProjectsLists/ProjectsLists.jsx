import { useContext, useEffect, useState } from 'react'

// ASSETS - CSS E ÍCONES
import './ProjectsLists.css'
import LikeFilled from '../../assets/like-filled.svg'
import LikeOutline from '../../assets/like-outline.svg'
import LoadingSpinner from '../../assets/loading-spinner.gif'

// IMPORTAÇÃO DAS IMAGENS LOCAIS
import img1 from '../../assets/projects/projeto1.jpg'
import img2 from '../../assets/projects/projeto2.jpg'
import img3 from '../../assets/projects/projeto3.jpg'
import img4 from '../../assets/projects/projeto4.jpg'
import img5 from '../../assets/projects/projeto5.jpg'
import img6 from '../../assets/projects/projeto6.jpg'
import img7 from '../../assets/projects/projeto7.jpg'
import img8 from '../../assets/projects/projeto8.jpg'

// COMPONENTS
import Button from '../../components/Button/Button'

// CONTEXTS
import { AppContext } from '../../contexts/AppContext'

// SERVICES
import { getApiData } from '../../services/apiServices'

const ProjectsLists = () => {
    const appContext = useContext(AppContext)
    const [projects, setProject] = useState()
    const [favProjects, setFavProject] = useState([])

    // Atalho para os textos do idioma atual
    const currentTexts = appContext.languages[appContext.language].projects;

    // Busca de dados da API ou Fallback Local
    useEffect(() => {
        const fetchData = async () => {
            try {
                // Reinicia o estado para mostrar o loading ao trocar de idioma
                setProject(null); 
                
                // Atraso artificial de 5 segundos para experiência de marca
                await new Promise(resolve => setTimeout(resolve, 5000));

                const projectsData = await getApiData("projects");
                
                if (projectsData && projectsData.length > 0) {
                    setProject(projectsData);
                } else {
                    throw new Error("Dados da API vazios");
                }
            } catch (err) {
                console.error("API offline. Carregando portfólio local sincronizado.");
                
                // FALLBACK: Usa as chaves do AppContext para permitir tradução
                setProject([
                    { id: 1, title: currentTexts.project1Title, subtitle: currentTexts.project1Subtitle, thumb: img1 },
                    { id: 2, title: currentTexts.project2Title, subtitle: currentTexts.project2Subtitle, thumb: img2 },
                    { id: 3, title: currentTexts.project3Title, subtitle: currentTexts.project3Subtitle, thumb: img3 },
                    { id: 4, title: currentTexts.project4Title, subtitle: currentTexts.project4Subtitle, thumb: img4 },
                    { id: 5, title: currentTexts.project5Title, subtitle: currentTexts.project5Subtitle, thumb: img5 },
                    { id: 6, title: currentTexts.project6Title, subtitle: currentTexts.project6Subtitle, thumb: img6 },
                    { id: 7, title: currentTexts.project7Title, subtitle: currentTexts.project7Subtitle, thumb: img7 },
                    { id: 8, title: currentTexts.project8Title, subtitle: currentTexts.project8Subtitle, thumb: img8 }
                ]);
            }
        };

        fetchData();
    }, [appContext.language]); // Atualiza a lista sempre que o idioma mudar

    // Carregar favoritos do sessionStorage
    useEffect(() => {
        const savedFavProjects = JSON.parse(sessionStorage.getItem('favProjects'))
        if (savedFavProjects) {
            setFavProject(savedFavProjects)
        }
    }, [])

    // Lógica para favoritar/desfavoritar
    const handleFavProjects = (id) => {
        setFavProject((prevFavProjects) => {
            let updatedFavs;
            if (prevFavProjects.includes(id)) {
                updatedFavs = prevFavProjects.filter((projectId) => projectId !== id)
            } else {
                updatedFavs = [...prevFavProjects, id]
            }
            sessionStorage.setItem('favProjects', JSON.stringify(updatedFavs))
            return updatedFavs
        })
    }

    return (
        <div className="projects-section">
            <div className="projects-hero">
                <h2>{currentTexts.title}</h2>
                <p className="grey-1-color">{currentTexts.subtitle}</p>
            </div>

            {projects ? (
                <div className="projects-grid">
                    {projects.map((project) => (
                        <div
                            className="project-card d-flex jc-center al-center fd-column"
                            key={project.id}
                        >
                            <div
                                className="thumb tertiary-background"
                                style={{ 
                                    backgroundImage: `url(${project.thumb})`,
                                    backgroundSize: 'cover',
                                    backgroundPosition: 'center'
                                }}
                            ></div>
                            <h3>{project.title}</h3>
                            <p className="grey-1-color">{project.subtitle}</p>
                            <Button
                                buttonStyle="unstyled"
                                onClick={() => handleFavProjects(project.id)}
                            >
                                <img
                                    src={favProjects.includes(project.id) ? LikeFilled : LikeOutline}
                                    alt="Like"
                                    height="20px"
                                />
                            </Button>
                        </div>
                    ))}
                </div>
            ) : (
                <div className="d-flex jc-center al-center fd-column" style={{ minHeight: '300px' }}>
                    <img src={LoadingSpinner} alt="Loading" height="40px" />
                    <p style={{ marginTop: '20px', color: '#333', fontSize: '1.1rem', fontWeight: '300', fontStyle: 'italic' }}>
                        {currentTexts.loading}
                    </p>
                </div>
            )}
        </div>
    )
}

export default ProjectsLists