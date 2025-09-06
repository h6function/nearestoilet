import { useEffect, useState } from "react";
import { useGeolocated } from "react-geolocated";
import { getDistance } from "geolib";
import { type Location, type TableRow } from "./type";
import Table from "./components/Table";
import { fetchTable } from "./logic";

const App = () => {
  const [data, setData] = useState<TableRow[]>([]);
  const [locations, setLocations] = useState<Location[]>([]);
  const { coords, isGeolocationAvailable, isGeolocationEnabled } =
    useGeolocated({
      positionOptions: {
        enableHighAccuracy: false,
      },
      userDecisionTimeout: 5000,
    });

  useEffect(() => {
    fetchTable().then((result) => {
      setData(result);
    });
  }, []);

  useEffect(() => {
    if (coords && data) {
      setLocations(
        data
          .map((item) => {
            const distance = getDistance(
              { latitude: coords.latitude, longitude: coords.longitude },
              { latitude: item.latitude, longitude: item.longitude },
            );
            return { ...item, distance };
          })
          .filter((item) => {
            if (import.meta.env.VITE_APP_ENV === "local") {
              return true;
            }
            return item.distance < 1000;
          })
          .sort((a, b) => a.distance - b.distance),
      );
    }
  }, [coords, data]);

  if (!isGeolocationAvailable) {
    return <div>お使いのブラウザは位置情報に対応していません。</div>;
  }

  if (!isGeolocationEnabled) {
    return (
      <div>
        位置情報が有効になっていません。ブラウザの設定を確認してください。
      </div>
    );
  }

  if (!coords) {
    return <div>現在地を取得中です...</div>;
  }

  return (
    <>
      <Table locations={locations} />
    </>
  );
};

export default App;
