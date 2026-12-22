"use strict";

/**
 * Night Shift Tech Debt Crew
 * Overnight agents that triage SonarQube issues and queue safe fixes.
 */
const crew = [
  { name: "scout", role: "scan", description: "Reads SonarQube Cloud findings" },
  { name: "triage", role: "prioritize", description: "Ranks issues by severity" },
  { name: "fixer", role: "patch", description: "Opens small, reviewable fixes" },
  { name: "verifier", role: "verify", description: "Checks the quality gate" },
];

function prioritizeIssues(issues) {
  return [...issues].sort((a, b) => b.severity - a.severity);
}

function nextTask(issues) {
  const [first] = prioritizeIssues(issues);
  return first === undefined ? null : first;
}

function summarizeRun(issues, fixedCount) {
  const remaining = Math.max(issues.length - fixedCount, 0);
  return { total: issues.length, fixed: fixedCount, remaining };
}

module.exports = { crew, nextTask, prioritizeIssues, summarizeRun };
