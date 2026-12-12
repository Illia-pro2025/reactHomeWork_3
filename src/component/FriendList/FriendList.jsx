import styles from "./FriendList.module.css"
import { FriendListItem } from "../FriendListItem/FriendListItem";
export function FriendList({ friends }) {
  return (
    <ul className={styles.friendList}>
      {friends.map((friend) => {
        return <FriendListItem key={friend.id} {...friend} />;
      })}
    </ul>
  );
}
