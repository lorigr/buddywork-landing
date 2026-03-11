import {
  addParticipant,
  deleteParticipant,
  fetchParticipants,
} from "@/fetch/admin/evaluation";
import { EvaluationPartecipant } from "@/static/evaluation_quiz";
import { useEffect, useState } from "react";
import { AiFillDelete } from "react-icons/ai";
import { toast } from "sonner";
import { Button } from "../ui/button";
import { se } from "date-fns/locale";

export default function PartecipantLists({
  quiz_id,
  setPartecipantNumber,
}: {
  quiz_id: string;
  setPartecipantNumber: (number: number) => void;
}) {
  const [role, setRole] = useState<string>();
  const [name, setName] = useState<string>();
  const [people, setPeople] = useState<EvaluationPartecipant[]>([]);

  const addNewPerson = () => {
    if (!role || !name) {
      toast.warning("Completare tutti i campi");
    }
    if (role && name) {
      const newPerson = { role, name };
      addParticipant(quiz_id, newPerson).then((res) => {
        if (res?.status === 200) {
          toast.success("Persona aggiunta con successo");
          setPartecipantNumber(people.length + 1);
          setPeople([...people, newPerson]);
          setRole("");
          setName("");
        } else {
          toast.error("Errore durante l'aggiunta della persona");
        }
      });
    }
  };

  const deletePerson = (index: number) => {
    deleteParticipant(quiz_id, people[index]).then((res) => {
      if (res?.status === 200) {
        toast.success("Persona rimossa con successo");
        const updatedPeople = people.filter((_, i) => i !== index);
        setPeople(updatedPeople);
        setPartecipantNumber(updatedPeople.length);
      } else {
        toast.error("Errore durante la rimozione della persona");
      }
    });
  };

  useEffect(() => {
    fetchParticipants(quiz_id).then((res) => {
      if (res?.status === 200) {
        res.json().then((data) => {
          setPeople(data);
          setPartecipantNumber(data.length);
        });
      }
    });
  }, [quiz_id]);

  return (
    <div className="mb-6 rounded-b-xl bg-base-200/[0.5] px-4 py-5 text-center lg:px-10">
      <div className="flex items-center justify-center space-x-4">
        <input
          type="text"
          placeholder="Ruolo (medico, RSPP, etc.)"
          className="w-full max-w-xs rounded border border-base-300 bg-base-100 p-2"
          value={role}
          onChange={(e) => setRole(e.target.value)}
        />
        <input
          type="text"
          placeholder="Nome"
          className="w-full max-w-xs rounded border border-base-300 bg-base-100 p-2"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
      </div>
      <Button className="mt-2" onClick={addNewPerson}>
        Aggiungi
      </Button>
      <div className="mt-4 space-y-2">
        {people.map((person, index) => (
          <div
            key={index}
            className="flex transform items-center justify-between rounded-lg bg-base-100 p-3 transition-transform"
          >
            <span className="font-semibold text-base-content">{`${person.role}: ${person.name}`}</span>
            <Button variant={"destructive"} onClick={() => deletePerson(index)}>
              <AiFillDelete />
            </Button>
          </div>
        ))}
      </div>
    </div>
  );
}
