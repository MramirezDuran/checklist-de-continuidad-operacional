import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import Home from '../Home';
import { CHECKLIST_DATA } from '../../constants';
import type { ProjectInfo } from '../../types';

const emptyProjectInfo: ProjectInfo = {
  projectName: '',
  websiteUrl: '',
  devTeam: '',
  deliveryDate: '',
  version: '',
};

describe('Home', () => {
  const defaultProps = {
    onSectionSelect: vi.fn(),
    projectInfo: emptyProjectInfo,
    onProjectInfoChange: vi.fn(),
  };

  it('renders welcome text', () => {
    render(<Home {...defaultProps} />);
    expect(screen.getByText(/Asegurando la Continuidad Operacional/)).toBeInTheDocument();
  });

  it('renders all checklist section cards', () => {
    render(<Home {...defaultProps} />);
    CHECKLIST_DATA.forEach(section => {
      expect(screen.getByText(section.title)).toBeInTheDocument();
    });
  });

  it('renders project info form fields', () => {
    render(<Home {...defaultProps} />);
    expect(screen.getByLabelText(/Nombre del Proyecto/)).toBeInTheDocument();
    expect(screen.getByLabelText(/URL del Sitio Web/)).toBeInTheDocument();
    expect(screen.getByLabelText(/Equipo\/Líder de Desarrollo/)).toBeInTheDocument();
    expect(screen.getByLabelText(/Versión/)).toBeInTheDocument();
  });

  it('calls onProjectInfoChange when typing in project name', () => {
    render(<Home {...defaultProps} />);
    const input = screen.getByLabelText(/Nombre del Proyecto/);
    fireEvent.change(input, { target: { value: 'Test Project' } });
    expect(defaultProps.onProjectInfoChange).toHaveBeenCalledWith('projectName', 'Test Project');
  });

  it('calls onSectionSelect with section id when a card is clicked', () => {
    render(<Home {...defaultProps} />);
    const card = screen.getByText(CHECKLIST_DATA[0].title).closest('div[class*="cursor-pointer"]')!;
    fireEvent.click(card);
    expect(defaultProps.onSectionSelect).toHaveBeenCalledWith(CHECKLIST_DATA[0].id);
  });

  it('renders project info values when provided', () => {
    const filledProps = {
      ...defaultProps,
      projectInfo: {
        projectName: 'Mi Proyecto',
        websiteUrl: 'https://example.com',
        devTeam: 'Equipo A',
        deliveryDate: '01/01/2025 12:00',
        version: 'v1.0',
      },
    };
    render(<Home {...filledProps} />);
    expect(screen.getByDisplayValue('Mi Proyecto')).toBeInTheDocument();
    expect(screen.getByDisplayValue('https://example.com')).toBeInTheDocument();
    expect(screen.getByDisplayValue('Equipo A')).toBeInTheDocument();
    expect(screen.getByDisplayValue('v1.0')).toBeInTheDocument();
  });
});
