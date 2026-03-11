"use client";
import React, { use, useContext, useEffect, useState } from "react";
import "@wojtekmaj/react-daterange-picker/dist/DateRangePicker.css";
import "react-calendar/dist/Calendar.css";
import DateRangePicker from "@wojtekmaj/react-daterange-picker";
import { BsFillCalendarEventFill } from "react-icons/bs";
import { AiOutlineClose } from "react-icons/ai";
import posthog from "posthog-js";
import { LanguageContext } from "../language-provider";

type ValuePiece = Date | null;
type Value = ValuePiece | [ValuePiece, ValuePiece];

const minDate = new Date(2024, 0, 1);

export default function DataRange({
  onDivsChange, // New prop to handle divs change in parent component
}: {
  onDivsChange: (divs: DataRange[]) => void;
}) {
  const { translations } = useContext(LanguageContext);
  const [divs, setDivs] = useState<DataRange[]>([]);
  const [divValues, setDivValues] = useState<number[]>([180]);
  const [showDateRange, setShowDateRange] = useState([false, false]);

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
    } else if (value === "all") {
      const updatedDivs = [...divs];
      updatedDivs[index] = {
        start: new Date(2024, 0, 1),
        end: new Date(),
      };
      setDivs(updatedDivs);
      onDivsChange(updatedDivs);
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
    <div className="flex w-full flex-col">
      {divValues.map((_, index) => (
        <div key={index}>
          <div className="mx-auto mb-2 flex flex-col items-center justify-center space-x-3 space-y-3 lg:flex-row ">
            <select
              onChange={(e) => {
                posthog.capture("date_range_selected", {
                  value: e.target.value,
                });
                if (e.target.value === "all") {
                  changeDateRange("all", index);
                } else {
                  changeDateRange(e.target.value, index);
                }
              }}
              defaultValue="180"
              className="min-w-fit rounded-md border border-secondary bg-base-100 px-8 py-1"
            >
              <option value="30">{translations["30_days"]}</option>
              <option value="90">{translations["90_days"]}</option>
              <option value="180">{translations["180_days"]}</option>
              <option value="all">{translations.all_until_now}</option>
            </select>
            {showDateRange[index] && (
              <div className="pb-3">
                <DateRangePicker
                  onChange={(dateRange) =>
                    handleDateRangeChange(index, dateRange as Value)
                  }
                  value={[divs[index]?.start, divs[index]?.end]}
                  minDate={minDate}
                  calendarIcon={
                    <BsFillCalendarEventFill className="text-primary" />
                  }
                  clearIcon={<AiOutlineClose className="text-primary" />}
                />
              </div>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}
