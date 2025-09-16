import React, { useState } from 'react';
import { Button } from '../ui/button';
// --- FIXED: Import the necessary sub-components for the Select component ---
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '../ui/select';

interface Version {
  value: string;
  label: string;
}

const AddVersions: React.FC = () => {
  const [versions, setVersions] = useState<Version[]>([
    { value: '1.0', label: 'Version 1.0' },
  ]);
  const [selectedVersion, setSelectedVersion] = useState('1.0');

  const handleAddVersion = () => {
    const lastVersion = versions[versions.length - 1];
    const newVersionNumber = parseFloat(lastVersion.value) + 1;
    const newVersionString = newVersionNumber.toFixed(1);

    const newVersion: Version = {
      value: newVersionString,
      label: `Version ${newVersionString}`,
    };
    
    setVersions(prevVersions => [...prevVersions, newVersion]);
    setSelectedVersion(newVersionString);
    console.log('Added new version:', newVersion);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        {/* --- FIXED: Replaced the incorrect Select component with the correct composable pattern --- */}
        <Select
          value={selectedVersion}
          onValueChange={setSelectedVersion} // Use onValueChange instead of onChange
        >
          <SelectTrigger className="w-64">
            <SelectValue placeholder="Versions" />
          </SelectTrigger>
          <SelectContent>
            {/* Map over the versions array to create SelectItem components */}
            {versions.map((version) => (
              <SelectItem key={version.value} value={version.value}>
                {version.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        
        <Button onClick={handleAddVersion}>
          Add New Version
        </Button>
      </div>

      <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
        <h4 className="font-medium text-yellow-900 mb-2">Version Control</h4>
        <ul className="text-yellow-700 text-sm space-y-1">
          <li>• Each version maintains independent data sets.</li>
          <li>• New versions copy data from the currently active version.</li>
          <li>• Version deletion requires confirmation.</li>
        </ul>
      </div>
    </div>
  );
};

export default AddVersions;