import { Link } from "react-router-dom";
import "./header.css";
function Header() {
  return (
    <nav className="headerasd">
      <ul>
        <li><Link to="/">Головна</Link></li>
        <li><Link to="/about">Про нас</Link></li>
        <li><Link to="/gallery">Галерея</Link></li>
        <li><Link to="/team">Команда</Link></li>
        <li><Link to="/contact">Контакти</Link></li>
      </ul>
    </nav>
  );
}   
export default Header;