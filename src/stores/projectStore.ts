// src/stores/projectStore.ts

import { create } from 'zustand';
import { devtools } from 'zustand/middleware';
import { Project, FormErrors, AdditionalCurrency } from '@/types';

// NOTE: Ensure your types file (e.g., src/types/index.ts) is updated.
// It should export an interface like this:
// export interface AdditionalCurrency {
//   currency: string;
//   factor: number;
// }
// And your Project interface should be updated to use it:
// export interface Project {
//   // ... other fields
//   additionalCurrencies: AdditionalCurrency[];
// }


// The complete state interface for the project store
interface ProjectState {
  currentProject: Partial<Project>;
  formErrors: FormErrors;
  isFormDirty: boolean;
  isProjectDialogOpen: boolean; 

  // Actions
  setCurrentProject: (project: Partial<Project>) => void;
  updateProjectField: (field: keyof Project, value: any) => void;
  resetProject: () => void;
  setFormErrors: (errors: FormErrors) => void;
  setFormError: (field: string, error: string | undefined) => void;
  clearFormErrors: () => void;
  setFormDirty: (dirty: boolean) => void;
  setProjectDialogOpen: (open: boolean) => void;
  
  // Actions for managing the array of additional currencies
  addAdditionalCurrency: (currency?: string, factor?: number) => void;
  updateAdditionalCurrency: (index: number, updatedValue: Partial<AdditionalCurrency>) => void;
  removeAdditionalCurrency: (index: number) => void;
}

// The initial state for a new or reset project
const initialProjectState: Partial<Project> = {
  projectName: '',
  industryType: '',
  plantType: '',
  baseCurrency: 'USD',
  creationDate: new Date().toISOString().split('T')[0],
  customerReference: '',
  version: '1.0',
  // Replaced single currency fields with an array
  additionalCurrencies: [{ currency: 'EUR', factor: 0.93 }],
};

export const useProjectStore = create<ProjectState>()(
  devtools(
    (set) => ({
      // --- STATE ---
      currentProject: initialProjectState,
      formErrors: {},
      isFormDirty: false,
      isProjectDialogOpen: false,

      // --- ACTIONS ---
      setCurrentProject: (project) =>
        set({
          currentProject: project,
          isFormDirty: false,
          formErrors: {},
        }),

      updateProjectField: (field, value) =>
        set((state) => ({
          currentProject: { ...state.currentProject, [field]: value },
          isFormDirty: true,
          formErrors: { ...state.formErrors, [field]: undefined },
        })),

      resetProject: () =>
        set({
          currentProject: initialProjectState,
          formErrors: {},
          isFormDirty: false,
        }),
      
      setFormErrors: (errors) => set({ formErrors: errors }),

      setFormError: (field, error) =>
        set((state) => ({
          formErrors: { ...state.formErrors, [field]: error },
        })),

      clearFormErrors: () => set({ formErrors: {} }),
      
      setFormDirty: (dirty) => set({ isFormDirty: dirty }),

      setProjectDialogOpen: (open) => set({ isProjectDialogOpen: open }),

      // --- ACTIONS FOR MULTIPLE CURRENCIES ---

      addAdditionalCurrency: (currency: string = 'EUR', factor: number = 1.0) =>
        set((state) => ({
          currentProject: {
            ...state.currentProject,
            additionalCurrencies: [
              ...(state.currentProject.additionalCurrencies || []),
              { currency, factor },
            ],
          },
          isFormDirty: true,
        })),

      updateAdditionalCurrency: (index, updatedValue) =>
        set((state) => {
          const newCurrencies = [...(state.currentProject.additionalCurrencies || [])];
          
          if (newCurrencies[index]) {
            // This immutable update is key to making the UI re-render
            newCurrencies[index] = { ...newCurrencies[index], ...updatedValue };
          }
          
          return {
            currentProject: {
              ...state.currentProject,
              additionalCurrencies: newCurrencies,
            },
            isFormDirty: true,
          };
        }),

      removeAdditionalCurrency: (index) =>
        set((state) => ({
          currentProject: {
            ...state.currentProject,
            additionalCurrencies: (state.currentProject.additionalCurrencies || []).filter(
              (_, i) => i !== index
            ),
          },
          isFormDirty: true,
        })),
    }),
    { name: 'project-store' }
  )
);