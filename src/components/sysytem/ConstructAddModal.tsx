import { addConstructDB, modifyConstructDB } from "@/fetch/system";
import React, { useEffect, useState } from "react";
import { toast } from "sonner";
import { Button } from "../ui/button";
import { AiFillDelete } from "react-icons/ai";

export default function ConstructAddModal({
  show,
  onClose,
  onAdd,
  modifyConstruct,
}: Readonly<{
  show: boolean;
  onClose: any;
  onAdd: any;
  modifyConstruct: ConstructDB | undefined;
}>) {
  const [scaleIT, setScaleIT] = useState<ConstructScale[]>([
    { text: "", lower: 0 },
  ]);
  const [scaleEN, setScaleEN] = useState<ConstructScale[]>([
    { text: "", lower: 0 },
  ]);

  const [specIT, setSpecIT] = useState<ConstructSpec>({
    name: "",
    abstract: "",
    description: "",
    scale: scaleIT,
    language: "it",
  });

  const [specEN, setSpecEN] = useState<ConstructSpec>({
    name: "",
    abstract: "",
    description: "",
    scale: scaleEN,
    language: "en",
  });

  const [construct, setConstruct] = useState<ConstructDB>({
    name_id: "",
    construct: [specIT, specEN],
    inverted: false,
  });

  useEffect(() => {
    if (modifyConstruct) {
      setConstruct(modifyConstruct);
      const itSpec = modifyConstruct.construct.find(
        (spec) => spec.language === "it",
      );
      const enSpec = modifyConstruct.construct.find(
        (spec) => spec.language === "en",
      );
      setScaleIT(itSpec?.scale || []);
      setScaleEN(enSpec?.scale || []);
      setSpecIT(itSpec || specIT);
      setSpecEN(enSpec || specEN);
    }
  }, [modifyConstruct]);

  useEffect(() => {
    setSpecIT((prev) => ({ ...prev, scale: scaleIT }));
  }, [scaleIT]);

  useEffect(() => {
    setSpecEN((prev) => ({ ...prev, scale: scaleEN }));
  }, [scaleEN]);

  const handleSubmit = (e: { preventDefault: () => void }) => {
    e.preventDefault();
    const updatedConstruct = { ...construct, construct: [specIT, specEN] };
    console.log(updatedConstruct);
    if (!modifyConstruct) {
      addConstructDB(updatedConstruct).then((res) => {
        if (res?.status === 200) {
          resetForm();
          onAdd();
        }
        if (res?.status === 400) {
          toast.error("Costrutto già presente");
        }
        if (res?.status === 500) {
          toast.error("Errore nell'aggiunta del costrutto");
        }
      });
    } else {
      modifyConstructDB(updatedConstruct).then((res) => {
        if (res?.status === 200) {
          resetForm();
          onAdd();
        } else {
          toast.error("Errore nella modifica del costrutto");
        }
      });
    }
  };

  const resetForm = () => {
    setConstruct({
      name_id: "",
      construct: [
        { name: "", abstract: "", description: "", scale: [], language: "it" },
        { name: "", abstract: "", description: "", scale: [], language: "en" },
      ],
      inverted: false,
    });
    setScaleIT([{ text: "", lower: 0 }]);
    setScaleEN([{ text: "", lower: 0 }]);
  };

  const addScale = (language: "it" | "en") => {
    if (language === "it") {
      setScaleIT((prev) => [...prev, { text: "", lower: 0 }]);
    } else {
      setScaleEN((prev) => [...prev, { text: "", lower: 0 }]);
    }
  };

  const changeScale = (
    index: number,
    value: any,
    key: string,
    language: "it" | "en",
  ) => {
    if (language === "it") {
      setScaleIT((prev) =>
        prev.map((s, i) => (i === index ? { ...s, [key]: value } : s)),
      );
    } else {
      setScaleEN((prev) =>
        prev.map((s, i) => (i === index ? { ...s, [key]: value } : s)),
      );
    }
  };

  return (
    <div
      className={`${
        show ? "" : "hidden"
      } inset-0 z-50 my-4 flex h-full w-full items-center justify-center overflow-y-scroll py-5`}
    >
      <div className="fixed inset-0 transition-opacity" aria-hidden="true">
        <div className="absolute inset-0 bg-black opacity-75"></div>
      </div>
      <div className="w-full transform overflow-hidden rounded-lg bg-card shadow-xl transition-all sm:max-w-4xl">
        <form onSubmit={handleSubmit} className="p-4">
          <h1 className="mb-2 text-lg font-semibold">Aggiungi Costrutto</h1>
          <label htmlFor="title" className="mb-2 block">
            Nome in inglese:
            <input
              type="text"
              id="text"
              value={construct.name_id}
              onChange={(e) =>
                setConstruct({ ...construct, name_id: e.target.value })
              }
              className="mt-1 w-full rounded-md border-primary bg-base-200 text-base-content"
              required
            />
          </label>

          <label htmlFor="tags" className="mb-2 block">
            Invertito:
            <input
              type="checkbox"
              id="tags"
              checked={construct.inverted}
              onChange={(e) =>
                setConstruct({ ...construct, inverted: e.target.checked })
              }
              className="mt-1 w-full rounded-md border-primary bg-base-200 text-primary"
            />
          </label>

          {/* Italian Section */}
          <h2 className="mt-4 text-lg font-semibold">*Italiano*</h2>
          <label className="mb-2 block">
            Nome:
            <input
              type="text"
              value={specIT.name}
              onChange={(e) => setSpecIT({ ...specIT, name: e.target.value })}
              className="mt-1 w-full rounded-md border-primary bg-base-200 text-base-content"
              required
            />
          </label>
          <label className="mb-2 block">
            Abstract:
            <input
              type="text"
              value={specIT.abstract}
              onChange={(e) =>
                setSpecIT({ ...specIT, abstract: e.target.value })
              }
              className="mt-1 w-full rounded-md border-primary bg-base-200 text-base-content"
              required
            />
          </label>
          <label className="mb-2 block">
            Descrizione:
            <textarea
              value={specIT.description}
              onChange={(e) =>
                setSpecIT({ ...specIT, description: e.target.value })
              }
              className="mt-1 w-full rounded-md border-primary bg-base-200 text-base-content"
              required
            />
          </label>

          <h3 className="text-md mt-2 font-semibold">Scale:</h3>
          {scaleIT.map((s, index) => (
            <div key={index} className="mb-2 flex items-center">
              <input
                type="text"
                value={s.text}
                onChange={(e) =>
                  changeScale(index, e.target.value, "text", "it")
                }
                placeholder="Text"
                className="mt-1 w-full rounded-md border-primary bg-base-200 text-base-content"
                required
              />
              <input
                type="number"
                value={s.lower}
                onChange={(e) =>
                  changeScale(index, Number(e.target.value), "lower", "it")
                }
                placeholder="Lower"
                className="ml-2 mt-1 w-24 rounded-md border-primary bg-base-200 text-base-content"
                required
              />
              <Button
                type="button"
                variant="destructive"
                onClick={() =>
                  setScaleIT((prev) => prev.filter((_, i) => i !== index))
                }
                className="ml-2"
              >
                <AiFillDelete />
              </Button>
            </div>
          ))}
          <button
            type="button"
            onClick={() => addScale("it")}
            className="mb-4 rounded-md bg-primary px-2 py-1 text-base-content"
          >
            Aggiungi Scala
          </button>

          {/* English Section */}
          <h2 className="mt-4 text-lg font-semibold">English</h2>
          <label className="mb-2 block">
            Name:
            <input
              type="text"
              value={specEN.name}
              onChange={(e) => setSpecEN({ ...specEN, name: e.target.value })}
              className="mt-1 w-full rounded-md border-primary bg-base-200 text-base-content"
              required
            />
          </label>
          <label className="mb-2 block">
            Abstract:
            <input
              type="text"
              value={specEN.abstract}
              onChange={(e) =>
                setSpecEN({ ...specEN, abstract: e.target.value })
              }
              className="mt-1 w-full rounded-md border-primary bg-base-200 text-base-content"
            />
          </label>
          <label className="mb-2 block">
            Description:
            <textarea
              value={specEN.description}
              onChange={(e) =>
                setSpecEN({ ...specEN, description: e.target.value })
              }
              className="mt-1 w-full rounded-md border-primary bg-base-200 text-base-content"
            />
          </label>

          <h3 className="text-md mt-2 font-semibold">Scale:</h3>
          {scaleEN.map((s, index) => (
            <div key={index} className="mb-2 flex items-center">
              <input
                type="text"
                value={s.text}
                onChange={(e) =>
                  changeScale(index, e.target.value, "text", "en")
                }
                placeholder="Text"
                className="mt-1 w-full rounded-md border-primary bg-base-200 text-base-content"
              />
              <input
                type="number"
                value={s.lower}
                onChange={(e) =>
                  changeScale(index, Number(e.target.value), "lower", "en")
                }
                placeholder="Lower"
                className="ml-2 mt-1 w-24 rounded-md border-primary bg-base-200 text-base-content"
              />
              <Button
                type="button"
                variant="destructive"
                onClick={() =>
                  setScaleEN((prev) => prev.filter((_, i) => i !== index))
                }
                className="ml-2"
              >
                <AiFillDelete />
              </Button>
            </div>
          ))}
          <Button
            type="button"
            onClick={() => addScale("en")}
            className="mb-4 rounded-md bg-primary px-2 py-1 text-base-content"
          >
            Add Scale
          </Button>

          <div className="flex justify-end">
            <Button
              variant={"outline"}
              onClick={onClose}
              className="mr-2 rounded-md bg-base-100 px-4 py-2"
            >
              Annulla
            </Button>
            <Button
              onClick={handleSubmit}
              className="rounded-md bg-primary px-4 py-2 text-base-content"
            >
              Salva
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}
