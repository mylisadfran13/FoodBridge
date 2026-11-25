import { Layout as AntLayout, Dropdown, Button } from 'antd';
import type { MenuProps } from 'antd';
import { Outlet, NavLink, Link, useLocation, useNavigate } from 'react-router-dom';
import { LogoutOutlined, UserOutlined } from '@ant-design/icons';
import accountIcon from '../../assets/account_icon.png';
import logoHead from '../../assets/logoHead.png';
import { useAuth } from '../../app/providers/AuthContext';

const { Header, Content, Footer } = AntLayout;

function Layout() {
  const location = useLocation();
  const navigate = useNavigate();
  const { user, isAuthenticated, logout } = useAuth();

  const navItems = [
    { to: '/', label: 'Главная' },
    { to: '/catalog', label: 'Каталог' },
    ...(isAuthenticated && user?.role === 'organization'
      ? [{ to: '/my-listings', label: 'Мои объявления' }]
      : []),
    ...(isAuthenticated
      ? [{ to: '/my-requests', label: 'Заявки' }]
      : []),
    ];

  const menuItems: MenuProps['items'] = [
    {
      key: 'profile',
      icon: <UserOutlined />,
      label: user ? `${user.name} (${user.role === 'organization' ? 'Заведение' : 'Получатель'})` : '',
      disabled: true,
    },
    { type: 'divider' },
    {
      key: 'logout',
      icon: <LogoutOutlined />,
      label: 'Выйти',
      danger: true,
    },
  ];

  const onMenuClick: MenuProps['onClick'] = async ({ key }) => {
    if (key === 'logout') {
      await logout();
      navigate('/', { replace: true });
    }
  };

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
              style={{ height: 60, width: 'auto', display: 'block' }}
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
          {isAuthenticated && user ? (
            <Dropdown
              menu={{ items: menuItems, onClick: onMenuClick }}
              placement="bottomRight"
              trigger={['click']}
            >
              <Button
                type="text"
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 8,
                  color: '#fff',
                  height: 'auto',
                  padding: '4px 8px',
                }}
              >
                <img
                  src={accountIcon}
                  alt="Аккаунт"
                  style={{ width: 32, height: 32, display: 'block' }}
                />
                <span style={{ fontFamily: 'monospace', fontWeight: 500 }}>
                  {user.name}
                </span>
              </Button>
            </Dropdown>
          ) : (
            <Link to="/login">
              <img
                src={accountIcon}
                alt="Аккаунт"
                style={{ width: 36, height: 36, cursor: 'pointer', display: 'block' }}
              />
            </Link>
          )}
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

      <Footer style={{ textAlign: 'center', color: '#FAD95E', background: '#ED7470', fontWeight: 'bold' }}>
        Сервис фудшеринга - спасем продукты вместе ♡
      </Footer>
    </AntLayout>
  );
}

export default Layout;