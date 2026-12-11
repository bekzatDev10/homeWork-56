import { useState } from 'react';
import type { User } from './types';
import UserForm from './components/UserForm';
import Users from './components/Users';

const App = () => {
  const [users] = useState<User[]>([
    {
      id: 1,
      name: 'Эмирлан',
      email: 'emirlanBestSupport@example.com',
      role: 'editor',
      active: true,
    },
    {
      id: 2,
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
          <section className="panel">
            <h2>Новый пользователь</h2>
            <UserForm />
          </section>

          <section className="panel">
            <h2>Пользователи</h2>
            <Users users={users} />
          </section>
        </div>
      </main>
  );
};

export default App;