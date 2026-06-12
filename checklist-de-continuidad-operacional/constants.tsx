import React from 'react';
import type { ChecklistSectionType } from './types';

const SecurityIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 mr-3 text-primary-light" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
    </svg>
);

const AutomationIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 mr-3 text-primary-light" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
    </svg>
);

const QaIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 mr-3 text-primary-light" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
    </svg>
);

const MonitoringIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 mr-3 text-primary-light" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
    </svg>
);

const DocsIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 mr-3 text-primary-light" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
    </svg>
);

const UxIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 mr-3 text-primary-light" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
    </svg>
);


export const CHECKLIST_DATA: ChecklistSectionType[] = [
    {
        id: 'seguridad',
        title: 'Seguridad y Cumplimiento Normativo',
        icon: <SecurityIcon />,
        description: 'Detalla los aspectos de seguridad que deben verificarse, enfatizando que la seguridad es una premisa en cada etapa del desarrollo.',
        categories: [
            {
                title: 'Ciclo de Vida de Desarrollo Seguro (S-SDLC)',
                items: [
                    { id: 's-sdlc-1', label: 'Aplicación de buenas prácticas S-SDLC', description: 'Confirmar la aplicación de buenas prácticas de seguridad a lo largo del S-SDLC para prevenir vulnerabilidades.', checked: false, rejected: false, notes: '' },
                    { id: 's-sdlc-2', label: 'Consideración temprana de incidentes', description: 'Asegurar que el equipo de desarrollo contempló posibles incidentes y controles de seguridad desde el inicio.', checked: false, rejected: false, notes: '' },
                    { id: 's-sdlc-3', label: 'Realización de modelado de amenazas', description: 'Verificar la realización de modelado de amenazas durante el diseño.', checked: false, rejected: false, notes: '' },
                    { id: 's-sdlc-4', label: 'Realización de pruebas de seguridad', description: 'Verificar la inclusión de pruebas de seguridad (SAST, DAST) en el ciclo.', checked: false, rejected: false, notes: '' },
                ]
            },
            {
                title: 'Análisis de Código Estático y Dinámico',
                items: [
                    { id: 'analisis-1', label: 'Uso de herramientas de escaneo de código', description: 'Validar el uso de herramientas de escaneo (SAST) para identificar vulnerabilidades en el código fuente.', checked: false, rejected: false, notes: '' },
                    { id: 'analisis-2', label: 'Realización de pruebas de penetración (Pentesting)', description: 'Verificar que expertos hayan realizado pruebas de penetración para detectar vulnerabilidades críticas.', checked: false, rejected: false, notes: '' },
                ]
            },
            {
                title: 'Capacitación y Concienciación del Personal',
                items: [
                    { id: 'capacitacion-1', label: 'Comprensión de prácticas de desarrollo seguro', description: 'Asegurar que todo el personal involucrado comprende y aplica prácticas de desarrollo seguro.', checked: false, rejected: false, notes: '' },
                    { id: 'capacitacion-2', label: 'Uso de plataformas de capacitación', description: 'Verificar si se utilizan plataformas (ej. Apolo de Delta Protect) para automatizar la capacitación.', checked: false, rejected: false, notes: '' },
                ]
            },
            {
                title: 'Revisión de Políticas y Cumplimiento Normativo',
                items: [
                    { id: 'politicas-1', label: 'Revisión de protocolos y políticas de ciberseguridad', description: 'Revisar políticas vigentes para determinar su efectividad e identificar debilidades.', checked: false, rejected: false, notes: '' },
                    { id: 'politicas-2', label: 'Realización de auditorías periódicas', description: 'Verificar que se realizan auditorías periódicas para asegurar el cumplimiento de estándares y regulaciones.', checked: false, rejected: false, notes: '' },
                    { id: 'politicas-3', label: 'Consideración de normas ISO 27001 e ISO 22301', description: 'Verificar la consideración de normas para la gestión de la continuidad del negocio.', checked: false, rejected: false, notes: '' },
                    { id: 'politicas-4', label: 'Cumplimiento de principios ENS', description: 'Asegurar el cumplimiento de principios del Esquema Nacional de Seguridad (acceso, integridad, disponibilidad, etc.).', checked: false, rejected: false, notes: '' },
                ]
            }
        ]
    },
    {
        id: 'automatizacion',
        title: 'Automatización y Despliegue Continuo',
        icon: <AutomationIcon />,
        description: 'Se centra en cómo la automatización mejora la agilidad, fiabilidad y reduce errores humanos.',
        categories: [
            {
                title: 'Integración Continua (CI)',
                items: [
                    { id: 'ci-1', label: 'Integración frecuente de código', description: 'Verificar que los desarrolladores integran el código fuente con frecuencia en un repositorio central.', checked: false, rejected: false, notes: '' },
                    { id: 'ci-2', label: 'Verificación automática por build y test', description: 'Confirmar que cada integración es verificada por un sistema que construye y prueba el código automáticamente.', checked: false, rejected: false, notes: '' },
                ]
            },
            {
                title: 'Despliegue Continuo (CD/DC)',
                items: [
                    { id: 'cd-1', label: 'Uso de herramientas de automatización de entrega', description: 'Asegurar la implementación de herramientas de automatización para agilizar la entrega del producto.', checked: false, rejected: false, notes: '' },
                    { id: 'cd-2', label: 'Proceso de despliegue completamente automático', description: 'El despliegue continuo debe empaquetar e implementar lo construido y testeado de forma automatizada.', checked: false, rejected: false, notes: '' },
                ]
            },
            {
                title: 'Infraestructura como Código (IaC)',
                items: [
                    { id: 'iac-1', label: 'Componentes de infraestructura tratados como software', description: 'Verificar que los componentes (servidores, BBDD, redes) son definidos y gestionados como código.', checked: false, rejected: false, notes: '' },
                    { id: 'iac-2', label: 'Capacidad de replicar entornos para Disaster Recovery', description: 'La IaC permite replicar entornos de forma exacta, útil para escenarios de Disaster Recovery.', checked: false, rejected: false, notes: '' },
                ]
            },
            {
                title: 'Estrategia de Implementación',
                items: [
                    { id: 'estrategia-1', label: 'Estrategia de despliegue para minimizar riesgos', description: 'Asegurarse de que se ha elegido una estrategia (Blue/Green, Canary) para minimizar riesgos.', checked: false, rejected: false, notes: '' },
                    { id: 'estrategia-2', label: 'Existencia de plan de reversión claro', description: 'Establecer disposiciones claras para la reversión (rollback) en caso de problemas.', checked: false, rejected: false, notes: '' },
                ]
            }
        ]
    },
    {
        id: 'calidad',
        title: 'Aseguramiento de Calidad y Pruebas',
        icon: <QaIcon />,
        description: 'Resalta la importancia de la calidad, especialmente cuando la automatización reduce el tiempo para pruebas.',
        categories: [
            {
                title: 'Pruebas Unitarias',
                items: [
                    { id: 'unit-1', label: 'Existencia y ejecución de pruebas unitarias', description: 'Verificar la existencia y ejecución de pruebas unitarias como parte de la verificación y construcción.', checked: false, rejected: false, notes: '' },
                    { id: 'unit-2', label: 'Automatización y medición de cobertura', description: 'Idealmente, las pruebas unitarias deben ser automatizadas y con cobertura medida.', checked: false, rejected: false, notes: '' },
                ]
            },
            {
                title: 'Pruebas Funcionales y de Aceptación (E2E)',
                items: [
                    { id: 'e2e-1', label: 'Ejecución de pruebas funcionales automatizadas', description: 'Confirmar que se realizan pruebas funcionales automatizadas para verificar el cumplimiento de especificaciones.', checked: false, rejected: false, notes: '' },
                    { id: 'e2e-2', label: 'Gestión de asincronía y tiempos de espera', description: 'Asegurar la gestión de asincronía en pruebas, especialmente con contenido dinámico.', checked: false, rejected: false, notes: '' },
                ]
            },
            {
                title: 'Pruebas No Funcionales',
                items: [
                    { id: 'non-func-1', label: 'Inclusión de pruebas de rendimiento, carga y estrés', description: 'Revisar la inclusión de pruebas de rendimiento, carga, estrés y capacidad.', checked: false, rejected: false, notes: '' },
                    { id: 'non-func-2', label: 'Integración de pruebas en el pipeline de despliegue', description: 'Estas pruebas deben ser automatizadas e integradas en el conducto de despliegue.', checked: false, rejected: false, notes: '' },
                    { id: 'non-func-3', label: 'Monitoreo de tiempo de respuesta y uso de recursos', description: 'Se debe monitorear el tiempo de respuesta y el uso de recursos durante las pruebas.', checked: false, rejected: false, notes: '' },
                ]
            },
            {
                title: 'Pruebas de Compatibilidad Web',
                items: [
                    { id: 'compat-1', label: 'Pruebas en navegadores y dispositivos más utilizados', description: 'Confirmar que se realizan pruebas de compatibilidad web en los navegadores y dispositivos más utilizados.', checked: false, rejected: false, notes: '' },
                ]
            },
            {
                title: 'Gestión de Datos de Prueba',
                items: [
                    { id: 'test-data-1', label: 'Sistema para generación y eliminación de datos de prueba', description: 'Verificar la existencia de un sistema para la gestión de datos de prueba, manteniendo entornos limpios.', checked: false, rejected: false, notes: '' },
                ]
            },
            {
                title: 'Revisiones de Código',
                items: [
                    { id: 'code-review-1', label: 'Realización de revisiones de código (Code Reviews)', description: 'Asegurar que se realizan revisiones de código para validar diseño, implementación y coherencia.', checked: false, rejected: false, notes: '' },
                ]
            }
        ]
    },
    {
        id: 'monitoreo',
        title: 'Monitoreo y Gestión de Incidencias',
        icon: <MonitoringIcon />,
        description: 'Destaca cómo el monitoreo constante permite conocer el estado de los sistemas y reaccionar ante desviaciones.',
        categories: [
            {
                title: 'Monitoreo de Rendimiento de Aplicaciones (APM)',
                items: [
                    { id: 'apm-1', label: 'Existencia de herramientas de monitoreo de DevOps (APM)', description: 'Verificar la existencia de herramientas de APM para observar la experiencia del usuario final y la infraestructura.', checked: false, rejected: false, notes: '' },
                    { id: 'apm-2', label: 'Capacidad de identificación rápida de datos de depuración', description: 'Las herramientas deben facilitar la identificación rápida de datos de depuración críticos.', checked: false, rejected: false, notes: '' },
                ]
            },
            {
                title: 'Protocolos de Gestión de Incidentes',
                items: [
                    { id: 'incident-1', label: 'Existencia de un proceso definido de Gestión de Incidentes', description: 'Confirmar la existencia de un proceso bien definido, respaldado por software especializado.', checked: false, rejected: false, notes: '' },
                    { id: 'incident-2', label: 'Implementación de gestión de tickets', description: 'Asegurar la implementación de capacidades como la gestión de tickets (registro, seguimiento, escalamiento).', checked: false, rejected: false, notes: '' },
                ]
            },
            {
                title: 'Capacidades de Autoservicio para Usuarios',
                items: [
                    { id: 'autoservicio-1', label: 'Existencia de portales de autoservicio (FAQs, Base de conocimiento)', description: 'Revisar la existencia de portales que permitan a los usuarios resolver problemas por sí mismos.', checked: false, rejected: false, notes: '' },
                ]
            }
        ]
    },
    {
        id: 'documentacion',
        title: 'Documentación y Transferencia de Conocimiento',
        icon: <DocsIcon />,
        description: 'Enfatiza la importancia de la documentación y la transferencia de conocimiento para la operatividad y evolución futura.',
        categories: [
            {
                title: 'Documentación Técnica y de Usuario',
                items: [
                    { id: 'docs-1', label: 'Entrega de documentación técnica completa', description: 'Asegurar la entrega de toda la documentación técnica (arquitectura, APIs, etc.).', checked: false, rejected: false, notes: '' },
                    { id: 'docs-2', label: 'Entrega de manuales de usuario final', description: 'Asegurar la entrega de guías de interfaz de usuario y manuales de usuario final.', checked: false, rejected: false, notes: '' },
                ]
            },
            {
                title: 'Planes de Capacitación',
                items: [
                    { id: 'training-1', label: 'Existencia de plan de formación para operadores y usuarios', description: 'Verificar la existencia de un plan de formación para los operadores de la plataforma y usuarios finales.', checked: false, rejected: false, notes: '' },
                    { id: 'training-2', label: 'Plan de transferencia de conocimiento (teórico y práctico)', description: 'El plan debe incluir formación teórica y práctica sobre el uso, administración y configuración.', checked: false, rejected: false, notes: '' },
                ]
            },
            {
                title: 'Repositorios de Conocimiento',
                items: [
                    { id: 'repo-1', label: 'Conocimiento del proyecto accesible para la organización', description: 'Confirmar que el conocimiento generado es accesible a toda la organización mediante herramientas como wikis o Confluence.', checked: false, rejected: false, notes: '' },
                ]
            }
        ]
    },
    {
        id: 'usabilidad',
        title: 'Usabilidad y Experiencia de Usuario',
        icon: <UxIcon />,
        description: 'La usabilidad es crucial para que el público objetivo pueda comprender y utilizar con facilidad la aplicación.',
        categories: [
            {
                title: 'Modelos y Pruebas de Usabilidad',
                items: [
                    { id: 'usab-1', label: 'Realización de diseño del modelo de usabilidad', description: 'Confirmar la realización de un diseño del modelo de usabilidad (requisitos, prototipos, guías de interfaz).', checked: false, rejected: false, notes: '' },
                    { id: 'usab-2', label: 'Ejecución de pruebas de usabilidad con usuarios finales', description: 'Verificar que se han llevado a cabo pruebas de usabilidad desde la perspectiva del usuario final.', checked: false, rejected: false, notes: '' },
                    { id: 'usab-3', label: 'Realización de pruebas de navegación', description: 'Asegurar la verificación de todos los enlaces y el orden de los elementos de navegación.', checked: false, rejected: false, notes: '' },
                ]
            },
            {
                title: 'Diseño de Interfaces de Usuario',
                items: [
                    { id: 'ui-1', label: 'Diseño de interfaces intuitivo y fácil de usar', description: 'Revisar que el diseño de las interfaces sea intuitivo, fácil de usar y adaptado a los distintos perfiles de usuarios.', checked: false, rejected: false, notes: '' },
                ]
            }
        ]
    }
];