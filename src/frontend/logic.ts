import { type TableRow } from "./type";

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

const genTableMock = (): TableRow[] => {
  // TODO: モックデータの実実定義はロジックから分離したい
  return [
    {
      id: "131237C00001",
      placeName: "大杉公園",
      address: "東京都江戸川区大杉1-22-1",
      prefecture: "東京都",
      city: "江戸川区",
      location: "",
      latitude: 35.706223,
      longitude: 139.87636,
      hasAccessibleRestroom: false,
      hasFamilyRestroom: false,
    },
    {
      id: "131237C00002",
      placeName: "逆井公園",
      address: "東京都江戸川区平井1-24-6",
      prefecture: "東京都",
      city: "江戸川区",
      location: "",
      latitude: 35.703886,
      longitude: 139.850431,
      hasAccessibleRestroom: true,
      hasFamilyRestroom: false,
    },
    {
      id: "131237C00003",
      placeName: "行船公園",
      address: "東京都江戸川区北葛西3-2-1",
      prefecture: "東京都",
      city: "江戸川区",
      location: "西",
      latitude: 35.670963,
      longitude: 139.85875,
      hasAccessibleRestroom: true,
      hasFamilyRestroom: true,
    },
    {
      id: "131237C00004",
      placeName: "行船公園",
      address: "東京都江戸川区北葛西3-2-1",
      prefecture: "東京都",
      city: "江戸川区",
      location: "南",
      latitude: 35.670963,
      longitude: 139.85875,
      hasAccessibleRestroom: false,
      hasFamilyRestroom: false,
    },
    {
      id: "131237C00005",
      placeName: "行船公園",
      address: "東京都江戸川区北葛西3-2-1",
      prefecture: "東京都",
      city: "江戸川区",
      location: "北",
      latitude: 35.670963,
      longitude: 139.85875,
      hasAccessibleRestroom: true,
      hasFamilyRestroom: true,
    },
    {
      id: "131237C00006",
      placeName: "行船公園",
      address: "東京都江戸川区北葛西3-2-1",
      prefecture: "東京都",
      city: "江戸川区",
      location: "中央",
      latitude: 35.670963,
      longitude: 139.85875,
      hasAccessibleRestroom: true,
      hasFamilyRestroom: false,
    },
    {
      id: "131237C00007",
      placeName: "行船公園",
      address: "東京都江戸川区北葛西3-2-1",
      prefecture: "東京都",
      city: "江戸川区",
      location: "源心庵",
      latitude: 35.670963,
      longitude: 139.85875,
      hasAccessibleRestroom: false,
      hasFamilyRestroom: false,
    },
    {
      id: "131237C00008",
      placeName: "平井公園",
      address: "東京都江戸川区平井2-16-8",
      prefecture: "東京都",
      city: "江戸川区",
      location: "",
      latitude: 35.702606,
      longitude: 139.844528,
      hasAccessibleRestroom: true,
      hasFamilyRestroom: true,
    },
    {
      id: "131237C00009",
      placeName: "宇喜田川公園",
      address: "東京都江戸川区北葛西1-5-10",
      prefecture: "東京都",
      city: "江戸川区",
      location: "",
      latitude: 35.679479,
      longitude: 139.855379,
      hasAccessibleRestroom: false,
      hasFamilyRestroom: false,
    },
    {
      id: "131237C00010",
      placeName: "小岩公園",
      address: "東京都江戸川区北小岩6-43-1",
      prefecture: "東京都",
      city: "江戸川区",
      location: "",
      latitude: 35.746104,
      longitude: 139.887236,
      hasAccessibleRestroom: false,
      hasFamilyRestroom: false,
    },
  ];
};

export const fetchTable = (): Promise<TableRow[]> => {
  if (import.meta.env.VITE_APP_ENV === "local") {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve(genTableMock());
      }, 1000);
    });
  }

  return new Promise((resolve, reject) => {
    // @ts-expect-error Ignore global constant 'google'
    google.script.run
      .withSuccessHandler(resolve)
      .withFailureHandler(reject)
      .getTableFromSheet();
  });
};
