import { takeLatest } from "@/helpers/takeLatest";
import fetcher from "@/utils/fetch";
import { ObjectId } from "mongoose";
import { useSession } from "next-auth/react";
import useSWR from "swr";

/**
 * Fetch the values of a construct for a specific user
 * @param user_id The user_id
 * @param construct The construct name
 * @returns The values of the construct
 */
export async function fetchConstructValues(
  construct: string,
  dataRange: DataRange[],
) {
  try {
    const res = await fetch("/api/fetchConstructValues", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ construct, dataRange }),
    });
    if (res.status === 400) {
      console.error("Non ci sono valori da mostrare");
    }
    if (res.status === 200) {
      const data = await res.json();
      //console.log(data);
      return data;
    }
  } catch (error) {
    console.error("Problemi con dei valori del costrutto", error);
  }
}


export function FetchConstruct() {
  const { data: session } = useSession();
  const id = (session?.user as { _id?: string })?._id;
  const params = { id };

  const { data, isLoading } = useSWR(
    ["/api/fetchUserHistoricData", params],
    ([url, params]) => fetcher(url, params),
  );

  const { data: CompanyConstruct, isLoading: companyIsLoading } = useSWR(
    ["/api/fetchCompanyConstructs"],
    ([url]) => fetcher(url, params),
  );

  const constructs = Array.isArray(CompanyConstruct)
    ? CompanyConstruct.map((companyItem) => ({
        ...companyItem,
        value: data?.historicData?.find(
          (d: any) => d.construct === companyItem.name_id,
        )?.value,
      }))
    : [];

  return {
    constructs,
    loading: isLoading || companyIsLoading,
    isError: !data || !CompanyConstruct,
  };
}

export async function fetchConstructInfo(name_id: string) {
  try {
    const res = await fetch("/api/fetchConstructInfo", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ name_id }),
    });
    return res;
  } catch (error) {
    console.error("Problemi con dei valori del costrutto", error);
  }
}

export async function getConstructInfoByQuiz(constructs: any) {
  try {
    const res = await fetch("/api/getConstructInfoByQuiz", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ constructs }),
    });
    return res;
  } catch (error) {
    console.error("Problemi con dei valori del costrutto", error);
  }
}
