

const UserForm = () => {
    return (
        <>
            <form>
                <div className="mb-3">
                    <label htmlFor="name" className="form-label">Имя</label>
                    <input id="name" name="name" className="form-control" />
                </div>

                <div className="mb-3">
                    <label htmlFor="email" className="form-label">Email</label>
                    <input id="email" name="email" type="email" className="form-control" />
                </div>

                <div className="mb-3">
                    <label htmlFor="role" className="form-label">Роль</label>
                    <select
                        id="role"
                        name="role"
                        className="form-select"
                        onChange={(event) => setRole(event.target.value as UserRole)}
                    >
                        <option value="user">Пользователь</option>
                        <option value="editor">Редактор</option>
                        <option value="admin">Администратор</option>
                    </select>
                </div>

                <div className="form-check mb-3">
                    <input
                        id="active"
                        name="active"
                        type="checkbox"
                        className="form-check-input"
                        onChange={()=>{}}
                    />
                    <label htmlFor="active" className="form-check-label">Активен</label>
                </div>

                <button type="submit" className="btn btn-primary">Добавить</button>
            </form>
            
        </>
    );
};

export default UserForm;