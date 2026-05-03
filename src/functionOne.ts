export async function runTask1(): Promise<void> {
  const delay = (ms: number, val: string) =>
    new Promise((res) => setTimeout(() => res(val), ms));

  console.log("- 1) последовательное выполнение -");
  const r1 = await delay(1000, "первая задача выполнена");
  console.log(r1);
  const r2 = await delay(500, "вторая задача выполнена");
  console.log(r2);
}
