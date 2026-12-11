import { useState } from 'react';
import type { User } from './types';
import UserForm from './components/UserForm';
import Users from './components/Users';

const App = () => {
  const [users, setUsers] = useState<User[]>([
    {
      id: '1',
      name: 'Эмирлан',
      email: 'emirlanBestSupport@example.com',
      role: 'editor',
      active: true,
    },
    {
      id: '2',
      name: 'Bekzat',
      email: 'bekzatStudentFromAttractor@example.com',
      role: 'user',
      active: false,
    },
  ]);

  return (
      <main className="app">
        <h1>Управление пользователями</h1>

        <div className="columns">
          <div className="panel">
            <h2>Новый пользователь</h2>
            <UserForm onAddUser={(user) => setUsers([...users, user])} />
          </div>

          <div className="panel">
            <h2>Пользователи</h2>
            <Users users={users} />
          </div>
        </div>
      </main>
  );
};

export default App;