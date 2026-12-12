import styles from "./FriendListItem.module.css";

export function FriendListItem({ avatar, name, isOnline }) {
  return (
    <li className={styles.item}>
      <span
        className={`${styles.status} ${
          isOnline ? styles.online : styles.offline
        }`}
      />

      <img className={styles.avatar} src={avatar} alt={name} width="80" />

      <p className={styles.name}>{name}</p>
    </li>
  );
}
