import { create } from 'zustand';
import { devtools } from 'zustand/middleware';

interface InputState {
  // Panel state (consolidated from previous inputsStore)
  expandedPanel: string;
  
  // Tab state
  activeTab: string;
  
  // Column visibility
  visibleColumns: Record<string, boolean>;
  
  // Table state
  selectedRows: string[];
  
  // Panel actions
  setExpandedPanel: (panelId: string) => void;
  togglePanel: (panelId: string) => void;
  resetPanels: () => void;
  
  // Tab and table actions
  setActiveTab: (tab: string) => void;
  setColumnVisibility: (column: string, visible: boolean) => void;
  toggleAllColumns: (visible: boolean) => void;
  setSelectedRows: (rows: string[]) => void;
  toggleRowSelection: (rowId: string) => void;
  clearSelection: () => void;
}

export const useInputStore = create<InputState>()(
  devtools(
    (set, get) => ({
      // Initial state
      expandedPanel: 'project-details',
      activeTab: 'equipment-cost',
      visibleColumns: {
        equipmentCategory: true,
        quantity: true,
        rate: true,
        amount: true,
      },
      selectedRows: [],

      // Panel actions
      setExpandedPanel: (panelId: string) => {
        set({ expandedPanel: panelId }, false, 'setExpandedPanel');
      },
      
      togglePanel: (panelId: string) => {
        const { expandedPanel } = get();
        const newExpandedPanel = expandedPanel === panelId ? '' : panelId;
        set({ expandedPanel: newExpandedPanel }, false, 'togglePanel');
      },
      
      resetPanels: () => {
        set({ expandedPanel: 'project-details' }, false, 'resetPanels');
      },

      // Tab and table actions
      setActiveTab: (tab) => set({ activeTab: tab }, false, 'setActiveTab'),

      setColumnVisibility: (column, visible) =>
        set((state) => ({
          visibleColumns: { ...state.visibleColumns, [column]: visible },
        }), false, 'setColumnVisibility'),

      toggleAllColumns: (visible) =>
        set((state) => {
          const newVisibleColumns = { ...state.visibleColumns };
          Object.keys(newVisibleColumns).forEach((key) => {
            newVisibleColumns[key] = visible;
          });
          return { visibleColumns: newVisibleColumns };
        }, false, 'toggleAllColumns'),

      setSelectedRows: (rows) => set({ selectedRows: rows }, false, 'setSelectedRows'),

      toggleRowSelection: (rowId) =>
        set((state) => {
          const isSelected = state.selectedRows.includes(rowId);
          return {
            selectedRows: isSelected
              ? state.selectedRows.filter((id) => id !== rowId)
              : [...state.selectedRows, rowId],
          };
        }, false, 'toggleRowSelection'),

      clearSelection: () => set({ selectedRows: [] }, false, 'clearSelection'),
    }),
    { name: 'input-store' }
  ) // Corrected: Added missing closing parenthesis
);

// Selector hooks for better performance
export const useExpandedPanel = () => useInputStore((state) => state.expandedPanel);
export const useTogglePanel = () => useInputStore((state) => state.togglePanel);
export const useSetExpandedPanel = () => useInputStore((state) => state.setExpandedPanel);
export const useResetPanels = () => useInputStore((state) => state.resetPanels);
export const useActiveTab = () => useInputStore((state) => state.activeTab);
export const useVisibleColumns = () => useInputStore((state) => state.visibleColumns);
export const useSelectedRows = () => useInputStore((state) => state.selectedRows);