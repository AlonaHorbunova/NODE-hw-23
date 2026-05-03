export async function runTask3(): Promise<void> {
  console.log("- 3) обработка ошибки -");

  const p1 = Promise.resolve("Ок 1");
  const p2 = Promise.reject("Ошибка в Task 3");

  try {
    await Promise.all([p1, p2]);
  } catch (error) {
    console.log("Поймали ошибку:", error);
  }
}
