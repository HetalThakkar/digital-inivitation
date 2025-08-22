'use client';

import { createContext, useContext, useState, ReactNode } from 'react';
import { Template } from '@/lib/types/template.types';

interface TemplateModalContextType {
  /** Currently selected template for preview */
  selectedTemplate: Template | null;
  /** All available templates for navigation */
  allTemplates: Template[];
  /** Modal open/close state */
  isModalOpen: boolean;
  /** Open modal with specific template */
  openModal: (template: Template, templates: Template[]) => void;
  /** Close modal */
  closeModal: () => void;
  /** Navigate to next template in modal */
  navigateNext: () => void;
  /** Navigate to previous template in modal */
  navigatePrev: () => void;
}

/**
 * Context for managing template preview modal state
 * Provides centralized state management for template preview functionality
 */
const TemplateModalContext = createContext<TemplateModalContextType | undefined>(undefined);

interface TemplateModalProviderProps {
  children: ReactNode;
}

/**
 * TemplateModalProvider Component
 * 
 * Provides template modal state management to child components
 * Handles template selection, navigation, and modal visibility
 */
export function TemplateModalProvider({ children }: TemplateModalProviderProps) {
  // Modal state
  const [selectedTemplate, setSelectedTemplate] = useState<Template | null>(null);
  const [allTemplates, setAllTemplates] = useState<Template[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);

  /**
   * Open modal with specific template
   * @param template - Template to preview
   * @param templates - All templates for navigation
   */
  const openModal = (template: Template, templates: Template[]) => {
    setSelectedTemplate(template);
    setAllTemplates(templates);
    setIsModalOpen(true);
  };

  /**
   * Close modal and reset state
   */
  const closeModal = () => {
    setIsModalOpen(false);
    // Delay resetting template to allow for exit animation
    setTimeout(() => {
      setSelectedTemplate(null);
      setAllTemplates([]);
    }, 300);
  };

  /**
   * Navigate to next template
   */
  const navigateNext = () => {
    if (!selectedTemplate || allTemplates.length === 0) return;
    
    const currentIndex = allTemplates.findIndex(t => t.id === selectedTemplate.id);
    const nextIndex = currentIndex + 1;
    
    if (nextIndex < allTemplates.length) {
      setSelectedTemplate(allTemplates[nextIndex]);
    }
  };

  /**
   * Navigate to previous template
   */
  const navigatePrev = () => {
    if (!selectedTemplate || allTemplates.length === 0) return;
    
    const currentIndex = allTemplates.findIndex(t => t.id === selectedTemplate.id);
    const prevIndex = currentIndex - 1;
    
    if (prevIndex >= 0) {
      setSelectedTemplate(allTemplates[prevIndex]);
    }
  };

  const contextValue: TemplateModalContextType = {
    selectedTemplate,
    allTemplates,
    isModalOpen,
    openModal,
    closeModal,
    navigateNext,
    navigatePrev,
  };

  return (
    <TemplateModalContext.Provider value={contextValue}>
      {children}
    </TemplateModalContext.Provider>
  );
}

/**
 * Custom hook to use template modal context
 * @returns TemplateModalContextType
 * @throws Error if used outside of TemplateModalProvider
 */
export function useTemplateModal() {
  const context = useContext(TemplateModalContext);
  
  if (context === undefined) {
    throw new Error('useTemplateModal must be used within a TemplateModalProvider');
  }
  
  return context;
}