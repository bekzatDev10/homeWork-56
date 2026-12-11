import type { User } from '../types';

interface Props {
    user: User;
}
const UserItem = ({ user }: Props) => {
    return (
        <article className="panel">
            <h3>{user.name}</h3>
            <p>{user.email}</p>
            <p>Роль {user.role}</p>
            <p>Статус {user.active ? 'Активен' : 'Неактивен'}</p>
        </article>
    );
};

export default UserItem;