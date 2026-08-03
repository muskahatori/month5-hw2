import { Link } from "react-router-dom";

const Header = () => {
  return (
    <header style={{ display: "flex", gap: "15px", padding: "10px" }}>
      <Link to="/">Главная</Link>
      <Link to="/services">Услуги</Link>
      <Link to="/contacts">Контакты</Link>
    </header>
  );
};

export default Header;
