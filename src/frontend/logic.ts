const genMockData = (): string => {
  return "Hello, Local Development.";
};

export const verifyAppsScriptIntegration = (): Promise<string> => {
  if (import.meta.env.VITE_APP_ENV === "local") {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve(genMockData());
      }, 1000);
    });
  }

  return new Promise((resolve, reject) => {
    // @ts-expect-error Ignore global constant 'google'
    google.script.run
      .withSuccessHandler(resolve)
      .withFailureHandler(reject)
      .helloAppsScript();
  });
};
