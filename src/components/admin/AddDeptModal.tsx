import { modifyCompanyDept, modifyDept } from "@/fetch/admin/company";
import { addDeptDB } from "@/fetch/companyFetch";
import { add } from "date-fns";
import { set } from "mongoose";
import { use, useContext, useEffect, useState } from "react";
import { toast } from "sonner";
import { Button } from "../ui/button";
import { Fade } from "react-awesome-reveal";
import { LanguageContext } from "../language-provider";

export default function AddDeptModal({
  company,
  isOpen,
  onClose,
  dept,
}: Readonly<{
  company: string;
  isOpen: any;
  onClose: any;
  dept?: string;
}>) {
  const { translations } = useContext(LanguageContext);
  const [deptName, setDeptName] = useState("");

  const addDept = () => {
    if (dept === undefined) {
      addDeptDB(company, deptName).then((res) => {
        if (res?.status === 200) {
          toast.success(translations.done);
          setDeptName("");
          onClose();
          window.location.reload();
        }
        if (res?.status === 400) {
          toast.error(translations.error);
          setDeptName("");
          onClose();
        }
      });
    } else {
      modifyCompanyDept(company, deptName, dept).then((res) => {
        if (res?.status === 200) {
          toast.success(translations.done);
          setDeptName("");
          onClose();
          window.location.reload();
        }
        if (res?.status === 400) {
          toast.error(translations.error);
          setDeptName("");
          onClose();
        }
      });
    }
  };

  const handleCancel = () => {
    setDeptName("");
    onClose();
  };
  return (
    <div>
      <Fade
        cascade
        triggerOnce
        damping={0.3}
        className={`fixed inset-0 z-10 overflow-y-auto ${
          isOpen ? "block" : "hidden"
        }`}
      >
        <div className="flex min-h-screen items-end justify-center px-4 pb-20 pt-4 text-center sm:block sm:p-0">
          <div className="fixed inset-0 transition-opacity" aria-hidden="true">
            <div className="absolute inset-0 bg-black opacity-60"></div>
          </div>
          <span
            className="hidden sm:inline-block sm:h-screen sm:align-middle"
            aria-hidden="true"
          >
            &#8203;
          </span>
          <div
            className={`inline-block transform overflow-hidden rounded-lg bg-card text-center align-bottom shadow-xl transition-all sm:my-8 sm:w-full sm:max-w-lg sm:align-middle`}
          >
            <div className="bg-card px-4 pb-4 pt-5 sm:p-6 sm:pb-4">
              <div className="mx-auto flex items-center justify-between">
                <div className="mx-auto mt-3 text-center">
                  <h3
                    className="text-xl font-bold leading-6 text-primary lg:text-2xl"
                    id="modal-headline"
                  >
                    {dept === undefined
                      ? translations.add_dept
                      : translations.edit_dept}
                  </h3>
                  <div className="mt-2">
                    <p className="text-sm text-base-content">
                      {translations.insert_dept_name}
                    </p>
                  </div>
                  <input
                    type="text"
                    className="mt-1 w-full rounded-md border bg-base-200 p-2 placeholder-base-content/[0.7] focus:ring-primary"
                    onChange={(e) => setDeptName(e.target.value)}
                  />
                </div>
              </div>
            </div>
            <div className="justify-center bg-card px-4 py-3 text-center sm:flex sm:flex-row-reverse sm:px-6">
              <Button
                className="mr-2 rounded-md bg-primary px-4 py-2"
                onClick={addDept}
              >
                {translations.save}
              </Button>
              <Button
                variant={"outline"}
                className="bg- mr-2 rounded-md px-4 py-2"
                onClick={handleCancel}
              >
                {translations.cancel}
              </Button>
            </div>
          </div>
        </div>
      </Fade>
    </div>
  );
}
