"use client";
import React, { useContext } from "react";
import AdminGlobalChart from "./AdminGlobalChart";
import AdminRadarChart from "./AdminRadarChart";
import AdminHeatMap from "./AdminHeatMap";
import { GetAggregateData, selectConstructData } from "@/fetch/admin/overview";
import { useEffect, useState } from "react";
import { useSession } from "next-auth/react";
import DetailScreen from "./DetailScreen";
import { Zoom } from "react-awesome-reveal";
import { toast } from "sonner";
import {
  exportGeneralConstructs,
  exportClusterToCsv,
  exportAll,
} from "@/utils/exportToCSV";
import {
  getConstructLabels,
  getConstructTranslation,
  mapData,
} from "@/helpers/dataProcess";
import { Button } from "../ui/button";
import { useCompanyAdminStore } from "@/store/useStore";
import { LanguageContext } from "../language-provider";
import InteractiveCompleteSection from "../webapp/InteractiveCompleteSection";
import AiChatButton from "../webapp/AI/AiChatButton";
import PearsonMatrix from "./PearsonMatrix";
import ConstructComparisonChart from "./ConstructComparisonChart";
import AdminSectionTitle from "./AdminSectionTitle";
import AdminPageGlobalTitle from "./AdminPageGlobalTitle";
import OpenFeedbackTable from "./OpenFeedbackTable";

const dateRanges: GraphDate[] = [
  {
    start: new Date(Date.now() - 90 * 24 * 60 * 60 * 1000),
    end: new Date(),
  },
  {
    start: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000),
    end: new Date(),
  },
];

const colors = [
  "#57CC99",
  "#d5ece9",
  "#ff9a1f",
  "#f1031a",
  "#f01be6",
  "#2306eb",
  "#00cbfd",
];

const paleColors = [
  "#57CC99aa",
  "#d5ece9aa",
  "#ff9a1faa",
  "#f1031aaa",
  "#f01be6aa",
  "#2306ebaa",
  "#00cbfdaa",
];

