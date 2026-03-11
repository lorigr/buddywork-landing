import Link from "next/link";
import React from "react";
import { duplicateQuizDB } from "@/fetch/quizFetch";
import { useRouter } from "next/navigation";

export default function QuizTable({ quizzes }: { quizzes: Quiz[] }) {
  const router = useRouter();

  const handleDuplicate = async (quiz: Quiz) => {
    try {
      const res = await duplicateQuizDB(quiz);
      if (res && res.status === 200) {
        // Refresh the page to show the new quiz
        router.refresh();
      }
    } catch (error) {
      console.error("Error duplicating quiz:", error);
    }
  };

  return (
    <div className="mt-8 flow-root">
      <div className="-mx-4 -my-2 overflow-x-auto sm:-mx-6 lg:-mx-8">
        <div className="inline-block min-w-full py-2 align-middle sm:px-6 lg:px-8">
          <table className="min-w-full divide-y divide-gray-300">
            <thead>
              <tr>
                <th
                  scope="col"
                  className="py-3.5 pl-4 pr-3 text-left text-sm font-semibold text-primary sm:pl-0"
                >
                  Titolo
                </th>
                <th
                  scope="col"
                  className="px-3 py-3.5 text-left text-sm font-semibold text-primary"
                >
                  Tipo
                </th>
                <th
                  scope="col"
                  className="px-3 py-3.5 text-left text-sm font-semibold text-primary"
                >
                  Durata (min)
                </th>
                <th
                  scope="col"
                  className="px-3 py-3.5 text-left text-sm font-semibold text-primary"
                >
                  Tags
                </th>
                <th scope="col" className="relative py-3.5 pl-3 pr-4 sm:pr-0">
                  <span className="sr-only">Edit</span>
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {quizzes.map((q) => (
                <tr key={q.title.toString()}>
                  <td
                    className={`whitespace-nowrap py-4 pl-4 pr-3 text-sm font-medium sm:pl-0 ${
                      q.visible ? "text-primary" : "text-gray-500"
                    }`}
                  >
                    {q.title}
                  </td>
                  <td className="whitespace-nowrap px-3 py-4 text-sm text-base-content">
                    {q.type}
                  </td>
                  <td className="whitespace-nowrap px-3 py-4 text-sm text-base-content">
                    {String(q.timeRequired)}
                  </td>
                  <td className="whitespace-nowrap px-3 py-4 text-sm text-base-content">
                    {q.tags[0]} - {q.tags[1]}
                  </td>
                  <td className="relative whitespace-nowrap py-4 pl-3 pr-4 text-right text-sm font-medium text-primary sm:pr-0">
                    <button
                      onClick={() => handleDuplicate(q)}
                      className="mr-8 cursor-pointer text-primary hover:text-secondary"
                    >
                      Duplica
                    </button>
                    <Link
                      href={`/client/system/quiz/${q.title}`}
                      className="mr-4 cursor-pointer text-primary hover:text-secondary"
                    >
                      Modifica
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
