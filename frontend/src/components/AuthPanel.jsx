const roleLabels = {
  student: 'Estudiante',
  teacher: 'Profesor',
  admin: 'Administrador',
}

export default function AuthPanel({ authMode, authAction, setAuthMode, setAuthAction, authForm, setAuthForm, onSubmit, authError, isLoading }) {
  const isAdmin = authMode === 'admin'
  const isRegister = authAction === 'register'

  return (
    <section className="panel card auth-panel">
      <div className="panel-heading">
        <div>
          <span className="eyebrow">Acceso al sistema</span>
          <h2>{isAdmin ? 'Entrada del administrador' : 'Registro e inicio de sesión de reservantes'}</h2>
        </div>
        <div className="mode-switch" role="tablist" aria-label="Selector de acceso">
          {['student', 'teacher', 'admin'].map((mode) => (
            <button
              key={mode}
              type="button"
              className={mode === authMode ? 'chip chip-active chip-role-active' : 'chip chip-role'}
              onClick={() => setAuthMode(mode)}
            >
              {roleLabels[mode]}
            </button>
          ))}
        </div>
      </div>

      {!isAdmin && (
        <div className="auth-toggle">
          <button
            type="button"
            className={isRegister ? 'chip chip-active chip-register-active' : 'chip chip-register'}
            onClick={() => setAuthAction('register')}
          >
            Registrarme
          </button>
          <button
            type="button"
            className={!isRegister ? 'chip chip-active chip-login-active' : 'chip chip-login'}
            onClick={() => setAuthAction('login')}
          >
            Iniciar sesion
          </button>
        </div>
      )}

      <form className="auth-form" onSubmit={onSubmit}>
        {!isAdmin && isRegister && (
          <label>
            Nombre completo
            <input
              type="text"
              value={authForm.name}
              onChange={(event) => setAuthForm({ ...authForm, name: event.target.value })}
              placeholder="Escribe tu nombre"
            />
          </label>
        )}

        {isAdmin ? (
          <label>
            Usuario de administrador
            <input
              type="text"
              value={authForm.username}
              onChange={(event) => setAuthForm({ ...authForm, username: event.target.value })}
              placeholder="admin"
            />
          </label>
        ) : (
          <label>
            Correo institucional
            <input
              type="email"
              value={authForm.email}
              onChange={(event) => setAuthForm({ ...authForm, email: event.target.value })}
              placeholder="usuario@universidad.edu"
            />
          </label>
        )}

        <label>
          Contraseña
          <input
            type="password"
            value={authForm.password}
            onChange={(event) => setAuthForm({ ...authForm, password: event.target.value })}
            placeholder="Ingresa tu contraseña"
          />
        </label>

        {!isAdmin && isRegister && (
          <label>
            Rol
            <select
              value={authForm.role}
              onChange={(event) => setAuthForm({ ...authForm, role: event.target.value })}
            >
              <option value="student">Estudiante</option>
              <option value="teacher">Profesor</option>
            </select>
          </label>
        )}

        <div className="form-actions full-width">
          <button className="button button-primary" type="submit" disabled={isLoading}>
            {isLoading
              ? 'Procesando...'
              : isAdmin
                ? 'Ingresar como admin'
                : isRegister
                  ? 'Crear cuenta'
                  : 'Ingresar'}
          </button>
          <p className="helper-text">
            {isAdmin
              ? 'Admin demo: usuario admin, contraseña demo123.'
              : isRegister
                ? 'Si el correo ya existe, el sistema devolverá un error.'
                : 'Usa un usuario existente de ejemplo o uno que hayas creado.'}
          </p>
        </div>
      </form>

      {authError && <p className="status status-error">{authError}</p>}
    </section>
  )
}