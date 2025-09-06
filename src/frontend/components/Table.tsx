import { type Location } from "../type";
import TableCard from "./TableCard";
import styles from "./Table.module.css";

const Table = ({ locations }: { locations: Location[] }) => {
  return (
    <div className={styles.table}>
      {locations.map((loc) => (
        <TableCard {...loc} />
      ))}
    </div>
  );
};

export default Table;
