import { getAllData } from "@/fetch/admin/company";
import { mkConfig, generateCsv, asString } from "export-to-csv";

export function exportGeneralConstructs(
  generalConstructs: GeneralConstructs[],
) {
  const csvConfig = mkConfig({ useKeysAsHeaders: true });
  const csvData = generalConstructs.map((construct) => ({
    ...construct.constructLabels.reduce(
      (acc: Record<string, any>, label, index) => {
        acc[label] = construct.constructValues[index];
        return acc;
      },
      {},
    ),
  }));
  const csv = generateCsv(csvConfig)(csvData);
  const filename = `${csvConfig.filename}.csv`;
  const csvBuffer = new Uint8Array(Buffer.from(asString(csv)));

  // Save the csv file to the download folder
  const element = document.createElement("a");
  const file = new Blob([csvBuffer], { type: "text/csv" });
  element.href = URL.createObjectURL(file);
  element.download = filename;
  document.body.appendChild(element); // Required for Firefox
  element.click();
  document.body.removeChild(element);
}

export function exportClusterToCsv(clusters: ClusterData[][]) {
  if (!clusters) return;
  const csvConfig = mkConfig({ useKeysAsHeaders: true });
  const csvData = clusters.flatMap((cluster) =>
    cluster.flatMap((data, index) =>
      data.clusterLabels.map((label, i) => ({
        construct: data.construct,
        label: label,
        value: data.clusterValues[i],
      })),
    ),
  );
  const csv = generateCsv(csvConfig)(csvData);
  const filename = `${csvConfig.filename}_clusters.csv`;
  const csvBuffer = new Uint8Array(Buffer.from(asString(csv)));
  const element = document.createElement("a");
  const file = new Blob([csvBuffer], { type: "text/csv" });
  element.href = URL.createObjectURL(file);
  element.download = filename;
  document.body.appendChild(element);
  element.click();
  document.body.removeChild(element);
}

export function exportTemporalData(data: aggregateDate[]) {
  const csvConfig = mkConfig({ useKeysAsHeaders: true });
  const csvData = data.map((item) => ({
    date: item.date,
    department: item.department,
    value: item.value,
  }));
  const csv = generateCsv(csvConfig)(csvData);
  const filename = `${csvConfig.filename}_temporal.csv`;
  const csvBuffer = new Uint8Array(Buffer.from(asString(csv)));
  const element = document.createElement("a");
  const file = new Blob([csvBuffer], { type: "text/csv" });
  element.href = URL.createObjectURL(file);
  element.download = filename;
  document.body.appendChild(element);
  element.click();
  document.body.removeChild(element);
}

export function exportAll(userID: string) {
  getAllData(userID).then((res) => {
    if (res!.status === 200) {
      res?.json().then((data) => {
        console.log(data);
        const csvConfig = mkConfig({ useKeysAsHeaders: true });
        const csvData = data.map((item: any) => ({
          ...item,
        }));
        const csv = generateCsv(csvConfig)(csvData);
        const filename = `all_datas.csv`;
        const csvBuffer = new Uint8Array(Buffer.from(asString(csv)));
        const element = document.createElement("a");
        const file = new Blob([csvBuffer], { type: "text/csv" });
        element.href = URL.createObjectURL(file);
        element.download = filename;
        document.body.appendChild(element);
        element.click();
        document.body.removeChild(element);
      });
    }
  });
}
