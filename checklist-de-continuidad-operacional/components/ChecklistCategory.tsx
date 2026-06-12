import React, { useState } from 'react';
import type { ChecklistCategoryType, ChecklistItemType } from '../types';
import ChecklistItem from './ChecklistItem';

interface ChecklistCategoryProps {
    category: ChecklistCategoryType;
    onItemChange: (itemIndex: number, newValues: Partial<ChecklistItemType>) => void;
}

const ChecklistCategory: React.FC<ChecklistCategoryProps> = ({ category, onItemChange }) => {
    const [isOpen, setIsOpen] = useState(true);

    const completedItems = category.items.filter(item => item.checked).length;
    const rejectedItems = category.items.filter(item => item.rejected).length;
    const totalItems = category.items.length;
    const progress = totalItems > 0 ? (completedItems / totalItems) * 100 : 0;

    return (
        <div className="bg-surface rounded-2xl shadow-md border border-gray-200 overflow-hidden">
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="w-full flex justify-between items-center p-5 text-left font-semibold text-primary-dark"
            >
                <div className="flex-1">
                    <h3 className="text-lg">{category.title}</h3>
                     <div className="flex items-center mt-2">
                        <div className="w-full bg-gray-200 rounded-full h-1.5 mr-2">
                            <div className="bg-accent h-1.5 rounded-full" style={{ width: `${progress}%` }}></div>
                        </div>
                         <div className="flex items-center space-x-2 text-xs text-text-secondary ml-2 flex-shrink-0">
                            <span className="flex items-center text-green-600" title="Aceptados">
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                </svg> 
                                {completedItems}
                            </span>
                            <span className="flex items-center text-red-600" title="Rechazados">
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                                </svg> 
                                {rejectedItems}
                            </span>
                            <span title="Total">/ {totalItems}</span>
                        </div>
                    </div>
                </div>
                <svg
                    className={`w-6 h-6 transform transition-transform duration-300 ml-4 ${isOpen ? 'rotate-180' : ''}`}
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    xmlns="http://www.w3.org/2000/svg"
                >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path>
                </svg>
            </button>
            <div className={`transition-all duration-500 ease-in-out ${isOpen ? 'max-h-[2000px] opacity-100' : 'max-h-0 opacity-0'}`}>
                <div className="divide-y divide-gray-200">
                    {category.items.map((item, itemIndex) => (
                        <ChecklistItem
                            key={item.id}
                            item={item}
                            onItemChange={(newValues) => onItemChange(itemIndex, newValues)}
                        />
                    ))}
                </div>
            </div>
        </div>
    );
};

export default ChecklistCategory;