import './App.css'
import './components/UserForm.tsx'
import UserForm from "./components/UserForm.tsx";

const App = () => {
  return (
      <>
        <main className="container py-4">

          <h1 className="mb-4">Управление пользователями</h1>


          <div className="row g-4">
            <section className="col-12 col-md-5">
              <h2 className="h4">Новый пользователь</h2>
              <UserForm />
            </section>

            <section className="col-12 col-md-7">
              <h2 className="h4">Пользователи</h2>
            </section>
          </div>


        </main>
      </>
  )
};

export default App
