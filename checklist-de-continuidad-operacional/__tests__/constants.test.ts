import { describe, it, expect } from 'vitest';
import { CHECKLIST_DATA } from '../constants';
import type { ChecklistSectionType } from '../types';

describe('CHECKLIST_DATA constants', () => {
  it('contains 6 sections', () => {
    expect(CHECKLIST_DATA).toHaveLength(6);
  });

  it('each section has a unique id', () => {
    const ids = CHECKLIST_DATA.map(s => s.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it('each section has a title and description', () => {
    CHECKLIST_DATA.forEach(section => {
      expect(section.title).toBeTruthy();
      expect(section.description).toBeTruthy();
    });
  });

  it('each section has at least one category', () => {
    CHECKLIST_DATA.forEach(section => {
      expect(section.categories.length).toBeGreaterThan(0);
    });
  });

  it('each category has items', () => {
    CHECKLIST_DATA.forEach(section => {
      section.categories.forEach(category => {
        expect(category.title).toBeTruthy();
        expect(category.items.length).toBeGreaterThan(0);
      });
    });
  });

  it('each item has required fields', () => {
    CHECKLIST_DATA.forEach(section => {
      section.categories.forEach(category => {
        category.items.forEach(item => {
          expect(item.id).toBeTruthy();
          expect(item.label).toBeTruthy();
          expect(item.description).toBeTruthy();
          expect(typeof item.checked).toBe('boolean');
          expect(typeof item.rejected).toBe('boolean');
          expect(typeof item.notes).toBe('string');
        });
      });
    });
  });

  it('total items count is 43', () => {
    const totalItems = CHECKLIST_DATA.reduce(
      (acc, section) => acc + section.categories.reduce((catAcc, cat) => catAcc + cat.items.length, 0),
      0
    );
    expect(totalItems).toBe(44);
  });
});
