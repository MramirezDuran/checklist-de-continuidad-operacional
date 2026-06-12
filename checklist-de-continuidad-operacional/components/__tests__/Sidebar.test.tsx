import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import Sidebar from '../Sidebar';
import { CHECKLIST_DATA } from '../../constants';

describe('Sidebar', () => {
  const defaultProps = {
    sections: CHECKLIST_DATA,
    activeSectionId: null,
    onSectionSelect: vi.fn(),
    isSidebarOpen: true,
    setSidebarOpen: vi.fn(),
    resetChecklist: vi.fn(),
    globalProgress: 25,
  };

  it('renders all checklist sections', () => {
    render(<Sidebar {...defaultProps} />);
    expect(screen.getByText('Inicio')).toBeInTheDocument();
    CHECKLIST_DATA.forEach(section => {
      expect(screen.getByText(section.title)).toBeInTheDocument();
    });
  });

  it('calls onSectionSelect with null when Inicio is clicked', () => {
    render(<Sidebar {...defaultProps} />);
    fireEvent.click(screen.getByText('Inicio'));
    expect(defaultProps.onSectionSelect).toHaveBeenCalledWith(null);
  });

  it('calls onSectionSelect with section id when a section is clicked', () => {
    render(<Sidebar {...defaultProps} />);
    fireEvent.click(screen.getByText(CHECKLIST_DATA[0].title));
    expect(defaultProps.onSectionSelect).toHaveBeenCalledWith(CHECKLIST_DATA[0].id);
  });

  it('displays global progress percentage', () => {
    render(<Sidebar {...defaultProps} />);
    expect(screen.getByText('25%')).toBeInTheDocument();
  });

  it('calls resetChecklist when reset button is clicked', () => {
    render(<Sidebar {...defaultProps} />);
    fireEvent.click(screen.getByText('Restablecer'));
    expect(defaultProps.resetChecklist).toHaveBeenCalled();
  });
});
