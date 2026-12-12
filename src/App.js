import user from "./user.json";
import data from "./data.json";
import friends from "./friends.json";
import transactions from "./transactions.json";
import { Profile } from "./component/Profile";
import { TransactionHistory } from "./component/TransactionHistory";
import { Statistics } from "./component/Statistics/Statistics";
import { FriendList } from "./component/FriendList/FriendList";
function App() {
  return (
    <>
      <Profile {...user} />
      <Statistics title="Upload stats" data={data} />
      <FriendList friends={friends} />
      <TransactionHistory transactions={transactions} />
    </>
  );
}

export default App;
