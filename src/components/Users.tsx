import type { User } from '../types';
import UserItem from './UserItem';

interface Props {
    users: User[];
}
const Users = ({ users }: Props) => {
    if (users.length === 0) {return <p>Пользователей пока нет</p>;}
    return (
        <div>
            {users.map((user) => (
                <UserItem
                    key={user.id}
                    user={user} />
            ))}
        </div>
    );
};

export default Users;