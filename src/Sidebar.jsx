import { useGlobalContext } from "./Context"
import { social, links } from "./data";
import { FaTimes } from "react-icons/fa";

const Sidebar = () => {
    const {isSidebarOpen, closeSidebar} = useGlobalContext()
    console.log(closeSidebar);
    
  return (
    <aside className={isSidebarOpen ? "sidebar show-sidebar" : "sidebar"}>
      <div className="sidebar-header">
        <h2 className="nav-logo">MediLab</h2>
        <button className="close-btn" onClick={closeSidebar}>
          <FaTimes />
        </button>
      </div>
      <ul className="links">
        {links.map((link) => {
          const { id, url, text, icon } = link;
          return (
            <li key={id}>
              <a className="link" href={url}>
                {icon}
                {text}
              </a>
            </li>
          );
        })}
      </ul>
      <ul className="social-links">
        {social.map((link) => {
          const { id, url, icon } = link;
          return (
            <li key={id}>
              <a className="social-link" href={url}>
                {icon}
              </a>
            </li>
          );
        })}
      </ul>
    </aside>
  );
}
export default Sidebar