import Link from "next/link";
import React, { useEffect, useState } from "react";
import AppleStyleBars from "./AppleStyleBars";
import { getBarColor } from "@/utils/color_mapping";
import { LastValue } from "./HomeBentoBoxes";

export default function VerticalBentoBox({
  constructs,
  lastValues,
  lang,
}: Readonly<{
  constructs: ConstructDB;
  lastValues: LastValue[] | undefined;
  lang: string;
}>) {
  const [name, setName] = useState<string>("");
  const [abstract, setAbstract] = useState<string>("");
  const [inverted, setInverted] = useState<boolean>(false);
  const [loading, setLoading] = useState<boolean>(true);
  const [constrValues, setConstrValues] = useState<
    {
      progress: number;
      label: string;
      className?: string;
      containerClassName?: string;
    }[]
  >([]);

  useEffect(() => {
    const prepareValues = async () => {
      lastValues?.sort((a, b) => a.date.localeCompare(b.date));
      const tmp = [];
      if (lastValues && lastValues.length > 0) {
        for (let i = 0; i < lastValues.length; i++) {
          const color = getBarColor({
            percentage: lastValues[i].value,
            inverted,
          });
          tmp.push({
            progress: lastValues[i].value,
            label: lastValues[i].label,
            className: "rounded-md " + color,
          });
        }
      }
      setConstrValues(tmp);
      setLoading(false);
    };

    const construct = constructs.construct.find((c) => c.language === lang);
    if (construct) {
      setName(construct.name ?? "");
      setAbstract(construct.abstract ?? "");
      setInverted(constructs.inverted);
    }

    prepareValues();
  }, [constructs, lastValues, lang, inverted]);

  return (
    <Link
      href={`/client/detail/${constructs.name_id}`}
      className="row-span-2 flex h-full flex-col justify-between rounded-2xl bg-card px-3 pb-7 pt-5 lg:rounded-3xl lg:p-6"
    >
      <div className="mx-auto flex h-fit w-full flex-col content-center">
        <div className="mb-0">
          <h2
            className={`mb-0 break-words font-black leading-tight text-base-content lg:mb-5 ${
              name.length > 12
                ? "mt-1.5 text-[1.20rem] md:text-3xl lg:text-4xl"
                : name.length > 7
                  ? "mt-1.5 text-[1.35rem] md:text-5xl lg:text-6xl"
                  : "text-4xl md:text-6xl lg:text-7xl"
            } md:text-5xl lg:text-5xl`}
          >
            {name}
          </h2>

          <p className="md:text-md pt-2 text-sm font-extralight text-base-content/[0.6] md:text-xl lg:text-xl">
            {abstract != null && abstract.length > 100
              ? abstract?.substring(0, 100) + "..."
              : (abstract ?? "")}
          </p>
        </div>
      </div>
      <div className="justify-end md:p-4">
        <div className="grid w-full place-items-center rounded-full">
          {!loading && lastValues && lastValues?.length > 0 && (
            <AppleStyleBars items={constrValues} inverted={inverted} />
          )}
        </div>
      </div>
    </Link>
  );
}
