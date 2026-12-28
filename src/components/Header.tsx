import { Link, NavLink } from 'react-router-dom';

export function Header() {
  return (
    <header className="shop-header">
      <Link className="shop-header__brand" to="/">
        Mini-shop
      </Link>
      <nav className="shop-header__menu" aria-label="Основная навигация">
        <NavLink
          className={({ isActive }) =>
            isActive ? 'shop-header__link shop-header__link--active' : 'shop-header__link'
          }
          to="/"
          end
        >
          Catalog
        </NavLink>
        <NavLink
          className={({ isActive }) =>
            isActive ? 'shop-header__link shop-header__link--active' : 'shop-header__link'
          }
          to="/cart"
        >
          Cart
        </NavLink>
      </nav>
    </header>
  );
}
