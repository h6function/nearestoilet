import { type Location } from "../type";
import styles from "./TableCard.module.css";
import { BoxArrowUpRightIcon } from "./Icons";

const TableCard = ({
  id,
  placeName,
  location,
  distance,
  latitude,
  longitude,
  hasAccessibleRestroom,
  hasFamilyRestroom,
}: {
  id: Location["id"];
  placeName: Location["placeName"];
  location: Location["location"];
  distance: Location["distance"];
  latitude: Location["latitude"];
  longitude: Location["longitude"];
  hasAccessibleRestroom: Location["hasAccessibleRestroom"];
  hasFamilyRestroom: Location["hasFamilyRestroom"];
}) => {
  const mapUrl = new URL("/maps/search/", "https://www.google.com/");
  const queryParams = {
    api: "1",
    query: `${latitude},${longitude}`,
  };
  mapUrl.search = new URLSearchParams(queryParams).toString();

  return (
    <div key={id} className={styles.card}>
      <div className={styles.cardContainer}>
        <div className={styles.badges}>
          {hasAccessibleRestroom && (
            <div className={[styles.badge, styles.badgeAccessible].join(" ")}>
              <p>車椅子使用者</p>
            </div>
          )}
          {hasFamilyRestroom && (
            <div className={[styles.badge, styles.badgeFamily].join(" ")}>
              <p>乳幼児用設備</p>
            </div>
          )}
        </div>
        <div className={styles.content}>
          <p className={styles.location}>
            {placeName} {location}
          </p>
          <p className={styles.distance}>{distance}m</p>
        </div>
      </div>
      <button
        className={styles.mapLink}
        onClick={() => {
          window.open(mapUrl.toString(), "_blank");
        }}
        type="button"
      >
        地図
        <BoxArrowUpRightIcon styles={styles.iconBoxArrowUpRight} />
      </button>
    </div>
  );
};

export default TableCard;
