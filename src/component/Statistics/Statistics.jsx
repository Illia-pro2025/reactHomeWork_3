import styles from "./Statistics.module.css";

import { StatisticsItem } from "../StatisticsItem/StatisticsItem";
export function Statistics({ title, data }) {
  return (
    <section className={styles.container}>
      <h2 className={styles.title}>{title}</h2>

      <ul className={styles.statList}>
        {data.map((item) => {
          return <StatisticsItem key={item.id} {...item} />;
        })}
      </ul>
    </section>
  );
}
