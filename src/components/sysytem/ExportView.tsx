"use client";

import { fetchCompany } from "@/fetch/companyFetch";
import { useEffect, useState } from "react";
import { fetchResponseByCompany } from "@/fetch/quizFetch";
import { processToCSV } from "@/helpers/dataProcess";
import { toast } from "sonner";
import { exportSysData } from "@/utils/exportToJSON";
import { getAllData } from "@/fetch/admin/company";
import { asString, generateCsv, mkConfig } from "export-to-csv";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { DateRangePicker } from "@/components/ui/date-range-picker";
import { DatePicker } from "@/components/ui/date-picker";
import type { DateRange } from "react-day-picker";
import { addDays, startOfDay, endOfDay } from "date-fns";

type Company = {
  _id: string;
  name: string;
};

export default function ExportView() {
  const [companies, setCompanies] = useState<Company[]>([]);
  const [selectedCompany, setSelectedCompany] = useState<string>("");
  const [dateRange, setDateRange] = useState<DateRange | undefined>({
    from: startOfDay(new Date()),
    to: endOfDay(addDays(new Date(), 7)),
  });
  const [startDate, setStartDate] = useState<Date | undefined>(
    startOfDay(new Date()),
  );

  useEffect(() => {
    fetchCompany().then((cpns) => {
      if (cpns.length === 0) {
        return <div>No companies found</div>;
      } else {
        setCompanies(cpns);
        if (cpns.length > 0) {
          setSelectedCompany(cpns[0]._id); // Set the first company as default
        }
      }
    });
  }, []);

  async function exportData() {
    console.log(selectedCompany);
    console.log(dateRange);

    if (dateRange?.from && dateRange?.to) {
      const fromDate = startOfDay(dateRange.from);
      const toDate = endOfDay(dateRange.to);
      console.log(fromDate, toDate);
      fetchResponseByCompany(selectedCompany, fromDate, toDate).then((res) => {
        if (res!.status === 200) {
          res!.json().then((data) => {
            const filteredData = processToCSV(data);
            exportSysData(filteredData);
          });
        }
        if (res!.status === 404) {
          toast.error(
            "Nessuna risposta trovata per questa azienda in questo periodo",
          );
        }
      });
    } else {
      toast.error("Please select a date range");
    }
  }

  async function exportAll() {
    getAllData(selectedCompany, true, startDate).then((res) => {
      if (res!.status === 200) {
        res?.json().then((data) => {
          const csvConfig = mkConfig({ useKeysAsHeaders: true });
          const csvData = data.map((item: any) => ({
            ...item,
          }));
          const csv = generateCsv(csvConfig)(csvData);
          const filename = `all_datas.csv`;
          const csvBuffer = new Uint8Array(Buffer.from(asString(csv)));
          const element = document.createElement("a");
          const file = new Blob([csvBuffer], { type: "text/csv" });
          element.href = URL.createObjectURL(file);
          element.download = filename;
          document.body.appendChild(element);
          element.click();
          document.body.removeChild(element);
        });
      }
    });
  }

  return (
    <div className="px-4 py-5 sm:px-6 lg:px-8">
      <div className="sm:flex sm:items-center">
        <div className="sm:flex-auto">
          <h1 className="font-2xl font-semibold leading-6 text-primary">
            Esporta i dati
          </h1>
          <p className="mt-2 text-sm text-base-content/[0.8]">
            Qui puoi esportare tutte le risposte che sono state date dagli
            utenti di una data azienda in forma anonima
          </p>
        </div>
      </div>
      <div className="mt-16 flex w-full flex-col justify-center space-y-4">
        <div className="flex flex-row items-center space-x-4">
          <label
            htmlFor="companies"
            className="text-xl font-semibold text-primary"
          >
            Seleziona l&apos;azienda
          </label>
          <Select value={selectedCompany} onValueChange={setSelectedCompany}>
            <SelectTrigger className="w-[200px]">
              <SelectValue placeholder="Seleziona l'azienda" />
            </SelectTrigger>
            <SelectContent>
              <SelectGroup>
                {companies.map((c) => (
                  <SelectItem key={c._id} value={c._id}>
                    {c.name}
                  </SelectItem>
                ))}
              </SelectGroup>
            </SelectContent>
          </Select>
        </div>
        <div className="flex flex-row items-center space-x-4">
          <label
            htmlFor="date-range"
            className="text-xl font-semibold text-primary"
          >
            L&#39;esportazione prende le ultime risposte per ogni utente{" "}
          </label>
          {/* <DateRangePicker value={dateRange} onChange={setDateRange} /> */}
        </div>
        <div className="flex flex-row items-center space-x-4">
          <label
            htmlFor="start-date"
            className="text-xl font-semibold text-primary"
          >
            Seleziona la data di inizio
          </label>
          <DatePicker value={startDate} onChange={setStartDate} />
        </div>
        <div className="flex justify-center space-x-4">
          {/* <Button onClick={exportData} className="w-auto">
            Esporta in JSON per il periodo selezionato
          </Button> */}
          <Button onClick={exportAll} className="w-auto">
            Esporta nella matrice CSV (dalla data selezionata)
          </Button>
        </div>
      </div>
    </div>
  );
}
