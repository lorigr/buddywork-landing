"use client";

import React, { useState, useEffect, use, useContext } from "react";
import { BiLeftArrow } from "react-icons/bi";
import MultiTabSelector, { Tab } from "../webapp/MultiTabSelector";
import AdminBarChart from "./AdminBarChart";
import {
  aggregateDateValues,
  getClusterByConstruct,
  GetClusterDBByConstruct,
} from "@/fetch/admin/overview";
import ConstructLineChart from "./ConstructLineChart";
import { toast } from "sonner";
import { exportClusterToCsv, exportTemporalData } from "@/utils/exportToCSV";
import DayPicker from "@/components/admin/DayPicker";
import { Button } from "../ui/button";
import { getAbstractTranslated } from "@/fetch/admin/traslation";
import { LanguageContext } from "../language-provider";
import CostructHistogram from "./CostructHistogram";
import {
  HoverCard,
  HoverCardContent,
  HoverCardTrigger,
} from "../ui/hover-card";
import { BadgeInfo } from "lucide-react";
import AiChatButton from "../webapp/AI/AiChatButton";
import { useCompanyAdminStore } from "@/store/useStore";

export default function DetailScreen({
  construct,
  translated_construct,
  colors,
  closeDetailScreen,
  company_id,
}: Readonly<{
  construct: string;
  translated_construct: string;
  colors: string[];
  closeDetailScreen: () => void;
  company_id: string | undefined;
}>) {
  const { translations } = useContext(LanguageContext);
  const tabs = [
    {
      key: "temp",
      label: translations.temporal,
    },
    {
      key: "dept",
      label: translations.by_department,
    },
    {
      key: "dist",
      label: translations.distribution,
    },
  ];

  const { selectedCompany, setSelectedCompany } = useCompanyAdminStore();

  const [clusters, setClusters] = useState<ClusterData[][] | undefined>(
    undefined,
  );
  const [dbResults, setDbResults] = useState<CompanyScores[][] | undefined>(
    undefined,
  );
  const [loading, setLoading] = useState<boolean>(true);
  const [activeTab, setActiveTab] = React.useState(tabs[0]);
  const [actualCluster, setActualCluster] = React.useState<
    globalConstructAverages | undefined
  >(undefined);
  const [oldCluster, setOldCluster] = React.useState<
    globalConstructAverages | undefined
  >(undefined);
  const [first, setFirst] = React.useState<aggregateDate[] | undefined>(
    undefined,
  );
  const [second, setSecond] = React.useState<aggregateDate[] | undefined>(
    undefined,
  );
  const [dataRange, setDataRange] = React.useState<DataRange[]>([]);

  const [abstract, setAbstract] = React.useState<String>("");
  const returndata = GetClusterDBByConstruct(dataRange, construct, company_id);

  useEffect(() => {
    if (!selectedCompany) return;
  }, [selectedCompany]);

  useEffect(() => {
    const fetchData = async () => {
      if (!returndata) return;
      const clus = returndata.processedResults;
      const resultsDB = returndata.result;
      setDbResults(resultsDB); // i risulati del db
      setClusters(clus); // per ogni costrutto ho due array, uno per i dipartimenti e uno per i valori
    };
    fetchData();
  }, [dataRange, returndata]);

  useEffect(() => {
    fitData();
  }, [clusters, dbResults]);

  useEffect(() => {
    getAbstractTranslated(construct).then((res) => {
      if (res?.status === 200) {
        res.json().then((data) => {
          setAbstract(data);
        });
      }
    });
  }, [construct]);

  function changeTab(tab: Tab) {
    setActiveTab(tab);
  }

  function fitData() {
    if (!clusters) return;
    const actual = getClusterByConstruct(construct, 0, clusters) as
      | globalConstructAverages
      | undefined;
    setActualCluster(actual);
    const old = getClusterByConstruct(construct, 1, clusters) as
      | globalConstructAverages
      | undefined;
    setOldCluster(old);
    const firstPeriod = dbResults?.[0];
    const secondPeriod = dbResults?.[1];
    // console.log("firstPeriod", firstPeriod);
    setFirst(aggregateDateValues(firstPeriod ?? []));
    setSecond(secondPeriod ? aggregateDateValues(secondPeriod) : []);
    setLoading(false);
  }

  function exportData() {
    toast.info(translations.processing_in_progress);
    if (clusters) {
      exportClusterToCsv(clusters);
    }
  }

  function exportTemporal() {
    toast.info(translations.processing_in_progress);
    if (first) {
      exportTemporalData(first);
    }
    if (second) {
      exportTemporalData(second);
    }
  }

  function handleDivsChange(dataRange: DataRange[]) {
    setDataRange(dataRange);
  }

  return (
    <>
      {loading && (
        <div className="mt-10 flex h-full w-full justify-center">
          <span className="loading loading-ball loading-lg text-primary"></span>
        </div>
      )}
      {!loading && (
        <div className="flex h-full w-full flex-col justify-center">
          <div className="mx-auto flex w-full max-w-[100rem] items-center px-4">
            <div className="flex w-full max-w-[100rem] flex-col items-center">
              <div className="flex w-full flex-row items-center">
                <button
                  className="base-content mr-5 flex aspect-square h-8 w-8 items-center rounded-full border p-[0.4rem] lg:p-2"
                  onClick={closeDetailScreen}
                >
                  <BiLeftArrow className="text-base-color aspect-square text-sm" />
                  <span className="sr-only">Back</span>
                </button>
                <h1 className="pb-4 text-4xl font-black leading-none text-primary lg:text-6xl xl:text-7xl">
                  {translated_construct}
                </h1>
                {abstract && (
                  <HoverCard>
                    <HoverCardTrigger className="">
                      <Button
                        variant={"ghost"}
                        className="ml-2 mt-1 p-0 hover:bg-background lg:ml-5 lg:mt-2"
                      >
                        <BadgeInfo className="h-6 w-6 text-base-content/[0.7] lg:h-8 lg:w-8" />
                      </Button>
                    </HoverCardTrigger>
                    <HoverCardContent className="w-80 border-none bg-card/[0.7] p-4 text-base-content backdrop-blur-xl lg:w-[50rem]">
                      <p>{abstract}</p>
                    </HoverCardContent>
                  </HoverCard>
                )}
              </div>
            </div>
          </div>
          <div className="mx-auto w-full">
            <MultiTabSelector tabs={tabs} changeTab={changeTab} />
            <div className="ml-0 mt-9 flex w-full max-w-7xl justify-start rounded-xl lg:justify-items-start">
              <DayPicker colors={colors} onDivsChange={handleDivsChange} />
            </div>
            <div className="mt-1 flex flex-1 items-center justify-center">
              {activeTab.key === "dept" && (
                <div className="mx-auto w-full max-w-[90rem] px-3">
                  <AdminBarChart
                    constructs={actualCluster}
                    oldConstructs={oldCluster}
                    colors={colors}
                    detail={true}
                  />
                </div>
              )}
              {activeTab.key === "temp" && (
                <div className="mx-auto w-full max-w-[90rem] px-3">
                  <ConstructLineChart
                    colors={colors}
                    firstPeriod={first}
                    secondPeriod={second}
                  />
                </div>
              )}
              {activeTab.key === "dist" && (
                <div className="mx-auto w-full max-w-[90rem] px-3">
                  <CostructHistogram
                    data={dbResults}
                    colors={colors}
                    data_range={dataRange}
                    construct={construct}
                  />
                </div>
              )}
            </div>
          </div>
          <AiChatButton />

          <div className="mx-auto mt-20 flex w-full flex-col items-center justify-center gap-4 pb-10 lg:flex-row lg:gap-6">
            <Button
              variant={"outline"}
              onClick={exportData}
              className="w-[80%] max-w-[300px] lg:w-auto"
            >
              {translations.export_bar_chart} (.csv)
            </Button>
            <Button
              variant={"outline"}
              onClick={exportTemporal}
              className="w-[80%] max-w-[300px] lg:w-auto"
            >
              {translations.export_temporal_chart} (.csv)
            </Button>
          </div>
        </div>
      )}
    </>
  );
}
