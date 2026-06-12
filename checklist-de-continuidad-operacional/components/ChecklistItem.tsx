import React, { useState } from 'react';
import type { ChecklistItemType } from '../types';

interface ChecklistItemProps {
    item: ChecklistItemType;
    onItemChange: (newValues: Partial<ChecklistItemType>) => void;
}

const ChecklistItem: React.FC<ChecklistItemProps> = ({ item, onItemChange }) => {
    const [notes, setNotes] = useState(item.notes);

    const handleNotesChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
        setNotes(e.target.value);
    };

    const handleNotesBlur = () => {
        if (notes !== item.notes) {
            onItemChange({ notes });
        }
    };
    
    const handleAcceptClick = () => {
        onItemChange({ checked: !item.checked, rejected: false });
    };

    const handleRejectClick = () => {
        onItemChange({ rejected: !item.rejected, checked: false });
    };

    const containerBgClass = item.checked ? 'bg-green-50' : item.rejected ? 'bg-red-50' : '';
    const labelClass = item.checked 
        ? 'line-through text-text-secondary' 
        : item.rejected 
        ? 'text-red-700 font-semibold' 
        : 'text-text-primary';

    return (
        <div className={`p-5 transition-colors ${containerBgClass}`}>
            <div className="flex items-start justify-between">
                <div className="flex-1 mr-4">
                    <span className={`font-medium ${labelClass}`}>
                        {item.label}
                    </span>
                    <p className="text-sm text-text-secondary mt-1">{item.description}</p>
                </div>

                <div className="flex items-center space-x-2">
                    <button
                        onClick={handleAcceptClick}
                        title="Aceptar"
                        className={`p-2 rounded-full transition-all duration-200 ${item.checked ? 'bg-green-500 text-white shadow-md' : 'bg-gray-200 hover:bg-green-200 text-gray-600'}`}
                        aria-label="Aceptar ítem"
                        aria-pressed={item.checked}
                    >
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                        </svg>
                    </button>
                    <button
                        onClick={handleRejectClick}
                        title="Rechazar"
                        className={`p-2 rounded-full transition-all duration-200 ${item.rejected ? 'bg-red-500 text-white shadow-md' : 'bg-gray-200 hover:bg-red-200 text-gray-600'}`}
                        aria-label="Rechazar ítem"
                        aria-pressed={item.rejected}
                    >
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                        </svg>
                    </button>
                </div>
            </div>
            <div className="mt-4">
                <textarea
                    value={notes}
                    onChange={handleNotesChange}
                    onBlur={handleNotesBlur}
                    placeholder="Añadir comentarios o evidencia..."
                    className="w-full p-2 text-sm border border-gray-300 rounded-md focus:ring-primary focus:border-primary transition-shadow shadow-sm bg-white"
                    rows={2}
                />
            </div>
        </div>
    );
};

export default ChecklistItem;