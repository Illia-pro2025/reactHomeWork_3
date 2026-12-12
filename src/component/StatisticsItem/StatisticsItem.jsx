import styles from "./StatistcsItem.module.css";

export function StatisticsItem({ label, percentage }) {
  const className = `${styles.item} ${styles[label]}`;

  return (
    <li className={className}>
      <span>{label}</span><br />
      <span>{percentage}%</span>
    </li>
  );
}
