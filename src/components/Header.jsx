
function Header({ dark, toggleTheme }) {
  return (
    <header className="app-header">
      <div>
        <h1>My To-Do List</h1>
        <p>Plan your day. Make it count.</p>
      </div>

      <button onClick={toggleTheme}>
        {dark ? "☀️ Light Mode" : "🌙 Dark Mode"}
      </button>
    </header>
  );
}

export default Header;
