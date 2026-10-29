import { Layout as AntLayout } from 'antd';
import { Outlet, NavLink, Link, useLocation } from 'react-router-dom';
import accountIcon from "../../assets/account_icon.png";
import logoHead from "../../assets/logoHead.png";

const { Header, Content, Footer } = AntLayout;

const navItems = [
  { to: '/', label: 'Главная' },
  { to: '/catalog', label: 'Каталог' },
];

function Layout() {
  const location = useLocation();

  return (
    <AntLayout style={{ minHeight: '100vh' }}>
      <Header
        style={{
          background: '#ED7470',
          display: 'flex',
          alignItems: 'center',
          padding: '0 24px',
        }}
      >
        <div style={{ flex: 1 }}>
          <Link to="/" style={{ display: 'flex', alignItems: 'center' }}>
          <img
          src={logoHead}
          alt="FoodBridge"
          style={{
            height: 60,
            width: 'auto',
            display: 'block',
          }}
          />
          </Link>
        </div>

        <nav style={{ display: 'flex', gap: 8 }}>
          {navItems.map((item) => {
            const isActive =
              item.to === '/'
                ? location.pathname === '/'
                : location.pathname.startsWith(item.to);

            return (
              <NavLink
                key={item.to}
                to={item.to}
                style={{
                  color: isActive ? '#ED7470' : '#FAD95E',
                  background: isActive ? '#FAD95E' : 'transparent',
                  padding: '8px 16px',
                  borderRadius: 8,
                  fontWeight: 500,
                  transition: 'background 0.2s, color 0.2s',
                  fontFamily: 'monospace',
                  lineHeight: 'normal',
                }}
              >
                {item.label}
              </NavLink>
            );
          })}
        </nav>

        <div style={{ flex: 1, display: 'flex', justifyContent: 'flex-end' }}>
          <Link to="/login">
            <img
              src={accountIcon}
              alt="Аккаунт"
              style={{ width: 36, height: 36, cursor: 'pointer', display: 'block' }}
            />
          </Link>
        </div>
      </Header>

      <Content
        style={{
          flex: 1,
          minHeight: 0,
          display: 'flex',
          flexDirection: 'column',
          overflow: 'hidden',
        }}
      >
        <Outlet />
      </Content>

      <Footer style={{ 
        textAlign: 'center',
        background: '#ED7470',
       }}>
        Сервис фудшеринга
      </Footer>
    </AntLayout>
  );
}

export default Layout;