export default function ConstructsOverview({}) {
  const { selectedCompany, setSelectedCompany } = useCompanyAdminStore();
  const { translations } = useContext(LanguageContext);
  const [userId, setUserId] = useState<string>("");
  const { data: session, status } = useSession();
  const [dataRange] = useState<DataRange[]>(dateRanges);
  const [clusters, setClusters] = useState<ClusterData[][] | undefined>(
    undefined,
  );
  const [dbResults, setDbResults] = useState<CompanyScores[][] | undefined>(
    undefined,
  );
  const [generalConstructs, setGeneralConstructs] = useState<
    GeneralConstructs[]
  >([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [activeConstruct, setActiveConstruct] = useState<string | null>(null);
  const [activeTranslatedConstruct, setActiveTranslatedConstruct] = useState<
    string | null
  >(null);
  const [l, setL] = useState<number>();
  const aggregate = GetAggregateData(dataRange, selectedCompany?.id);
  const [found_constructs, setFoundConstructs] = useState<string[]>([]);
  const [construct_names, setConstructNames] = useState<string[]>([]);

  useEffect(() => {
    if (!selectedCompany) return;
  }, [selectedCompany]);

  useEffect(() => {
    if (!session) return;
    const userIdFromSession = (session.user as { _id?: string })?._id;
    if (!userIdFromSession) return;
    setUserId(userIdFromSession);
    try {
      if (aggregate.result.length === 0) {
        setLoading(false);
        setL(0);
        return;
      }
      const clustersData = aggregate.constructDB;
      const clus = aggregate.processedResults;
      console.log("clusters", clus);
      const resultsDB = aggregate.result;
      setDbResults(resultsDB); // i risulati del db
      setClusters(clus); // per ogni costrutto ho due array, uno per i dipartimenti e uno per i valori

      const defaultConstructLabels = getConstructLabels(clustersData!);
      const translation = getConstructTranslation(
        clustersData!,
        defaultConstructLabels,
      );

      setConstructNames(translation);
      setFoundConstructs(defaultConstructLabels);

      console.log("clustersData", clustersData);
      const mappedData = mapData(clustersData, defaultConstructLabels);

      // uguale a prima ma adesso ho due array (per ogni periodo), uno per i costrutti e uno per i valori
      // console.log("generalConsructs", mappedData);
      setGeneralConstructs(mappedData);

      // serve a capire se ci sono abbastanza dati
      mappedData.forEach((construct) => {
        let l = construct.constructLabels.length;
        setL(l);
      });
      setLoading(false);
    } catch (error) {
      console.error("Error fetching constructs:", error);
    }
  }, [session, dataRange, aggregate, selectedCompany]);

  const openDetailScreen =
    (construct: string, translated_construct: string) => () => {
      setActiveConstruct(construct);
      setActiveTranslatedConstruct(translated_construct);
      if (!dbResults || !construct || !translated_construct) return;
      const cons = selectConstructData(dbResults, construct);
    };

  const closeDetailScreen = () => {
    setActiveConstruct(null);
    setActiveTranslatedConstruct(null);
  };

  function exportData() {
    toast.info(translations.exporting);
    if (clusters) {
      exportClusterToCsv(clusters);
    }
  }

  function exportGlobalData() {
    toast.info(translations.exporting);
    const ret = exportGeneralConstructs(generalConstructs);
  }
  function exportAllData() {
    toast.info(translations.exporting);
    exportAll(userId);
  }

  return (
    <>
      {loading && (
        <div className="mt-10 flex h-full w-full justify-center bg-base-100">
          <span className="loading loading-ball loading-lg text-primary"></span>
        </div>
      )}
      <>
        {!loading && l === 0 ? (
          <div className="mx-auto flex w-full max-w-4xl items-center justify-center pt-10 text-center lg:pt-24">
            <InteractiveCompleteSection
              title={translations.not_enough_data}
              subtitle={`${translations.come_back_later}`}
              image_path={"/various/dashboard.svg"}
            />
          </div>
        ) : (
          <>
            {!loading && (
              <>
                {activeConstruct == null ? (
                  <div className="mx-auto mb-2 max-w-7xl px-2">
                    <AiChatButton />
                    <AdminPageGlobalTitle constructs={generalConstructs} />
                    <div className="pb-8 pt-2">
                      <Zoom cascade triggerOnce delay={100} damping={0.3}>
                        <div className="mb-4 grid grid-cols-1 gap-4 md:grid-cols-3">
                          <div className="col-span-1 flex flex-row items-center justify-center rounded-xl bg-card px-2 py-10 shadow-lg md:col-span-2">
                            <AdminGlobalChart
                              constructs={generalConstructs}
                              colors={colors}
                            />
                          </div>
                          <div className="col-span-1 flex flex-row items-center justify-center rounded-xl bg-card px-2 py-10 shadow-lg">
                            <AdminRadarChart
                              constructs={generalConstructs}
                              colors={paleColors}
                            />
                          </div>
                        </div>
                      </Zoom>

                      <AdminSectionTitle
                        title={translations.compare_title}
                        description={translations.compare_description}
                      />
                      {/* Two charts section */}
                      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                        {/* First chart column */}
                        <ConstructComparisonChart
                          found_constructs={found_constructs}
                          construct_names={construct_names}
                          openDetailScreen={openDetailScreen}
                          clusters={clusters}
                          colors={colors}
                          isFirstChart={true}
                          activeIndex={0}
                        />

                        {/* Second chart column */}
                        <ConstructComparisonChart
                          found_constructs={found_constructs}
                          construct_names={construct_names}
                          openDetailScreen={openDetailScreen}
                          clusters={clusters}
                          colors={colors}
                          isFirstChart={false}
                          activeIndex={1}
                        />
                      </div>

                      {/* Heat Map Section */}
                      {dbResults && dbResults.length === 2 && (
                        <div>
                          <div className="mt-8">
                            <AdminSectionTitle
                              title={translations.heatmap_title}
                              description={translations.heatmap_description}
                            />
                            <div className="rounded-xl bg-card p-6">
                              <AdminHeatMap data={dbResults} />
                            </div>
                          </div>
                          {/* PEARSON Matrix Section */}
                          <div className="mt-8">
                            <AdminSectionTitle
                              title={translations.pearson_title}
                              description={translations.pearson_description}
                            />
                            <div className="rounded-xl bg-card p-6">
                              {selectedCompany?.id && (
                                <PearsonMatrix company={selectedCompany.id} />
                              )}
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                    <OpenFeedbackTable companyId={selectedCompany?.id} />
                    <div className="mt-8 flex flex-col justify-center space-y-2 pb-5 md:flex-row md:space-x-2 md:space-y-0">
                      {/* <Button
                        onClick={exportAllData}
                        className="focus:motion-preset-confetti"
                      >
                        {translations.export_the_data} (.csv)
                      </Button> */}
                      <Button
                        onClick={exportData}
                        variant={"outline"}
                        className="btn btn-neutral"
                      >
                        {translations.export_construct_data} (.csv)
                      </Button>
                      <Button
                        onClick={exportGlobalData}
                        variant={"outline"}
                        className="btn btn-neutral"
                      >
                        {translations.export_global_data} (.csv)
                      </Button>
                    </div>
                  </div>
                ) : (
                  <DetailScreen
                    construct={activeConstruct}
                    translated_construct={
                      activeTranslatedConstruct || activeConstruct
                    }
                    colors={colors}
                    closeDetailScreen={closeDetailScreen}
                    company_id={selectedCompany?.id}
                  />
                )}
              </>
            )}
          </>
        )}
      </>
    </>
  );
}
