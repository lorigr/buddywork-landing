"use client";
import { fetchCompanyID, getCompanyId } from "@/fetch/admin/company";
import { useCompanyAdminStore } from "@/store/useStore";
import { useSession } from "next-auth/react";
import React, { useEffect, useState } from "react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

interface Company {
  id: string;
  name: string;
  has_ai: boolean;
}

export default function CompanySelector() {
  const { data: session, status } = useSession();
  const [userRole, setUserRole] = useState<string | undefined | null>(null);
  const [loading, setLoading] = useState(true);
  const [userId, setUserId] = useState<string | undefined | null>(null);
  const [userEmail, setUserEmail] = useState<string | undefined | null>(null);
  const [companies, setCompanies] = useState<Company[]>([]);

  const selectedCompany = useCompanyAdminStore(
    (state) => state.selectedCompany,
  );
  const setSelectedCompany = useCompanyAdminStore(
    (state) => state.setSelectedCompany,
  );

  const changeActiveCompany = (company_id: string) => {
    const selectedCompany = companies.find(
      (company) => company.id === company_id,
    );
    setSelectedCompany(selectedCompany as Company);
  };

  useEffect(() => {
    if (session) {
      setUserRole((session.user as { role?: string })?.role);
      const user_id = (session.user as { _id?: string })?._id;
      if (user_id) {
        fetchCompanyID(user_id).then((res) => {
          if (res?.status === 200) {
            res.json().then((data) => {
              const companies_tmp = data.map((company: any) => {
                return {
                  id: company._id,
                  name: company.name,
                  has_ai: company.has_ai,
                };
              });
              setCompanies(companies_tmp);
              const initial_company = companies_tmp[0];
              setSelectedCompany(initial_company);
              setLoading(false);
            });
          }
        });
      }
    }
  }, [session]);

  return (
    <>
      {!loading && (
        <div>
          {(userRole === "A" || userRole === "S") && companies.length > 0 && (
            <h2 className="text-center text-2xl font-bold">
              {companies[0].name}
            </h2>
          )}
          {userRole === "C" && companies.length > 0 && (
            <Select
              onValueChange={changeActiveCompany}
              defaultValue={companies[0].id}
            >
              <SelectTrigger className="w-full bg-base-200">
                <SelectValue placeholder="Seleziona un'azienda" />
              </SelectTrigger>
              <SelectContent>
                {companies.map((company) => (
                  <SelectItem key={company.id} value={company.id}>
                    {company.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          )}
          {companies.length === 0 && (
            <h2 className="text-center text-2xl font-bold">
              Non hai aziende associate
            </h2>
          )}
        </div>
      )}
    </>
  );
}
