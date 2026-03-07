import { createContext, useState, useEffect } from "react"
import { getApiData } from "../services/apiServices"

export const AppContext = createContext()

const defaultLanguages = {
  br: {
    menu: {
      home: "Início",
      about: "O Escritório",
      projects: "Portfólio",
      contact: "Contato"
    },
    hero: {
      title: "Transformando espaços em experiências",
      subtitle: "Arquitetura residencial e design de interiores com foco em bem-estar e sofisticação.",
      cta: "Conheça nossos projetos"
    },
    about: {
      title: "Sobre o Escritório",
      p1: "Acreditamos que cada ambiente conta uma história única e pessoal.",
      p2: "Com anos de experiência no mercado de alto padrão, unimos estética, técnica e funcionalidade para criar projetos personalizados.",
      p3: "Nossa missão é materializar o sonho de morar bem, respeitando a identidade e a rotina de cada cliente."
    },
    projects: {
      title: "Projetos Selecionados",
      subtitle: "Explore nossa curadoria de interiores, reformas e projetos arquitetônicos exclusivos.",
      loading: "A preparar portfólio de luxo...",
      project1Title: "Living Serenity",
      project1Subtitle: "Design clássico contemporâneo com paleta em tons de azul, simetria e arte abstrata.",
      project2Title: "Casa DNA",
      project2Subtitle: "Arquitetura de alto padrão com integração total e uso de materiais naturais como madeira e metal.",
      project3Title: "Cozinha Gourmet",
      project3Subtitle: "Espaço funcional com bancadas em pedra, eletrodomésticos de ponta e marcenaria clean.",
      project4Title: "Refúgio Contemporâneo",
      project4Subtitle: "Sala de estar ampla com pé-direito alto, mobiliário em couro e iluminação cênica.",
      project5Title: "Living Concept",
      project5Subtitle: "Conceito aberto integrando sala de jantar e estar sob um teto inclinado acolhedor.",
      project6Title: "Corporate Hub",
      project6Subtitle: "Escritório moderno com divisórias em vidro, copa integrada e estética industrial suave.",
      project7Title: "Banheiro Retro Vintage",
      project7Subtitle: "Charme retrô com piso xadrez, marcenaria branca e toques botânicos.",
      project8Title: "Sala de Banho Moderna",
      project8Subtitle: "Luxo minimalista com metais black matte, banheira de imersão e box de vidro."
    },
    contact: {
      title: "Vamos projetar juntos?",
      pl1: "Seu nome completo",
      pl2: "Seu melhor e-mail",
      pl3: "Conte-nos sobre o seu projeto...",
      successMsg: "Solicitação enviada! Entraremos em contato em breve."
    },
    general: {
      footerLogoText: "Design que inspira. Arquitetura que acolhe.",
      pages: "Navegação",
      contact: "Endereço & Contato",
      send: "Solicitar Orçamento",
      error: "Desculpe, houve um erro. Tente novamente."
    }
  },
  en: {
    menu: {
      home: "Home",
      about: "The Studio",
      projects: "Portfolio",
      contact: "Contact"
    },
    hero: {
      title: "Transforming spaces into experiences",
      subtitle: "Residential architecture and interior design focusing on well-being and sophistication.",
      cta: "View our projects"
    },
    about: {
      title: "About the Studio",
      p1: "We believe that every environment tells a unique and personal story.",
      p2: "With years of experience in the high-end market, we blend aesthetics, technique, and functionality to create custom projects.",
      p3: "Our mission is to bring the dream of living well to life, respecting each client's identity and routine."
    },
    projects: {
      title: "Selected Projects",
      subtitle: "Explore our curated portfolio of exclusive interior design and architectural projects.",
      loading: "Preparing luxury portfolio...",
      project1Title: "Living Serenity",
      project1Subtitle: "Contemporary classic design featuring a blue-toned palette, symmetry, and abstract art.",
      project2Title: "DNA House",
      project2Subtitle: "High-end architecture with seamless integration and the use of natural materials like wood and metal.",
      project3Title: "Gourmet Kitchen",
      project3Subtitle: "Functional space with stone countertops, top-tier appliances, and clean cabinetry.",
      project4Title: "Contemporary Retreat",
      project4Subtitle: "Spacious living room with high ceilings, leather furniture, and accent lighting.",
      project5Title: "Living Concept",
      project5Subtitle: "Open-plan concept integrating dining and living areas under a cozy vaulted ceiling.",
      project6Title: "Corporate Hub",
      project6Subtitle: "Modern office with glass partitions, an integrated pantry, and a soft industrial aesthetic.",
      project7Title: "Vintage Retro Bathroom",
      project7Subtitle: "Retro charm with checkered flooring, white cabinetry, and botanical touches.",
      project8Title: "Modern Bath Retreat",
      project8Subtitle: "Minimalist luxury with black matte fixtures, a soaking tub, and a glass shower enclosure."
    },
    contact: {
      title: "Ready to start your project?",
      pl1: "Your full name",
      pl2: "Your best email",
      pl3: "Tell us about your project...",
      successMsg: "Request sent! We will get in touch soon."
    },
    general: {
      footerLogoText: "Design that inspires. Architecture that welcomes.",
      pages: "Navigation",
      contact: "Address & Contact",
      send: "Request a Quote",
      error: "Sorry, an error occurred. Please try again."
    }
  }
}


export const AppProvider = ({ children }) => {
  const savedLanguage = localStorage.getItem('lang')
  const [language, setLanguage] = useState(savedLanguage ?? 'br')
  const [languages, setLanguages] = useState(defaultLanguages)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchLanguages = async () => {
      try {
        const getTexts = await getApiData('webtext')
        // Se a API retornar dados válidos, ela sobrescreve o default
        if (getTexts && getTexts.br) {
          setLanguages(getTexts)
        }
      } catch (e) {
        console.error("API Indisponível. Usando dados locais de Arquitetura.", e)
        // Mantém o defaultLanguages definido no useState
      } finally {
        setLoading(false)
      }
    }
    fetchLanguages()
  }, [])

  useEffect(() => {
    localStorage.setItem('lang', language)
  }, [language])

  return (
    <AppContext.Provider value={{ languages, language, setLanguage, loading }}>
      {children}
    </AppContext.Provider>
  )
}