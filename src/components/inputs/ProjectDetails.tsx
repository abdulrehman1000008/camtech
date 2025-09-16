import React from 'react';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { ProjectDetailsForm } from '@/components/forms/ProjectDetailsForm';
import { useProjectStore } from '@/stores/projectStore';
import { useExpandedPanel, useSetExpandedPanel } from '@/stores/inputStore';
import { useCreateProject, useUpdateProject, useProjects } from '@/hooks/useProjects';
import { Plus, Save, Rows } from 'lucide-react';
import { toast } from 'sonner';

export const ProjectDetails: React.FC = () => {
  const {
    currentProject,
    resetProject,
    isFormDirty,
    formErrors,
  } = useProjectStore();

  const [projectFilter, setProjectFilter] = React.useState("all-projects");
  const accordionValue = useExpandedPanel();
  const setAccordionValue = useSetExpandedPanel();
  const createProjectMutation = useCreateProject();
  const updateProjectMutation = useUpdateProject();

  const handleSaveProject = async () => {
    // Validate required fields
    const requiredFields = ['projectName', 'industryType', 'plantType', 'creationDate'];
    const hasMissingFields = requiredFields.some(field => !currentProject[field as keyof typeof currentProject]);
    
    // Prevent saving if required fields are missing or if there are form errors.
    if (hasMissingFields || Object.keys(formErrors).length > 0) {
      console.warn("Save operation prevented due to validation errors or missing required fields.");
      return;
    }

    try {
      if (hasMissingFields || Object.keys(formErrors).length > 0) {
        toast.error("Please fix validation errors before saving");
        return;
      }
      
      if (currentProject.id) {
        await updateProjectMutation.mutateAsync({
          id: currentProject.id,
          project: currentProject,
        });
        toast.success('Project updated successfully');
      } else {
        await createProjectMutation.mutateAsync(currentProject as any);
        toast.success('Project created successfully');
      }
    } catch (error) {
      console.error('Failed to save project:', error);
      toast.error('Failed to save project');
    }
  };

  const handleAddNewProject = () => {
    resetProject();
    setAccordionValue('project-details');
  };

  const isLoading = createProjectMutation.isPending || updateProjectMutation.isPending;
  // A clear variable to determine if the save button should be enabled.
  const canSave = isFormDirty && !isLoading && Object.keys(formErrors).length === 0;

  const projectFilterOptions = [
    { value: "all-projects", label: "All Projects" },
    { value: "manufacturing", label: "Manufacturing Projects" },
    { value: "chemical", label: "Chemical Projects" },
    { value: "power", label: "Power Projects" },
  ];

  return (
    // FIX: The entire component content is now wrapped in a single root <div>.
    <div className="space-y-6">
      
      {/* --- Header --- */}
      {/* FIX: Header controls are grouped in a flex container for proper layout and structure. */}
      <div className="flex items-center justify-between">
        <Select value={projectFilter} onValueChange={setProjectFilter}>
          <SelectTrigger className="w-64">
            <SelectValue placeholder="Filter Projects" />
          </SelectTrigger>
          <SelectContent>
            {projectFilterOptions.map((option) => (
              <SelectItem key={option.value} value={option.value}>
                {option.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        <div className="flex items-center gap-4">
          <Button variant="outline" onClick={handleAddNewProject}>
            <Plus className="w-4 h-4 mr-2" />
            Add New Project
          </Button>
          <Button 
            onClick={handleSaveProject}
            // FIX: The 'disabled' logic is simplified for better readability.
            disabled={!canSave}
          >
            {isLoading ? 'Saving...' : (
              <>
                <Save className="w-4 h-4 mr-2" />
                Save Project
              </>
            )}
          </Button>
        </div>
      </div>

      {/* --- Accordion Sections --- */}
      <Accordion 
        type="single" 
        collapsible
        value={accordionValue} 
        onValueChange={(value) => setAccordionValue(value || 'project-details')}
        className="space-y-4"
      >
        <AccordionItem value="project-details" className="border rounded-lg bg-card shadow-sm">
          <AccordionTrigger className="px-6 py-4 text-lg font-semibold hover:no-underline">
            PROJECT DETAILS
          </AccordionTrigger>
          <AccordionContent className="px-6 pb-6 border-t">
            <ProjectDetailsForm />
          </AccordionContent>
        </AccordionItem>
      </Accordion>

    </div>
  );
};

export default ProjectDetails;