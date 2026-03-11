import { AiFillDelete } from "react-icons/ai";
import { BiEditAlt } from "react-icons/bi";
import { AiFillCopy } from "react-icons/ai";
import { MdDragIndicator } from "react-icons/md";
import React from "react";
import { Tooltip } from "react-tooltip";
import { deleteQuestionDB } from "@/fetch/quizFetch";
import { DragDropContext, Droppable, Draggable } from "@hello-pangea/dnd";

export default function QuestionsTable({
  questions,
  setQuestions,
  openModal,
  reorderQuestions,
}: {
  questions: Question[];
  setQuestions: (updatedQuestions: Question[]) => void; // Callback function type
  openModal: (activeQuestion: Question, modify: boolean) => void;
  reorderQuestions: (updatedQuestions: Question[]) => void;
}) {
  const [modifyModal, setModifyModal] = React.useState<Question | undefined>(
    undefined,
  );

  const showModifyModal = (question: Question) => {
    setModifyModal(question);
  };

  const handleEditQuestion = (updatedQuestion: Question) => {
    // Update the question in the parent component
    const updatedQuestions = questions.map((q) =>
      q._id === updatedQuestion._id ? updatedQuestion : q,
    );
    setQuestions(updatedQuestions);
  };

  const duplicateQuestion = (question: Question) => {
    const newQuestion = { ...question, id: Math.random().toString() };
    setQuestions([...questions, newQuestion]);
    openModal(newQuestion, false);
  };

  const deleteQuestion = async (question: Question) => {
    deleteQuestionDB(question)
      .then((res) => {
        if (res?.status === 200) {
          const updatedQuestions = questions.filter(
            (q) => q._id !== question._id,
          );
          setQuestions(updatedQuestions);
        }
      })
      .catch((error) => {
        console.error("Error deleting question", error);
      });
  };

  const handleDragEnd = (result: any) => {
    if (!result.destination) return;

    const items = Array.from(questions);
    const [reorderedItem] = items.splice(result.source.index, 1);
    items.splice(result.destination.index, 0, reorderedItem);
    console.log("items", items);
    reorderQuestions(items);
  };

  return (
    <div className="mt-8 flow-root pb-16">
      <div className="-mx-4 -my-2 overflow-x-auto sm:-mx-6 lg:-mx-8">
        <div className="inline-block min-w-full py-2 align-middle sm:px-6 lg:px-8">
          <table className="min-w-full divide-y divide-gray-300">
            <thead>
              <tr>
                <th scope="col" className="w-10"></th>
                <th
                  scope="col"
                  className="py-3.5 pl-4 pr-3 text-left text-sm font-semibold text-primary sm:pl-0"
                >
                  Domanda
                </th>
                <th
                  scope="col"
                  className="px-3 py-3.5 text-left text-sm font-semibold text-primary"
                >
                  Costrutto
                </th>
                <th
                  scope="col"
                  className="px-3 py-3.5 text-left text-sm font-semibold text-primary"
                >
                  Peso
                </th>
                <th
                  scope="col"
                  className="px-3 py-3.5 text-left text-sm font-semibold text-primary"
                >
                  Tipo
                </th>
                <th scope="col" className="relative py-3.5 pl-3 pr-4 sm:pr-0">
                  <span className="sr-only">Edit</span>
                </th>
              </tr>
            </thead>
            <DragDropContext onDragEnd={handleDragEnd}>
              <Droppable droppableId="questions">
                {(provided) => (
                  <tbody
                    {...provided.droppableProps}
                    ref={provided.innerRef}
                    className="divide-y divide-gray-200"
                  >
                    {questions.map((q, index) => (
                      <Draggable
                        key={q._id}
                        draggableId={q._id || index + ""}
                        index={index}
                      >
                        {(provided, snapshot) => (
                          <tr
                            ref={provided.innerRef}
                            {...provided.draggableProps}
                            className={snapshot.isDragging ? "bg-base-200" : ""}
                          >
                            <td className="w-10 pl-4">
                              <div {...provided.dragHandleProps}>
                                <MdDragIndicator className="h-5 w-5 cursor-grab text-primary" />
                              </div>
                            </td>
                            <td className="whitespace-nowrap py-4 pl-4 pr-3 text-sm font-medium text-primary sm:pl-0">
                              {q.text}
                            </td>
                            <td className="whitespace-nowrap px-3 py-4 text-sm text-base-content">
                              {q.constructName}
                            </td>
                            <td className="whitespace-nowrap px-3 py-4 text-sm text-base-content">
                              {q.constructWeight}
                            </td>
                            <td className="whitespace-nowrap px-3 py-4 text-sm text-base-content">
                              {q.answerType}
                            </td>
                            <td className="relative whitespace-nowrap py-4 pl-3 pr-4 text-right text-sm font-medium sm:pr-0">
                              <button
                                onClick={() => duplicateQuestion(q)}
                                className="cursor-pointer text-primary hover:text-secondary"
                                data-tooltip-id="tooltip"
                                data-tooltip-content="Duplica domanda"
                              >
                                <AiFillCopy />
                              </button>
                            </td>
                            <td className="relative whitespace-nowrap py-4 pl-3 pr-4 text-right text-sm font-medium sm:pr-0">
                              <button
                                onClick={() => openModal(q, true)}
                                className="cursor-pointer text-primary hover:text-secondary"
                                data-tooltip-id="tooltip"
                                data-tooltip-content="Modifica domanda"
                              >
                                <BiEditAlt />
                              </button>
                            </td>
                            <td className="relative whitespace-nowrap py-4 pl-3 pr-4 text-right text-sm font-medium sm:pr-0">
                              <button
                                onClick={() => deleteQuestion(q)}
                                className="cursor-pointer text-primary hover:text-secondary"
                                data-tooltip-id="tooltip"
                                data-tooltip-content="Elimina domanda"
                              >
                                <AiFillDelete />
                              </button>
                            </td>
                          </tr>
                        )}
                      </Draggable>
                    ))}
                    {provided.placeholder}
                  </tbody>
                )}
              </Droppable>
            </DragDropContext>
          </table>
        </div>
      </div>
      <Tooltip id="tooltip" />
    </div>
  );
}
