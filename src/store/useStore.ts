import { create } from "zustand";

export type Company = {
  id: string;
  name: string;
  has_ai: boolean;
};

// Define the state interface
export interface CompanyAdminState {
  selectedCompany: Company | null; // Adjust the type as needed
  setSelectedCompany: (company: Company | null) => void;
}

// export const companyAdminStore = create(() => ({
//   selectedCompany: null as Company | null,
// }));

export const useCompanyAdminStore = create<CompanyAdminState>((set) => ({
  selectedCompany: null,
  setSelectedCompany: (company) => set({ selectedCompany: company }),
}));
