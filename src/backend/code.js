function doGet() {
  return HtmlService.createHtmlOutputFromFile("index").addMetaTag(
    "viewport",
    "width=device-width, initial-scale=1",
  );
}

function helloAppsScript() {
  return "Hello, Apps Script.";
}

function getHeaderMaster() {
  return [
    "全国地方公共団体コード",
    "ID",
    "地方公共団体名",
    "名称",
    "名称_カナ",
    "名称_英語",
    "所在地_全国地方公共団体コード",
    "町字ID",
    "所在地_連結表記",
    "所在地_都道府県",
    "所在地_市区町村",
    "所在地_町字",
    "所在地_番地以下",
    "建物名等(方書)",
    "設置位置",
    "緯度",
    "経度",
    "高度の種別",
    "高度の値",
    "男性トイレ総数",
    "男性トイレ数（小便器）",
    "男性トイレ数（和式）",
    "男性トイレ数（洋式）",
    "女性トイレ総数",
    "女性トイレ数（和式）",
    "女性トイレ数（洋式）",
    "男女共用トイレ総数",
    "男女共用トイレ数（和式）",
    "男女共用トイレ数（洋式）",
    "バリアフリートイレ数",
    "車椅子使用者用トイレ有無",
    "乳幼児用設備設置トイレ有無",
    "オストメイト設置トイレ有無",
    "利用開始時間",
    "利用終了時間",
    "利用可能時間特記事項",
    "画像",
    "画像_ライセンス",
    "備考",
  ];
}

function fetchOpenData() {
  const sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();

  const sheetHeader = sheet
    .getRange(1, 1, 1, sheet.getLastColumn())
    .getValues()
    .shift();
  if (JSON.stringify(sheetHeader) !== JSON.stringify(getHeaderMaster())) {
    console.log("Invalid header in sheet");
    return;
  }

  sheet.getRange(2, 1, sheet.getLastRow(), sheet.getLastColumn()).clear();

  const csvs = [
    {
      url: "https://www.opendata.metro.tokyo.lg.jp/edogawa/131237_public_toilet.csv",
      encoding: "UTF-8",
    },
    {
      url: "https://www.city.chuo.lg.jp/documents/984/kousyuutoilet.csv",
      encoding: "Shift_JIS",
    },
    {
      url: "https://www.opendata.metro.tokyo.lg.jp/sumida/131075_public_toilet.csv",
      encoding: "UTF-8",
    },
    {
      url: "https://www.opendata.metro.tokyo.lg.jp/koto/131083_013_public_toilet.csv",
      encoding: "UTF-8",
    },
  ];

  csvs.forEach((csv) => {
    const res = UrlFetchApp.fetch(csv.url);

    if (res.getResponseCode() !== 200) {
      console.log(
        `Expected response status is 200, but actual response is ${res.getResponseCode()}`,
      );
      return;
    }

    const headers = res.getHeaders();

    if (!Object.hasOwn(headers, "Content-Type")) {
      console.log("Missing Content-Type header");
      return;
    }

    if (headers["Content-Type"] !== "text/csv") {
      console.log(
        `Expected Content-Type is text/csv, but actual Content-Type is ${headers["Content-Type"]}`,
      );
      return;
    }

    const data = Utilities.parseCsv(res.getContentText(csv.encoding));

    const csvHeader = data.shift();
    if (JSON.stringify(csvHeader) !== JSON.stringify(getHeaderMaster())) {
      console.log("Invalid header in csv");
      return;
    }

    sheet
      .getRange(sheet.getLastRow() + 1, 1, data.length, csvHeader.length)
      .setValues(data);
  });
}
