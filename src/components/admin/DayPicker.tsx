"use client";
import React, { useContext, useEffect, useState } from "react";
import "@wojtekmaj/react-daterange-picker/dist/DateRangePicker.css";
import "react-calendar/dist/Calendar.css";
// import DateRangePicker from "@wojtekmaj/react-daterange-picker";
import { BsFillCalendarEventFill } from "react-icons/bs";
import { AiOutlineClose } from "react-icons/ai";
import { LanguageContext } from "../language-provider";
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from "@/components/ui/select";
import {
  Popover,
  PopoverTrigger,
  PopoverContent,
} from "@/components/ui/popover";
import { Calendar } from "@/components/ui/calendar";

type ValuePiece = Date | null;
type Value = ValuePiece | [ValuePiece, ValuePiece];

const PlusButtonComponent: React.FC<{ onClick: () => void }> = ({
  onClick,
}) => (
  <button
    onClick={onClick}
    className="ml-4 h-full pb-2 align-middle text-3xl font-bold"
  >
    +
  </button>
);

const minDate = new Date(2024, 0, 1);

export default function AdminDayPicker({
  colors,
  onDivsChange, // New prop to handle divs change in parent component
}: {
  colors: string[];
  onDivsChange: (divs: DataRange[]) => void;
}) {
  const { translations } = useContext(LanguageContext);
  const [divs, setDivs] = useState<DataRange[]>([]);
  const [divValues, setDivValues] = useState<number[]>([90, 30]);
  const [hoverIndex, setHoverIndex] = useState<number | null>(null);
  const [showDateRange, setShowDateRange] = useState([false, false]);

  const addDiv = () => {
    if (divValues.length >= 2) return;
    setDivValues([...divValues, 90]);
  };

  const handleDateRangeChange = (index: number, dateRange: Value) => {
    if (!Array.isArray(dateRange)) {
      return;
    }
    const parsedDateRange = dateRange.map((date) => {
      if (date instanceof Date) {
        return date.toISOString();
      } else {
        return null;
      }
    });
    const updatedDivs = [...divs];
    updatedDivs[index] = {
      start: parsedDateRange[0] ? new Date(parsedDateRange[0]) : new Date(),
      end: parsedDateRange[1] ? new Date(parsedDateRange[1]) : new Date(),
    };
    setDivs(updatedDivs);
    console.log(updatedDivs);
    onDivsChange(updatedDivs);
  };

  const handleDeleteDiv = (index: number) => {
    const updatedDivs = [...divValues];
    updatedDivs.splice(index, 1);
    setDivValues(updatedDivs);
  };

  function changeDateRange(value: string, index: number) {
    let setShow = false;
    if (value === "0") {
      setShow = true;
    } else {
      const updatedDivs = [...divs];
      const end_date = new Date();
      const start_date = new Date(
        end_date.setDate(end_date.getDate() - parseInt(value)),
      );
      updatedDivs[index] = {
        start: start_date,
        end: new Date(),
      };
      setDivs(updatedDivs);
      onDivsChange(updatedDivs);
    }
    setShowDateRange((prev) => {
      const updated = [...prev];
      updated[index] = setShow;
      return updated;
    });
  }

  const handleShadcnRange = (
    index: number,
    range: { from?: Date; to?: Date },
  ) => {
    const updatedDivs = [...divs];
    if (range.from && range.to) {
      updatedDivs[index] = {
        start: new Date(range.from),
        end: new Date(range.to),
      };
      setDivs(updatedDivs);
      onDivsChange(updatedDivs);
    }
  };

  useEffect(() => {
    const updatedDivs = divValues.map((value) => {
      const end_date = new Date();
      const start_date = new Date(end_date.setDate(end_date.getDate() - value));
      return {
        start: start_date,
        end: new Date(),
      };
    });
    setDivs(updatedDivs);
    onDivsChange(updatedDivs);
  }, [divValues]);

  return (
    <div className="flex flex-col lg:flex-row">
      {divValues.map((_, index) => (
        <div key={index}>
          <div className="ml-4 mt-1 flex items-center">
            <button
              style={{
                backgroundColor: colors[index],
              }}
              className="relative mr-2 h-6 w-8 rounded-xl"
              onMouseEnter={() => setHoverIndex(index)}
              onMouseLeave={() => setHoverIndex(null)}
            >
              {hoverIndex === index && (
                <button
                  className="absolute right-0 top-0 flex h-6 w-6 items-center justify-center rounded-full bg-base-200 text-xs font-bold text-base-content hover:bg-card/[0.5]"
                  onClick={() => handleDeleteDiv(index)}
                >
                  ×
                </button>
              )}
            </button>
            <Select
              onValueChange={(value) => {
                changeDateRange(value, index);
              }}
              defaultValue={String(divValues[index])}
            >
              <SelectTrigger className="min-w-fit rounded-md border border-secondary bg-base-100 px-8 py-1">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="7">7 {translations.days}</SelectItem>
                <SelectItem value="30">30 {translations.days}</SelectItem>
                <SelectItem value="90">90 {translations.days}</SelectItem>
                <SelectItem value="180">180 {translations.days}</SelectItem>
                <SelectItem value="0">
                  {translations.select_interval}
                </SelectItem>
              </SelectContent>
            </Select>
            {showDateRange[index] && (
              <Popover>
                <PopoverTrigger className="ml-2 text-primary">
                  <BsFillCalendarEventFill />
                </PopoverTrigger>
                <PopoverContent className="p-0" align="start">
                  <Calendar
                    mode="range"
                    selected={{
                      from: divs[index]?.start,
                      to: divs[index]?.end,
                    }}
                    onSelect={(range: any) => handleShadcnRange(index, range)}
                  />
                </PopoverContent>
              </Popover>
            )}
          </div>
        </div>
      ))}
      {divValues.length < 2 && <PlusButtonComponent onClick={addDiv} />}
    </div>
  );
}
