import { existsSync, readFileSync } from "node:fs";

console.log("## Unit and Storybook test results");

if (existsSync("unit-test-results.json")) {
  const results = JSON.parse(readFileSync("unit-test-results.json", "utf8"));
  const failedTestFiles = results.testResults.filter(
    (testFile) => testFile.status === "failed",
  ).length;
  console.log(`- **Status:** ${results.success ? "Passed" : "Failed"}`);
  console.log(
    `- **Test files:** ${results.testResults.length - failedTestFiles} passed, ${failedTestFiles} failed (${results.testResults.length} total)`,
  );
  console.log(
    `- **Tests:** ${results.numPassedTests} passed, ${results.numFailedTests} failed, ${results.numPendingTests} pending, ${results.numTodoTests} todo (${results.numTotalTests} total)`,
  );
} else {
  console.log("- Test results are unavailable.");
}

if (existsSync("coverage/coverage-summary.json")) {
  const { total } = JSON.parse(
    readFileSync("coverage/coverage-summary.json", "utf8"),
  );
  console.log("");
  console.log("### Coverage");
  console.log("");
  console.log("| Metric | Coverage |");
  console.log("| --- | ---: |");
  for (const metric of ["statements", "branches", "functions", "lines"]) {
    console.log(
      `| ${metric[0].toUpperCase()}${metric.slice(1)} | ${total[metric].pct}% (${total[metric].covered}/${total[metric].total}) |`,
    );
  }
} else {
  console.log("- Coverage report is unavailable.");
}
