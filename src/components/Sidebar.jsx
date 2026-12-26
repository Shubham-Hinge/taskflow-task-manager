
import { LayoutDashboard, CheckSquare, Clock, Settings } from "lucide-react";

function Sidebar() {
  return (
    <aside className="sidebar">
      <h2 className="logo">TaskFlow<span>.</span></h2>

      <p className="menu-label">MENU</p>

      <nav>
        <a className="nav-item active" href="#">
          <LayoutDashboard size={19} /> Dashboard
        </a>

        <a className="nav-item" href="#tasks">
          <CheckSquare size={19} /> My Tasks
        </a>

        <a className="nav-item" href="#tasks">
          <Clock size={19} /> Pending
        </a>

        <a className="nav-item" href="#tasks">
          <Settings size={19} /> Settings
        </a>
      </nav>

      <div className="sidebar-footer">
        <p>Stay productive!</p>
        <small>One task at a time.</small>
      </div>
    </aside>
  );
}

export default Sidebar;
