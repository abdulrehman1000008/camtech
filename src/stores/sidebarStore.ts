import { create } from 'zustand';
import { devtools } from 'zustand/middleware';

interface SidebarState {
  isOpen: boolean;
  isMobile: boolean;
  isPinned: boolean;
  toggleSidebar: () => void;
  openSidebar: () => void;
  closeSidebar: () => void;
  setMobile: (mobile: boolean) => void;
  setPinned: (pinned: boolean) => void;
}

export const useSidebarStore = create<SidebarState>()(
  devtools(
    (set, get) => ({
      isOpen: true, // Default open on desktop
      isMobile: false,
      isPinned: true, // Default pinned on desktop
      
      toggleSidebar: () => {
        set((state) => ({ isOpen: !state.isOpen }), false, 'toggleSidebar');
      },
      
      openSidebar: () => {
        set({ isOpen: true }, false, 'openSidebar');
      },
      
      closeSidebar: () => {
        set({ isOpen: false }, false, 'closeSidebar');
      },
      
      setMobile: (mobile: boolean) => {
        set((state) => ({
          isMobile: mobile,
          isOpen: mobile ? false : true, // Close on mobile, open on desktop by default
          isPinned: mobile ? false : state.isPinned // No pinning on mobile
        }), false, 'setMobile');
      },
      
      setPinned: (pinned: boolean) => {
        const { isMobile } = get();
        if (!isMobile) {
          set({ isPinned: pinned }, false, 'setPinned');
        }
      },
    }),
    {
      name: 'sidebar-store',
    }
    )
  );

// Selector hooks for better performance
export const useSidebarOpen = () => useSidebarStore((state) => state.isOpen);
export const useSidebarMobile = () => useSidebarStore((state) => state.isMobile);
export const useSidebarPinned = () => useSidebarStore((state) => state.isPinned);
export const useToggleSidebar = () => useSidebarStore((state) => state.toggleSidebar);
export const useOpenSidebar = () => useSidebarStore((state) => state.openSidebar);
export const useCloseSidebar = () => useSidebarStore((state) => state.closeSidebar);
export const useSetMobile = () => useSidebarStore((state) => state.setMobile);
export const useSetPinned = () => useSidebarStore((state) => state.setPinned);