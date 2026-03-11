import { fetchDeptDB } from "@/fetch/companyFetch";
import React, { use, useEffect } from "react";
import { toast } from "sonner";
import { Button } from "../ui/button";

export default function DeptSelect({
  companyId,
  startNewEvaluation,
}: {
  companyId: string;
  startNewEvaluation: (dept: string) => void;
}) {
  const [depts, setDepts] = React.useState<string[]>([]);

  useEffect(() => {
    fetchDeptDB(companyId).then((res) => {
      if (res?.status === 200) {
        res.json().then((data) => {
          data = data[0];
          setDepts(data);
        });
      }
    });
  }, [companyId]);

  const buttonClicked = () => {
    const dept = document.getElementById("dept") as HTMLSelectElement;
    const deptValue = dept.value;
    if (deptValue === "") {
      toast.warning("Seleziona un dipartimento");
    } else {
      console.log(deptValue);
      startNewEvaluation(deptValue);
    }
  };

  return (
    <div>
      <h2 className="pb-4 text-3xl">Nuova valutazione</h2>
      <div className="flex w-auto flex-row justify-center text-center">
        <div className="">
          <select
            className="ml-3 w-auto min-w-[15rem] rounded-md bg-base-200 text-primary-foreground"
            name="dept"
            id="dept"
          >
            <option value="" defaultChecked>
              Seleziona
            </option>
            {depts.map((dept, key) => (
              <option key={key} value={dept}>
                {dept}
              </option>
            ))}
          </select>
        </div>
        <Button className="ml-2" onClick={buttonClicked}>
          INIZIA
        </Button>
      </div>
    </div>
  );
}
