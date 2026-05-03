import { runTask1 } from "./functionOne.js";
import { runTask2 } from "./functionTwo.js";
import { runTask3 } from "./functionThree.js";
import { runTask4 } from "./functionFour.js";

async function main() {
  await runTask1();

  console.log("\n");
  await runTask2(["apple", "banana", "cherry"]);

  console.log("\n");
  await runTask3();

  console.log("\n");
  await runTask4([1000, 500, 200]);
}

main().catch((err) => console.error("Ошибка в главной функции:", err));
