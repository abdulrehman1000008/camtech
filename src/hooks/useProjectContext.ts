import { useParams } from 'react-router-dom';
import { useProject } from './useProjects';

/**
 * Custom hook for accessing project context throughout the application.
 * Provides a standardized way to access project ID and project data.
 * 
 * @returns Object containing projectId, project data, loading state, and error state
 */
export const useProjectContext = () => {
  const { projectId } = useParams<{ projectId: string }>();
  const { data: project, isLoading, error } = useProject(projectId || '');
  
  return {
    projectId: projectId || '',
    project,
    isLoading,
    error
  };
};