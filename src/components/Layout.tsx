import { NavLink, Outlet, useNavigate } from 'react-router-dom';

function Layout() {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem('token');
    navigate('/login');
  };

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div>
          <h1>⚽ Mundial App</h1>
          <p>Usuario autenticado</p>
        </div>

        <nav>
          <NavLink to="/" end>
            Próximos partidos
          </NavLink>

          <NavLink to="/matches">
            Resultados
          </NavLink>

          <NavLink to="/groups">
            Grupos
          </NavLink>

          <NavLink to="/teams">
            Equipos
          </NavLink>
        </nav>

        <button onClick={handleLogout}>
          Cerrar sesión
        </button>
      </aside>

      <main className="content">
        <Outlet />
      </main>
    </div>
  );
}

export default Layout;