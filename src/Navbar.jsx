import { FaBars } from "react-icons/fa";
import { links, social } from "./data";
import { useGlobalContext } from "./Context";

const Navbar = () => {
    const {openSidebar} = useGlobalContext()
  return (
    <nav>
      <div className="nav-center">
        <div className="nav-header">
          <h2 className="nav-logo">MediLab</h2>
          <div className="nav-btn-container">
            {/* <button className="btn hide">Book Appointment</button> */}
            <button onClick={openSidebar} className="nav-toggle">
              <FaBars />
            </button>
          </div>
        </div>

        <div
          className="links-container"
        >
          <ul className="nav-links">
            {links.map((link) => {
              const { id, url, text } = link;
              return (
                <li key={id}>
                  <a href={url}>{text}</a>
                </li>
              );
            })}
          </ul>
        </div>
        {/* SOCIAL */}
        <ul className="social-icons">
          {social.map((socialIcon) => {
            const { id, url, icon } = socialIcon;
            return (
              <li key={id}>
                <a href={url}>{icon}</a>
              </li>
            );
          })}
        </ul>
      </div>
    </nav>
  );
};
export default Navbar;
