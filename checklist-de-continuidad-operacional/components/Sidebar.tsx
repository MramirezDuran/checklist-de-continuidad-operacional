import React from 'react';
import type { ChecklistSectionType } from '../types';

interface SidebarProps {
    sections: ChecklistSectionType[];
    activeSectionId: string | null;
    onSectionSelect: (id: string | null) => void;
    isSidebarOpen: boolean;
    setSidebarOpen: (isOpen: boolean) => void;
    resetChecklist: () => void;
    globalProgress: number;
}

const Sidebar: React.FC<SidebarProps> = ({ sections, activeSectionId, onSectionSelect, isSidebarOpen, setSidebarOpen, resetChecklist, globalProgress }) => {

    const calculateSectionProgress = (section: ChecklistSectionType) => {
        const totalItems = section.categories.reduce((acc, cat) => acc + cat.items.length, 0);
        if (totalItems === 0) return 0;
        const completedItems = section.categories.reduce((acc, cat) => acc + cat.items.filter(item => item.checked).length, 0);
        return (completedItems / totalItems) * 100;
    };

    return (
        <>
            <aside className={`absolute md:relative z-20 flex flex-col h-full bg-primary-dark text-white w-72 transition-transform duration-300 ease-in-out ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'} md:translate-x-0`}>
                <div className="p-6 border-b border-primary">
                    <h1 className="text-xl font-bold text-white">Checklist de Continuidad</h1>
                    <p className="text-sm text-gray-300">Recepción de Desarrollos</p>
                </div>

                <nav className="flex-1 overflow-y-auto p-4 space-y-2">
                    <button 
                        onClick={() => onSectionSelect(null)} 
                        className={`w-full text-left p-3 rounded-lg transition-colors flex items-center ${!activeSectionId ? 'bg-primary-light' : 'hover:bg-primary'}`}
                    >
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 mr-3 text-primary-light" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                        </svg>
                        Inicio
                    </button>
                    {sections.map(section => {
                        const progress = calculateSectionProgress(section);
                        const totalItems = section.categories.reduce((acc, cat) => acc + cat.items.length, 0);
                        const rejectedItems = section.categories.reduce((acc, cat) => acc + cat.items.filter(item => item.rejected).length, 0);
                        const isSectionFullyRejected = totalItems > 0 && rejectedItems === totalItems;

                        return (
                            <div key={section.id}>
                                <button
                                    onClick={() => onSectionSelect(section.id)}
                                    className={`w-full text-left p-3 rounded-lg transition-colors ${activeSectionId === section.id ? 'bg-primary-light' : 'hover:bg-primary'}`}
                                >
                                    <div className="flex items-center">
                                        {section.icon}
                                        <span className="flex-1">{section.title}</span>
                                        {isSectionFullyRejected ? (
                                             <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-red-400 ml-2 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                <title>Sección Rechazada</title>
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                                            </svg>
                                        ) : (
                                            <span className="text-xs font-mono ml-2">{Math.round(progress)}%</span>
                                        )}
                                    </div>
                                    <div className="w-full bg-primary rounded-full h-1 mt-2">
                                        <div 
                                            className={`${isSectionFullyRejected ? 'bg-red-500' : 'bg-accent'} h-1 rounded-full transition-all duration-500`} 
                                            style={{ width: isSectionFullyRejected ? '100%' : `${progress}%` }}
                                        ></div>
                                    </div>
                                </button>
                            </div>
                        );
                    })}
                </nav>

                <div className="p-4 border-t border-primary">
                     <div>
                        <div className="flex justify-between items-center mb-1">
                            <span className="text-sm font-medium text-gray-300">Progreso Global</span>
                            <span className="text-sm font-medium text-gray-300">{Math.round(globalProgress)}%</span>
                        </div>
                        <div className="w-full bg-primary rounded-full h-2.5">
                            <div className="bg-secondary h-2.5 rounded-full" style={{width: `${globalProgress}%`}}></div>
                        </div>
                    </div>
                    <button 
                        onClick={resetChecklist} 
                        className="w-full mt-4 bg-red-600 hover:bg-red-700 text-white font-bold py-2 px-4 rounded-lg transition-colors flex items-center justify-center"
                    >
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                        </svg>
                        Restablecer
                    </button>
                </div>
                 <button onClick={() => setSidebarOpen(false)} className="md:hidden absolute top-4 right-4 p-1 rounded-full bg-primary hover:bg-primary-light">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                </button>
            </aside>
            {isSidebarOpen && <div onClick={() => setSidebarOpen(false)} className="fixed inset-0 bg-black bg-opacity-50 z-10 md:hidden"></div>}
        </>
    );
};

export default Sidebar;