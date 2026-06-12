
import React from 'react';
import type { ChecklistSectionType, ChecklistItemType } from '../types';
import ChecklistCategory from './ChecklistCategory';

interface ChecklistSectionProps {
    section: ChecklistSectionType;
    onItemChange: (sectionId: string, categoryIndex: number, itemIndex: number, newValues: Partial<ChecklistItemType>) => void;
}

const ChecklistSection: React.FC<ChecklistSectionProps> = ({ section, onItemChange }) => {
    const totalItems = section.categories.reduce((acc, cat) => acc + cat.items.length, 0);
    const completedItems = section.categories.reduce((acc, cat) => acc + cat.items.filter(item => item.checked).length, 0);
    const rejectedItems = section.categories.reduce((acc, cat) => acc + cat.items.filter(item => item.rejected).length, 0);
    const progress = totalItems > 0 ? (completedItems / totalItems) * 100 : 0;

    const isSectionFullyRejected = totalItems > 0 && rejectedItems === totalItems;

    return (
        <div className="animate-fade-in-fast">
            <div className="bg-surface p-6 rounded-2xl shadow-lg border border-gray-200 mb-8">
                <div className="flex items-center mb-4">
                    <span className="p-3 bg-primary-light/20 rounded-full">{section.icon}</span>
                    <h1 className="text-3xl font-bold text-primary-dark ml-4">{section.title}</h1>
                </div>
                <p className="text-text-secondary mb-4">{section.description}</p>
                <div>
                    <div className="flex justify-between items-center mb-1">
                        <span className="text-sm font-medium text-text-secondary">Progreso de la sección</span>
                        <span className="text-sm font-medium text-primary">{Math.round(progress)}%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2.5">
                        <div className="bg-secondary h-2.5 rounded-full transition-all duration-500" style={{width: `${progress}%`}}></div>
                    </div>
                </div>
                {isSectionFullyRejected && (
                    <div className="mt-4 p-4 bg-red-100 border-l-4 border-red-500 text-red-700 rounded-lg" role="alert">
                        <div className="flex">
                            <div className="py-1">
                                <svg className="fill-current h-6 w-6 text-red-500 mr-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20"><path d="M2.93 17.07A10 10 0 1 1 17.07 2.93 10 10 0 0 1 2.93 17.07zM11.414 10l2.829-2.829-1.414-1.414L10 8.586 7.171 5.757 5.757 7.171 8.586 10l-2.829 2.829 1.414 1.414L10 11.414l2.829 2.829 1.414-1.414L11.414 10z"/></svg>
                            </div>
                            <div>
                                <p className="font-bold">Sección Rechazada</p>
                                <p className="text-sm">Todos los ítems de esta sección han sido marcados como rechazados.</p>
                            </div>
                        </div>
                    </div>
                )}
            </div>

            <div className="space-y-6">
                {section.categories.map((category, catIndex) => (
                    <ChecklistCategory 
                        key={category.title}
                        category={category}
                        onItemChange={(itemIndex, newValues) => onItemChange(section.id, catIndex, itemIndex, newValues)}
                    />
                ))}
            </div>
        </div>
    );
};

export default ChecklistSection;
