export async function runTask2(arr: string[]): Promise<void> {
  console.log("- 2) параллельное выполнение -");
  const process = async (s: string) => {
    await new Promise((r) => setTimeout(r, 1000));
    return s.toUpperCase();
  };
  const results = await Promise.all(arr.map(process));
  console.log("Преобразование в верхний регистр массива строк:", results);
}
