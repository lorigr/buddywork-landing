export function cleanLocalStorage() {
  localStorage.removeItem("userQuiz");
  localStorage.removeItem("currentPage");
}

export function getFromLocalStorage(key: string) {
  if (typeof window !== "undefined") {
    const value = localStorage.getItem(key);
    return value ? JSON.parse(value) : null;
  }
  return null;
}

export function setToLocalStorage(key: string, value: any) {
  if (typeof window !== "undefined") {
    localStorage.setItem(key, JSON.stringify(value));
  }
}
