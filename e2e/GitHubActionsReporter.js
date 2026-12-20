function escapeWorkflowValue(value) {
  return String(value)
    .replaceAll('%', '%25')
    .replaceAll('\r', '%0D')
    .replaceAll('\n', '%0A')
}

export default class GitHubActionsReporter {
  onTestEnd(test, result) {
    if (result.status === test.expectedStatus) return

    const message = result.errors
      .map((error) => error.message || error.stack || 'No assertion detail was reported.')
      .join('\n')
      .slice(0, 5000)
    const title = test.titlePath().join(' › ')
    process.stdout.write(`::error title=Playwright failure::${escapeWorkflowValue(`${title}: ${message}`)}\n`)
  }
}
