import { useState } from 'react';
import type { User } from '../types';

const UserForm = ({onAddUser,}: {
    onAddUser: (user: User) => void;
   }) => {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [role, setRole] = useState('user');
    const [active, setActive] = useState(false);

    const handleActiveChange = (checked: boolean) => {
        setActive(checked);
    };
    return (
        <form
            onSubmit={(event) => {
                event.preventDefault();

                onAddUser({
                    id: crypto.randomUUID(),
                    name,
                    email,
                    role,
                    active,
                });

                setName('');
                setEmail('');
                setRole('user');
                setActive(false);
            }}
        >
            <div className="mb-3">
                <label htmlFor="name" className="form-label">Имя</label>
                <input
                    id="name"
                    className="form-control"
                    value={name}
                    onChange={(event) => setName(event.target.value)}
                />
            </div>

            <div className="mb-3">
                <label htmlFor="email" className="form-label">Email</label>
                <input
                    id="email"
                    type="email"
                    className="form-control"
                    value={email}
                    onChange={(event) => setEmail(event.target.value)}
                />
            </div>

            <div className="mb-3">
                <label htmlFor="role" className="form-label">Роль</label>
                <select
                    id="role"
                    className="form-select"
                    value={role}
                    onChange={(event) => setRole(event.target.value)}
                >
                    <option value="user">Пользователь</option>
                    <option value="editor">Редактор</option>
                    <option value="admin">Администратор</option>
                </select>
            </div>

            <div className="form-check mb-3">
                <input
                    id="active"
                    type="checkbox"
                    className="form-check-input"
                    checked={active}
                    onChange={(event) => handleActiveChange(event.target.checked)}
                />
                <label htmlFor="active" className="form-check-label">Активен</label>
            </div>

            <button type="submit" className="btn btn-primary">Добавить</button>
        </form>
    );
};

export default UserForm;