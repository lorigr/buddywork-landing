import React, { useContext, useState, useMemo } from "react";
import { openFeedbacksFetcher } from "@/fetch/feedbackFetch";
import { format } from "date-fns";
import { Skeleton } from "@/components/ui/skeleton";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { LanguageContext } from "../language-provider";
import AdminSectionTitle from "./AdminSectionTitle";
import DataRange from "./DateRange";
import useSWR from "swr";

interface OpenFeedbackTableProps {
  companyId: string | undefined;
}

interface DataRange {
  start: Date;
  end: Date;
}

export default function OpenFeedbackTable({
  companyId,
}: OpenFeedbackTableProps) {
  const { translations } = useContext(LanguageContext);
  const [dateRanges, setDateRanges] = useState<DataRange[]>([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(10);

  const { data: feedbacks, isLoading } = useSWR(
    companyId ? `/api/feedback?companyId=${companyId}` : null,
    openFeedbacksFetcher,
  );

  const filteredFeedbacks = useMemo(() => {
    if (!feedbacks || !dateRanges.length) return feedbacks;

    return feedbacks.filter((feedback: OpenFeedback) => {
      const feedbackDate = new Date(feedback.date);
      return dateRanges.some(
        (range) => feedbackDate >= range.start && feedbackDate <= range.end,
      );
    });
  }, [feedbacks, dateRanges]);

  const paginationData = useMemo(() => {
    const items = filteredFeedbacks || feedbacks || [];
    const totalItems = items.length;
    const totalPages = Math.ceil(totalItems / itemsPerPage);
    const startIndex = (currentPage - 1) * itemsPerPage;
    const endIndex = startIndex + itemsPerPage;
    const currentItems = items.slice(startIndex, endIndex);

    return {
      currentItems,
      totalItems,
      totalPages,
      startIndex,
      endIndex: Math.min(endIndex, totalItems),
    };
  }, [filteredFeedbacks, feedbacks, currentPage, itemsPerPage]);

  if (isLoading) {
    return (
      <div className="">
        <Card className="p-4">
          <div className="space-y-3">
            <Skeleton className="h-10 w-full" />
            <Skeleton className="h-28 w-full" />
            <Skeleton className="h-28 w-full" />
          </div>
        </Card>
      </div>
    );
  }

  return (
    <div className="mt-8">
      {companyId && feedbacks && feedbacks.length > 0 && (
        <>
          <AdminSectionTitle
            title={translations.feedback_title}
            description={translations.feedback_description}
          />

          <div className="mb-4">
            <DataRange onDivsChange={setDateRanges} />
          </div>

          <Card className="overflow-x-auto border-none px-2 py-4">
            <div className="mb-4 flex items-end justify-end">
              <div className="flex items-center gap-2">
                <span className="text-sm text-base-content">
                  {translations.results_page}
                </span>
                <select
                  value={itemsPerPage.toString()}
                  onChange={(e) => {
                    setItemsPerPage(Number(e.target.value));
                    setCurrentPage(1);
                  }}
                  className="w-20 rounded-md border border-muted bg-base-100 p-2 text-sm text-base-content outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
                >
                  <option value="5">5</option>
                  <option value="10">10</option>
                  <option value="25">25</option>
                  <option value="50">50</option>
                </select>
              </div>
            </div>

            <table className="w-full border-none">
              <thead>
                <tr className="border-b border-b-muted/50">
                  <th className="p-3 text-left text-lg font-bold text-primary">
                    {translations.date}
                  </th>
                  <th className="p-3 text-left text-lg font-bold text-primary">
                    {translations.department}
                  </th>
                  <th className="p-3 text-left text-lg font-bold text-primary">
                    {translations.construct}
                  </th>
                  <th className="p-3 text-left text-lg font-bold text-primary">
                    {translations.text}
                  </th>
                </tr>
              </thead>
              <tbody>
                {paginationData.currentItems.map((item: OpenFeedback) => (
                  <tr
                    key={item._id}
                    className="border-b border-b-muted/30 hover:bg-muted/70"
                  >
                    <td className="p-3 text-base-content">
                      {format(new Date(item.date), "dd/MM/yyyy")}
                    </td>

                    <td className="p-3 text-base-content">{item.dept}</td>
                    <td className="p-3 text-base-content">
                      {item.scores?.[0]?.construct || "N/A"}
                    </td>
                    <td className="p-3 text-base-content">{item.feedback}</td>
                  </tr>
                ))}
              </tbody>
            </table>

            {paginationData.totalPages > 1 && (
              <div className="mt-4 flex items-center justify-center gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
                  disabled={currentPage === 1}
                >
                  {translations.prev}
                </Button>

                <div className="flex items-center gap-1">
                  {Array.from(
                    { length: paginationData.totalPages },
                    (_, i) => i + 1,
                  )
                    .filter(
                      (page) =>
                        page === 1 ||
                        page === paginationData.totalPages ||
                        Math.abs(page - currentPage) <= 1,
                    )
                    .map((page, index, array) => (
                      <React.Fragment key={page}>
                        {index > 0 && array[index - 1] !== page - 1 && (
                          <span className="px-2 text-base-content">...</span>
                        )}
                        <Button
                          variant={currentPage === page ? "default" : "outline"}
                          size="sm"
                          onClick={() => setCurrentPage(page)}
                        >
                          {page}
                        </Button>
                      </React.Fragment>
                    ))}
                </div>

                <Button
                  variant="outline"
                  size="sm"
                  onClick={() =>
                    setCurrentPage(
                      Math.min(paginationData.totalPages, currentPage + 1),
                    )
                  }
                  disabled={currentPage === paginationData.totalPages}
                >
                  {translations.next}
                </Button>
              </div>
            )}
          </Card>
        </>
      )}
    </div>
  );
}
