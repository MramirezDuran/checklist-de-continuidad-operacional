import React, { useState, useEffect } from 'react';
import { CHECKLIST_DATA } from '../constants';
import type { ProjectInfo } from '../types';

interface DateTimePickerModalProps {
    isOpen: boolean;
    onClose: () => void;
    currentValue: string;
    onDateTimeChange: (newValue: string) => void;
}

const DateTimePickerModal: React.FC<DateTimePickerModalProps> = ({ isOpen, onClose, currentValue, onDateTimeChange }) => {
    const parseDateTime = (value: string): Date => {
        if (!value) return new Date();
        const parts = value.match(/(\d{2})\/(\d{2})\/(\d{4}) (\d{2}):(\d{2})/);
        if (parts) {
            // parts[1]=DD, parts[2]=MM, parts[3]=YYYY, parts[4]=HH, parts[5]=mm
            return new Date(parseInt(parts[3]), parseInt(parts[2]) - 1, parseInt(parts[1]), parseInt(parts[4]), parseInt(parts[5]));
        }
        return new Date();
    };

    const [selectedDate, setSelectedDate] = useState<Date>(parseDateTime(currentValue));
    const [viewDate, setViewDate] = useState<Date>(parseDateTime(currentValue));
    
    useEffect(() => {
        if (isOpen) {
            const initialDate = parseDateTime(currentValue);
            setSelectedDate(initialDate);
            setViewDate(initialDate);
        }
    }, [currentValue, isOpen]);

    if (!isOpen) return null;

    const daysOfWeek = ['Lu', 'Ma', 'Mi', 'Ju', 'Vi', 'Sá', 'Do'];
    const monthNames = ["Enero", "Febrero", "Marzo", "Abril", "Mayo", "Junio", "Julio", "Agosto", "Septiembre", "Octubre", "Noviembre", "Diciembre"];

    const firstDayOfMonth = new Date(viewDate.getFullYear(), viewDate.getMonth(), 1).getDay();
    const startingDayIndex = firstDayOfMonth === 0 ? 6 : firstDayOfMonth - 1;
    
    const daysInMonth = new Date(viewDate.getFullYear(), viewDate.getMonth() + 1, 0).getDate();

    const calendarDays = [];
    for (let i = 0; i < startingDayIndex; i++) {
        calendarDays.push(<div key={`empty-${i}`} className="p-2"></div>);
    }
    for (let day = 1; day <= daysInMonth; day++) {
        const isSelected = selectedDate.getDate() === day && selectedDate.getMonth() === viewDate.getMonth() && selectedDate.getFullYear() === viewDate.getFullYear();
        const today = new Date();
        const isToday = today.getDate() === day && today.getMonth() === viewDate.getMonth() && today.getFullYear() === viewDate.getFullYear();
        
        calendarDays.push(
            <button key={day} 
                 className={`p-2 w-full text-center cursor-pointer rounded-full transition-colors ${
                    isSelected ? 'bg-primary text-white font-bold' : 
                    isToday ? 'bg-primary-light/20' : 'hover:bg-gray-200'
                 }`}
                 onClick={() => {
                     const newDate = new Date(viewDate.getFullYear(), viewDate.getMonth(), day, selectedDate.getHours(), selectedDate.getMinutes());
                     setSelectedDate(newDate);
                 }}
            >
                {day}
            </button>
        );
    }

    const handlePrevMonth = () => {
        setViewDate(new Date(viewDate.getFullYear(), viewDate.getMonth() - 1, 1));
    };

    const handleNextMonth = () => {
        setViewDate(new Date(viewDate.getFullYear(), viewDate.getMonth() + 1, 1));
    };
    
    const handleTimeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        const newDate = new Date(selectedDate);
        if (name === 'hour') {
            newDate.setHours(Math.max(0, Math.min(23, parseInt(value, 10) || 0)));
        }
        if (name === 'minute') {
            newDate.setMinutes(Math.max(0, Math.min(59, parseInt(value, 10) || 0)));
        }
        setSelectedDate(newDate);
    };

    const handleConfirm = () => {
        const pad = (num: number) => num.toString().padStart(2, '0');
        const formatted = `${pad(selectedDate.getDate())}/${pad(selectedDate.getMonth() + 1)}/${selectedDate.getFullYear()} ${pad(selectedDate.getHours())}:${pad(selectedDate.getMinutes())}`;
        onDateTimeChange(formatted);
    };

    const handleOverlayClick = (e: React.MouseEvent<HTMLDivElement>) => {
        if (e.target === e.currentTarget) {
            onClose();
        }
    };

    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4" role="dialog" aria-modal="true" onClick={handleOverlayClick}>
            <div className="bg-surface rounded-lg shadow-xl p-6 w-full max-w-xs animate-fade-in-fast" onClick={(e) => e.stopPropagation()}>
                <div className="flex justify-between items-center mb-4">
                    <button onClick={handlePrevMonth} className="p-2 rounded-full hover:bg-gray-200 transition-colors" aria-label="Mes anterior">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" /></svg>
                    </button>
                    <h3 className="font-bold text-lg text-primary-dark">{monthNames[viewDate.getMonth()]} {viewDate.getFullYear()}</h3>
                    <button onClick={handleNextMonth} className="p-2 rounded-full hover:bg-gray-200 transition-colors" aria-label="Mes siguiente">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
                    </button>
                </div>

                <div className="grid grid-cols-7 gap-1 text-center text-sm text-text-secondary mb-2">
                    {daysOfWeek.map(day => <div key={day} className="font-semibold">{day}</div>)}
                </div>
                <div className="grid grid-cols-7 gap-1">
                    {calendarDays}
                </div>

                <div className="flex items-center justify-center space-x-2 mt-6">
                    <input 
                        type="number" 
                        name="hour"
                        min="0"
                        max="23"
                        value={selectedDate.getHours().toString().padStart(2, '0')}
                        onChange={handleTimeChange}
                        className="w-16 p-2 text-center border border-gray-300 rounded-md focus:ring-primary focus:border-primary transition-shadow"
                    />
                    <span className="font-bold text-lg text-text-secondary">:</span>
                    <input 
                        type="number"
                        name="minute"
                        min="0"
                        max="59"
                        value={selectedDate.getMinutes().toString().padStart(2, '0')}
                        onChange={handleTimeChange}
                        className="w-16 p-2 text-center border border-gray-300 rounded-md focus:ring-primary focus:border-primary transition-shadow"
                    />
                </div>

                <div className="flex justify-end space-x-4 mt-6">
                    <button onClick={onClose} className="px-4 py-2 rounded-md text-text-secondary hover:bg-gray-100 transition-colors">Cancelar</button>
                    <button onClick={handleConfirm} className="px-4 py-2 rounded-md bg-primary text-white hover:bg-primary-dark transition-colors shadow">Confirmar</button>
                </div>
            </div>
        </div>
    );
};

const CalendarIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-gray-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
    </svg>
);


interface HomeProps {
    onSectionSelect: (id: string) => void;
    projectInfo: ProjectInfo;
    onProjectInfoChange: (field: keyof ProjectInfo, value: string) => void;
}

const Home: React.FC<HomeProps> = ({ onSectionSelect, projectInfo, onProjectInfoChange }) => {
    const [isDateTimePickerOpen, setDateTimePickerOpen] = useState(false);

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        onProjectInfoChange(name as keyof ProjectInfo, value);
    };

    return (
        <div className="animate-fade-in">
            <div className="bg-surface p-8 rounded-2xl shadow-lg border border-gray-200">
                <h1 className="text-4xl font-bold text-primary mb-4">Asegurando la Continuidad Operacional</h1>
                <p className="text-lg text-text-secondary mb-6">
                    Bienvenido al checklist interactivo para la recepción de desarrollos web. Esta herramienta te guiará a través de una evaluación sistemática para asegurar que cada nuevo despliegue cumpla con los estándares clave de seguridad, rendimiento, fiabilidad y operabilidad, promoviendo la resiliencia del negocio en un entorno digital en constante evolución.
                </p>
                <p className="text-md text-text-secondary">
                    Ingresa los datos del proyecto y luego selecciona una de las siguientes secciones para comenzar tu evaluación. Tu progreso se guardará automáticamente en tu navegador.
                </p>
            </div>
            
            <div className="mt-8 bg-surface p-8 rounded-2xl shadow-lg border border-gray-200">
                <h2 className="text-3xl font-bold text-primary mb-6">Información del Proyecto</h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="md:col-span-3">
                        <label htmlFor="projectName" className="block text-sm font-medium text-text-secondary mb-1">Nombre del Proyecto/Sitio Web</label>
                        <input
                            type="text"
                            id="projectName"
                            name="projectName"
                            value={projectInfo.projectName}
                            onChange={handleInputChange}
                            className="block w-full p-2 border border-gray-300 rounded-md focus:ring-primary focus:border-primary transition-shadow shadow-sm bg-white"
                            placeholder="Ej: Nuevo Portal de Clientes"
                        />
                    </div>
                    <div className="md:col-span-3">
                        <label htmlFor="websiteUrl" className="block text-sm font-medium text-text-secondary mb-1">URL del Sitio Web</label>
                        <input
                            type="url"
                            id="websiteUrl"
                            name="websiteUrl"
                            value={projectInfo.websiteUrl}
                            onChange={handleInputChange}
                            className="block w-full p-2 border border-gray-300 rounded-md focus:ring-primary focus:border-primary transition-shadow shadow-sm bg-white"
                            placeholder="https://www.ejemplo.com"
                        />
                    </div>
                    <div>
                        <label htmlFor="devTeam" className="block text-sm font-medium text-text-secondary mb-1">Equipo/Líder de Desarrollo</label>
                        <input
                            type="text"
                            id="devTeam"
                            name="devTeam"
                            value={projectInfo.devTeam}
                            onChange={handleInputChange}
                            className="block w-full p-2 border border-gray-300 rounded-md focus:ring-primary focus:border-primary transition-shadow shadow-sm bg-white"
                            placeholder="Ej: Equipo Phoenix / Jane Doe"
                        />
                    </div>
                    <div>
                        <label htmlFor="deliveryDate" className="block text-sm font-medium text-text-secondary mb-1">Fecha de Entrega</label>
                        <div className="relative">
                            <input
                                type="text"
                                id="deliveryDate"
                                name="deliveryDate"
                                value={projectInfo.deliveryDate}
                                readOnly
                                onClick={() => setDateTimePickerOpen(true)}
                                className="block w-full p-2 border border-gray-300 rounded-md focus:ring-primary focus:border-primary transition-shadow shadow-sm bg-white cursor-pointer"
                                placeholder="Seleccionar fecha y hora"
                            />
                             <button
                                type="button"
                                onClick={() => setDateTimePickerOpen(true)}
                                className="absolute inset-y-0 right-0 px-3 flex items-center rounded-r-md bg-gray-50 hover:bg-gray-100 transition-colors"
                                aria-label="Abrir selector de fecha y hora"
                            >
                                <CalendarIcon />
                            </button>
                        </div>
                    </div>
                    <div>
                        <label htmlFor="version" className="block text-sm font-medium text-text-secondary mb-1">Versión</label>
                         <input
                            type="text"
                            id="version"
                            name="version"
                            value={projectInfo.version}
                            onChange={handleInputChange}
                            className="block w-full p-2 border border-gray-300 rounded-md focus:ring-primary focus:border-primary transition-shadow shadow-sm bg-white"
                            placeholder="Ej: v1.0.0"
                        />
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-8">
                {CHECKLIST_DATA.map((section) => (
                    <div 
                        key={section.id} 
                        className="bg-surface rounded-2xl shadow-md border border-gray-200 p-6 flex flex-col hover:shadow-xl hover:-translate-y-1 transition-all duration-300 cursor-pointer"
                        onClick={() => onSectionSelect(section.id)}
                    >
                        <div className="flex items-center mb-4">
                            <span className="p-2 bg-primary-light/20 rounded-full">{section.icon}</span>
                            <h2 className="text-xl font-semibold text-primary-dark ml-2">{section.title}</h2>
                        </div>
                        <p className="text-text-secondary flex-grow">{section.description}</p>
                        <button className="mt-4 text-primary font-semibold hover:underline self-start">
                            Comenzar evaluación &rarr;
                        </button>
                    </div>
                ))}
            </div>
            
            {isDateTimePickerOpen && (
                <DateTimePickerModal
                    isOpen={isDateTimePickerOpen}
                    onClose={() => setDateTimePickerOpen(false)}
                    currentValue={projectInfo.deliveryDate}
                    onDateTimeChange={(newValue) => {
                        onProjectInfoChange('deliveryDate', newValue);
                        setDateTimePickerOpen(false);
                    }}
                />
            )}
        </div>
    );
};

export default Home;