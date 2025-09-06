export const verifyAppsScriptIntegration = (): Promise<string> => {
  return new Promise((resolve, reject) => {
    // @ts-expect-error Ignore global constant 'google'
    google.script.run
      .withSuccessHandler(resolve)
      .withFailureHandler(reject)
      .helloAppsScript();
  });
};
