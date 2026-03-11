import Constructs from "@/app/models/Constructs";
import { getUserLanguage } from "./apiHelper/user_session";

export async function getConstructMap() {
  const constructs = await Constructs.find();
  return constructs as ConstructDB[];
}

export function getTranslation(
  constructs: string[],
  constructMap: ConstructDB[],
  language: Language,
) {
  const ret: (string | undefined)[] = [];
  constructs.forEach((c: string) => {
    const construct = constructMap.find((cm) => cm.name_id === c);
    if (construct) {
      const translation = construct.construct.find(
        (t) => t.language === language,
      );
      if (translation) {
        ret.push(translation.name);
      } else {
        ret.push(c);
      }
    }
  });
  return ret;
}

export function getAbstractTranslation(
  constructs: string[],
  constructMap: ConstructDB[],
  language: Language,
) {
  const ret: (string | undefined)[] = [];
  constructs.forEach((c: string) => {
    const construct = constructMap.find((cm) => cm.name_id === c);
    if (construct) {
      const translation = construct.construct.find(
        (t) => t.language === language,
      );
      if (translation) {
        ret.push(translation.description);
      } else {
        ret.push(c);
      }
    }
  });
  return ret;
}

export async function getTranslationNoMap(
  constructs: string[],
  language: Language,
) {
  const constructMap = await getConstructMap();
  return getTranslation(constructs, constructMap, language);
}

export async function getAbstractNoMap(
  constructs: string[],
  language: Language,
) {
  const constructMap = await getConstructMap();
  return getAbstractTranslation(constructs, constructMap, language);
}

export async function getTranslationByUserLanguage(
  session: any,
  constructs: string[],
) {
  const lang = await getUserLanguage(session);
  //const lang = "it";
  return getTranslationNoMap(constructs, lang);
}

export async function getAbstractByUserLanguage(
  session: any,
  construct: string[],
) {
  const lang = await getUserLanguage(session);
  return getAbstractNoMap(construct, lang);
}
