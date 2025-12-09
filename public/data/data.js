export const projects = [
    {
        "id":1,
        "title":"Gestión de datos con PHP POO",
        "desc":"Aplicación en PHP con POO para gestionar una base de datos, permitiendo crear, leer, actualizar y eliminar registros de manera organizada y eficiente.",
        "img":"php.webp",
        "contiene": {
            "boostrap": true,
            "php": true,
            "html": true,
            "javascript": false,
            "aframe": false
        },
        "projectURL": ""
    },
    {
        "id":2,
        "title":"Caza de aves en RV con A-Frame",
        "desc":"Juego interactivo en realidad virtual creado con A-Frame, donde el usuario puede apuntar y “cazar” aves en un entorno 3D, con temporizador, puntuación y registro de récords.",
        "img":"rv.png",
        "contiene": {
            "boostrap": false,
            "php": false,
            "html": true,
            "javascript": true,
            "aframe": true
        },
        "projectURL": "https://pruebarvcm3.netlify.app/"
    },  
    {
        "id":3,
        "title":"Instalación de Roundcube Webmail",
        "desc":"Proceso para desplegar un servidor de mensajería completo, configurando DNS, Postfix, Dovecot y otros servicios necesarios, para finalmente implementar Roundcube como interfaz web y realizar las comprobaciones del sistema de correo.",
        "img":"roundcube.webp",
        "contiene": {
            "boostrap": false,
            "php": true,
            "html": true,
            "javascript": true,
            "aframe": false
        },
        "projectURL": ""
    }  
];

export const newsletter = [
    {
        "id":1,
        "icon": "📚",
        "title": "Mi proceso de aprendizaje",
        "desc": "Comparto mis avances reales, lo que voy aprendiendo y cómo lo aplico en diseño y desarrollo web."
    },
    {
        "id":2,
        "icon": "🧪",
        "title": "Proyectos y experimentos",
        "desc": "Te muestro pequeños proyectos, pruebas y experimentos que voy construyendo mientras mejoro mis habilidades."
    },
    {
        "id":3,
        "icon": "🚀",
        "title": "Nuevos Proyectos",
        "desc": "Sé el primero en conocer mis lanzamientos y trabajos recientes."
    }
];