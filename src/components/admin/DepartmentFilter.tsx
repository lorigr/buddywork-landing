// components/DepartmentFilter.tsx
import React from "react";

interface DepartmentFilterProps {
  departments: string[];
  selectedDepartment: string;
  onSelectDepartment: (department: string) => void;
}

export const DepartmentFilter: React.FC<DepartmentFilterProps> = ({
  departments,
  selectedDepartment,
  onSelectDepartment,
}) => {
  return (
    <div className="mb-4">
      <label htmlFor="department-select" className="mr-2">
        Filtra per dipartimento:
      </label>
      <select
        id="department-select"
        value={selectedDepartment}
        onChange={(e) => onSelectDepartment(e.target.value)}
        className="text-primary-foreground ml-3 mt-1 w-auto rounded-md bg-base-200"
      >
        {departments.map((dept) => (
          <option key={dept} value={dept}>
            {dept === "all" ? "Tutti i dipartimenti" : dept}
          </option>
        ))}
      </select>
    </div>
  );
};
