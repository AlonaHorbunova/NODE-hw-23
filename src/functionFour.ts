export async function runTask4(times: number[]): Promise<void> {
  console.log("- 4) динамические задержки -");
  const promises = times.map(
    (ms) =>
      new Promise((res) =>
        setTimeout(() => {
          console.log(`Завершено через ${ms}мс`);
          res(ms);
        }, ms),
      ),
  );
  await Promise.all(promises);
}
