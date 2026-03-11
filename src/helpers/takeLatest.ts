export function takeLatest(data: UserConstructDatas[]): UserConstructDatas[] {
  const constructMap: { [key: string]: UserConstructDatas } = {};

  // Ordina i dati per data in ordine decrescente
  data.sort((a, b) => {
    const dateA = a.date ? new Date(a.date).getTime() : 0;
    const dateB = b.date ? new Date(b.date).getTime() : 0;
    return dateB - dateA;
  });

  // Itera sui dati ordinati
  for (const item of data) {
    // Se il construct non è già stato aggiunto al mappa, aggiungilo
    if (!constructMap[item.construct]) {
      constructMap[item.construct] = item;
    }
  }

  // Estrai i valori dall'oggetto mappa e restituiscili come array
  const result: UserConstructDatas[] = Object.values(constructMap);

  return result;
}
