import { useSelector } from "react-redux";
import type { RootState } from "../app/store";

const UserListPage = () => {
  const users = useSelector((state: RootState) => state.users.users);

  return (
    <div>
      <h2>Users</h2>

      {users.map((user, index) => (
        <div key={index}>
          {user.name} - {user.email}
        </div>
      ))}
    </div>
  );
};

export default UserListPage;