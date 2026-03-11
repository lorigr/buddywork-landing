import { deleteEventDB } from "@/fetch/diary";
import { getIconByCategory } from "@/static/static_objects";
import React, { useContext } from "react";
import { toast } from "sonner";
import { LanguageContext } from "../language-provider";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Trash } from "lucide-react";

export default function DiaryCard({
  event,
  mutate,
  company,
}: {
  event: DiaryEvent;
  mutate: () => void;
  company: boolean;
}) {
  const { translations } = useContext(LanguageContext);
  const handleDelete = (id: string) => {
    toast.warning(translations.sure_delete_event, {
      action: {
        label: translations.delete,
        onClick: () => deleteEvent(id),
      },
    });
  };

  const deleteEvent = (id: string) => {
    deleteEventDB(id, company).then((res) => {
      if (res?.status === 200) {
        toast.success("Evento eliminato");
        mutate();
      }
    });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{ duration: 0.2 }}
      key={event._id}
      className="w-full"
    >
      <Card className="my-2 overflow-hidden border-none bg-card py-1 backdrop-blur-sm transition-all duration-300 lg:py-2">
        <CardHeader className="p-4 pb-0">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="rounded-full bg-primary/10 p-2 text-primary">
                {React.createElement(
                  getIconByCategory(event.category, company),
                  {
                    className: "h-6 w-6 lg:h-7 lg:w-7",
                  },
                )}
              </div>
              <p className="lg:text-md text-sm font-medium text-base-content/[0.6]">
                {new Date(event.date).toLocaleDateString("it-IT", {
                  day: "2-digit",
                  month: "2-digit",
                  year: "numeric",
                })}
              </p>
            </div>
            <Button
              onClick={() => handleDelete(event._id!)}
              variant="ghost"
              size="icon"
              className="h-8 w-8 rounded-sm text-red-400 hover:bg-red-100/10 hover:text-red-500"
            >
              <Trash className="h-5 w-5" />
              <span className="sr-only">Delete event</span>
            </Button>
          </div>
        </CardHeader>
        <CardContent className="p-4 pt-2">
          <h3 className="text-lg font-semibold text-primary md:text-xl lg:text-2xl">
            {event.title}
          </h3>
          <p className="mt-1 line-clamp-3 text-sm text-base-content/90 md:text-base">
            {event.description}
          </p>
        </CardContent>
      </Card>
    </motion.div>
  );
}
