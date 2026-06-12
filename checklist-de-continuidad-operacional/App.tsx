
import React, { useState, useEffect, useCallback } from 'react';
import { CHECKLIST_DATA } from './constants';
import type { ChecklistSectionType, ChecklistItemType, ProjectInfo } from './types';
import Sidebar from './components/Sidebar';
import ChecklistSection from './components/ChecklistSection';
import Home from './components/Home';

const API_URL = 'http://localhost:8081/api/checklist';

const initialProjectInfo: ProjectInfo = {
    projectName: '',
    websiteUrl: '',
    devTeam: '',
    deliveryDate: '',
    version: '',
};

const App: React.FC = () => {
    const [sections, setSections] = useState<ChecklistSectionType[]>(CHECKLIST_DATA);
    const [projectInfo, setProjectInfo] = useState<ProjectInfo>(initialProjectInfo);
    const [isLoading, setIsLoading] = useState(true);
    const [backendError, setBackendError] = useState<string | null>(null);

    const [activeSectionId, setActiveSectionId] = useState<string | null>(null);
    const [isSidebarOpen, setSidebarOpen] = useState(false);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const response = await fetch(API_URL);
                if (!response.ok) {
                    throw new Error('Network response was not ok');
                }
                const data = await response.json();
                if (data && data.checklistResults && data.projectInfo) {
                    setSections(data.checklistResults);
                    setProjectInfo(data.projectInfo);
                }
                setBackendError(null); // Clear error on successful fetch
            } catch (error) {
                console.error("Error fetching data from backend, using default data.", error);
                setBackendError("No se pudo conectar con el servidor backend. Por favor, asegúrate de que esté en ejecución y sigue las instrucciones en el archivo backend/README.md. Se usarán los datos por defecto.");
            } finally {
                setIsLoading(false);
            }
        };

        fetchData();
    }, []);


    const handleItemChange = useCallback((sectionId: string, categoryIndex: number, itemIndex: number, newValues: Partial<ChecklistItemType>) => {
        setSections(prevSections =>
            prevSections.map(section => {
                if (section.id === sectionId) {
                    const newCategories = [...section.categories];
                    const newItems = [...newCategories[categoryIndex].items];
                    newItems[itemIndex] = { ...newItems[itemIndex], ...newValues };
                    newCategories[categoryIndex] = { ...newCategories[categoryIndex], items: newItems };
                    return { ...section, categories: newCategories };
                }
                return section;
            })
        );
    }, []);

     const handleProjectInfoChange = useCallback((field: keyof ProjectInfo, value: string) => {
        setProjectInfo(prevInfo => ({
            ...prevInfo,
            [field]: value,
        }));
    }, []);

    const resetChecklist = () => {
        if(window.confirm("¿Estás seguro de que quieres restablecer todo el checklist? El progreso no guardado en la base de datos se perderá.")) {
            setSections(CHECKLIST_DATA);
            setProjectInfo(initialProjectInfo);
            setActiveSectionId(null);
            alert("El checklist ha sido restablecido. Haz clic en 'Guardar en Base de Datos' para persistir este estado.");
        }
    };

    const handleSaveToDatabase = async () => {
        const dataToSave = {
            projectInfo,
            checklistResults: sections,
        };
        
        try {
            const response = await fetch(API_URL, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(dataToSave),
            });

            if (!response.ok) {
                throw new Error('Failed to save data to the backend.');
            }

            console.log("Guardando en la base de datos:", JSON.stringify(dataToSave, null, 2));
            alert("¡Los datos del proyecto y los resultados del checklist se han guardado con éxito en el servidor!");
            setBackendError(null); // Clear error on successful save
        } catch (error) {
            console.error("Error saving data:", error);
            setBackendError("Error: No se pudieron guardar los datos. Asegúrate de que el servidor backend esté en ejecución.");
            alert("Error: No se pudieron guardar los datos. Asegúrate de que el servidor backend esté en ejecución.");
        }
    };

    const handleSectionChange = (id: string | null) => {
        // Permitir la navegación a Inicio sin validación
        if (id === null) {
            setActiveSectionId(null);
            return;
        }

        // Validar la información del proyecto antes de navegar a una sección
        const { projectName, websiteUrl, devTeam, deliveryDate, version } = projectInfo;
        const isProjectInfoComplete = 
            projectName.trim() !== '' &&
            websiteUrl.trim() !== '' &&
            devTeam.trim() !== '' &&
            deliveryDate.trim() !== '' &&
            version.trim() !== '';

        if (isProjectInfoComplete) {
            setActiveSectionId(id);
        } else {
            alert("Por favor, completa toda la Información del Proyecto antes de comenzar la evaluación.");
            setActiveSectionId(null); 
        }
    };

    const activeSection = sections.find(s => s.id === activeSectionId) || null;

    const totalItems = sections.reduce((acc, section) => acc + section.categories.reduce((catAcc, cat) => catAcc + cat.items.length, 0), 0);
    const completedItems = sections.reduce((acc, section) => acc + section.categories.reduce((catAcc, cat) => catAcc + cat.items.filter(item => item.checked).length, 0), 0);
    const globalProgress = totalItems > 0 ? (completedItems / totalItems) * 100 : 0;

    if (isLoading) {
        return (
            <div className="flex items-center justify-center h-screen bg-background">
                <div className="text-center">
                    <svg className="animate-spin h-10 w-10 text-primary mx-auto" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    <p className="mt-4 text-lg text-text-secondary">Cargando datos...</p>
                </div>
            </div>
        );
    }

    return (
        <div className="flex h-screen bg-background font-sans">
            <Sidebar 
                sections={sections} 
                activeSectionId={activeSectionId} 
                onSectionSelect={handleSectionChange}
                isSidebarOpen={isSidebarOpen}
                setSidebarOpen={setSidebarOpen}
                resetChecklist={resetChecklist}
                globalProgress={globalProgress}
            />

            <main className="flex-1 overflow-y-auto p-4 md:p-8 transition-all duration-300">
                 {backendError && (
                    <div className="bg-red-100 border-l-4 border-red-500 text-red-700 p-4 mb-6 rounded-md shadow-md animate-fade-in" role="alert">
                        <p className="font-bold">Error de Conexión</p>
                        <p>{backendError}</p>
                    </div>
                 )}
                 <button onClick={() => setSidebarOpen(!isSidebarOpen)} className="md:hidden p-2 rounded-md bg-surface text-primary fixed top-4 right-4 z-30 shadow-lg">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16m-7 6h7" />
                    </svg>
                </button>
                
                {activeSection ? (
                    <ChecklistSection 
                        section={activeSection} 
                        onItemChange={handleItemChange} 
                    />
                ) : (
                    <Home 
                        onSectionSelect={handleSectionChange} 
                        projectInfo={projectInfo}
                        onProjectInfoChange={handleProjectInfoChange}
                    />
                )}
                 <button
                    onClick={handleSaveToDatabase}
                    title="Guardar en Base de Datos"
                    className="fixed bottom-8 right-8 z-20 bg-secondary hover:bg-green-700 text-white font-bold py-3 px-4 md:px-6 rounded-full transition-all duration-300 flex items-center justify-center shadow-lg hover:shadow-xl transform hover:-translate-y-1"
                >
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M12 12v9m-4-4l4 4 4-4" />
                    </svg>
                    <span className="hidden md:inline ml-3">Guardar en Base de Datos</span>
                </button>
            </main>
        </div>
    );
};

export default App;
