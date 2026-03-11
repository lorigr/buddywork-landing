import { ReactNode, useRef } from "react";
import Markdown from "react-markdown";
import { BarChart } from "../RechartsBarChart";
import html2canvas from "html2canvas";
import { Button } from "@/components/ui/button";
import { Download } from "lucide-react";

interface ChartData {
  data: {
    labels: string[];
    datasets: Array<{
      data: number[];
    }>;
  };
  comment: string;
}

const cleanMessageFromJSON = (message: string) => {
  // Remove complete code blocks (with closing tags)
  let cleaned = message.replace(
    /```(?:json|javascript|js|typescript|ts|bash|shell|cmd|plaintext)?\s*[\s\S]*?```/g,
    "",
  );

  // Remove any remaining opening code block tags without closing tags (for streaming)
  cleaned = cleaned.replace(
    /```(?:json|javascript|js|typescript|ts|bash|shell|cmd|plaintext)?(?:\s*[\s\S]*?)$/g,
    "",
  );

  return cleaned;
};

export const processUserMessage = (
  message: string,
  generating_report_label: string,
): ReactNode => {
  console.log("User message:", message);

  // Check if message contains JSON block
  if (message.includes("```json")) {
    // Extract the JSON part to check if it's complete
    const jsonStartIndex = message.indexOf("```json");
    const jsonEndIndex = message.lastIndexOf("```");

    // If no closing ``` found or it's the same as the opening one
    const isIncomplete = jsonEndIndex === -1 || jsonEndIndex === jsonStartIndex;

    if (isIncomplete) {
      return (
        <div className="animate-pulse px-2 py-6">{generating_report_label}</div>
      );
    }

    // Process the message normally since JSON is complete
    return (
      <Markdown className="lg:text-xl">
        {cleanMessageFromJSON(message)}
      </Markdown>
    );
  } else {
    return <Markdown className="lg:text-xl">{message}</Markdown>;
  }
};

// If the LLM return a json object, we need to parse it and display it as a chart
export const processSystemMessage = (
  message: string,
  generate_label: string,
  download_label: string,
): ReactNode => {
  if (message.startsWith("```json") || message.startsWith("{")) {
    // Check if the JSON block is complete
    if (
      (message.startsWith("```json") && !message.endsWith("```")) ||
      (message.startsWith("{") && !isCompleteJSON(message))
    ) {
      return <div className="animate-pulse px-2 py-6">{generate_label}</div>;
    }
    return processBarChart(message, download_label);
  } else {
    return <Markdown>{message}</Markdown>;
  }
};

// Helper function to check if a JSON string is complete
const isCompleteJSON = (jsonString: string): boolean => {
  try {
    JSON.parse(jsonString);
    return true;
  } catch (error) {
    return false;
  }
};

export const processBarChart = (
  message: string,
  download_label: string,
): ReactNode => {
  try {
    const jsonString = message.replace(/```json|```/g, "").trim();
    const chartData: ChartData = JSON.parse(jsonString);
    const data = chartData.data.labels.map((label: string, index: number) => ({
      name: label,
      value: chartData.data.datasets[0].data[index],
    }));

    const ChartWithDownload = () => {
      const chartRef = useRef<HTMLDivElement>(null);

      const handleDownload = async () => {
        if (chartRef.current) {
          const canvas = await html2canvas(chartRef.current);
          const url = canvas.toDataURL("image/png");
          const link = document.createElement("a");
          link.download = "chart.png";
          link.href = url;
          link.click();
        }
      };

      return (
        <div className="w-full space-y-4 pt-5">
          <div className="h-[300px] w-full">
            <BarChart
              data={data}
              index="name"
              categories={["value"]}
              colors={["primary"]}
              valueFormatter={(value: number) => `${value}%`}
              showLegend={false}
              showYAxis={true}
              yAxisWidth={48}
              maxValue={100}
              ref={chartRef}
            />
          </div>
          <div className="w-full pt-10 text-right">
            <Button onClick={handleDownload} variant="outline" size="sm">
              <Download className="mr-2 h-4 w-4" />
              {download_label}
            </Button>
          </div>
          <p className="mt-2 text-sm text-base-content/70 lg:text-lg">
            {chartData.comment}
          </p>
        </div>
      );
    };

    return <ChartWithDownload />;
  } catch (error) {
    console.error("Error processing bar chart:", error);
    return <p className="text-red-500">Error processing chart data</p>;
  }
};
