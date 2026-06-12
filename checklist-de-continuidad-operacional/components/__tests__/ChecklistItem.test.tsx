import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import ChecklistItem from '../ChecklistItem';
import type { ChecklistItemType } from '../../types';

const mockItem: ChecklistItemType = {
  id: 'test-1',
  label: 'Elemento de prueba',
  description: 'Descripción de prueba',
  checked: false,
  rejected: false,
  notes: '',
};

describe('ChecklistItem', () => {
  const mockOnItemChange = vi.fn();

  beforeEach(() => {
    mockOnItemChange.mockClear();
  });

  it('renders item label and description', () => {
    render(<ChecklistItem item={mockItem} onItemChange={mockOnItemChange} />);
    expect(screen.getByText('Elemento de prueba')).toBeInTheDocument();
    expect(screen.getByText('Descripción de prueba')).toBeInTheDocument();
  });

  it('calls onItemChange with checked=true when accept button is clicked', () => {
    render(<ChecklistItem item={mockItem} onItemChange={mockOnItemChange} />);
    const acceptButton = screen.getByLabelText('Aceptar ítem');
    fireEvent.click(acceptButton);
    expect(mockOnItemChange).toHaveBeenCalledWith({ checked: true, rejected: false });
  });

  it('calls onItemChange with rejected=true when reject button is clicked', () => {
    render(<ChecklistItem item={mockItem} onItemChange={mockOnItemChange} />);
    const rejectButton = screen.getByLabelText('Rechazar ítem');
    fireEvent.click(rejectButton);
    expect(mockOnItemChange).toHaveBeenCalledWith({ rejected: true, checked: false });
  });

  it('unchecks item when clicking accept on a checked item', () => {
    const checkedItem = { ...mockItem, checked: true };
    render(<ChecklistItem item={checkedItem} onItemChange={mockOnItemChange} />);
    const acceptButton = screen.getByLabelText('Aceptar ítem');
    fireEvent.click(acceptButton);
    expect(mockOnItemChange).toHaveBeenCalledWith({ checked: false, rejected: false });
  });

  it('unrejects item when clicking reject on a rejected item', () => {
    const rejectedItem = { ...mockItem, rejected: true };
    render(<ChecklistItem item={rejectedItem} onItemChange={mockOnItemChange} />);
    const rejectButton = screen.getByLabelText('Rechazar ítem');
    fireEvent.click(rejectButton);
    expect(mockOnItemChange).toHaveBeenCalledWith({ rejected: false, checked: false });
  });

  it('renders notes textarea', () => {
    render(<ChecklistItem item={mockItem} onItemChange={mockOnItemChange} />);
    expect(screen.getByPlaceholderText('Añadir comentarios o evidencia...')).toBeInTheDocument();
  });
});
