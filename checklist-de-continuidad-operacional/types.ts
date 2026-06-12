import React from 'react';

export interface ChecklistItemType {
  id: string;
  label: string;
  description: string;
  checked: boolean;
  rejected: boolean;
  notes: string;
}

export interface ChecklistCategoryType {
  title: string;
  items: ChecklistItemType[];
}

export interface ChecklistSectionType {
  id: string;
  title: string;
  description: string;
  icon: React.ReactNode;
  categories: ChecklistCategoryType[];
}

export interface ProjectInfo {
  projectName: string;
  websiteUrl: string;
  devTeam: string;
  deliveryDate: string;
  version: string;
}