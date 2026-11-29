import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Alert,
  Button,
  Card,
  Empty,
  Popconfirm,
  Skeleton,
  Space,
  Tag,
  Typography,
  message,
} from 'antd';
import { listingsApi } from '../shared/api/listings';
import type { Listing } from '../entities/listing/types';
import { useAuth } from '../app/providers/AuthContext';
import myListingsBg from '../assets/my-listings.png';

const { Text } = Typography;

export default function MyListingsPage() {
  const { user } = useAuth();
  const [messageApi, ctxHolder] = message.useMessage();
  const [listings, setListings] = useState<Listing[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [refreshKey, setRefreshKey] = useState(0);

  useEffect(() => {
    if (!user) return;
    let cancelled = false;
    (async () => {
      setIsLoading(true);
      setError(null);
      try {
        const data = await listingsApi.list({
          organization_id: user.id,
          limit: 100,
        });
        if (!cancelled) setListings(data);
      } catch {
        if (!cancelled) setError('Не удалось загрузить объявления');
      } finally {
        if (!cancelled) setIsLoading(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [user, refreshKey]);

  const handleDelete = async (id: number) => {
    try {
      await listingsApi.remove(id);
      messageApi.success('Удалено');
      setListings((prev) => prev.filter((l) => l.id !== id));
    } catch {
      messageApi.error('Не удалось удалить');
    }
  };

  return (
    <div
      style={{
        flex: 1,
        minHeight: 0,
        backgroundImage: `url(${myListingsBg})`,
        backgroundSize: '600px',
        backgroundRepeat: 'repeat',
        display: 'flex',
        flexDirection: 'column',
        padding: '40px',
        boxSizing: 'border-box',
      }}
    >
      {ctxHolder}
      <div style={{ flex: 1, minHeight: 0, overflowY: 'auto', paddingRight: 12 }}>
        <div style={{ maxWidth: 900, margin: '0 auto', width: '100%' }}>
          
          {}
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              background: 'rgba(255, 255, 255, 0.9)',
              padding: '16px 24px',
              borderRadius: 12,
              marginBottom: 24,
              border: '2px solid #b14f4c',
              boxShadow: '0 4px 12px rgba(0,0,0,0.05)',
            }}
          >
            <Typography.Title level={3} style={{ margin: 0, color: '#ED7470' }}>
              Мои объявления
            </Typography.Title>
            <Link to="/listings/new">
              <Button type="primary" size="large">
                Создать объявление
              </Button>
            </Link>
          </div>

          {isLoading ? (
            <Skeleton active paragraph={{ rows: 3 }} />
          ) : error ? (
            <Alert
              type="error"
              message={error}
              action={
                <Button
                  size="small"
                  onClick={() => setRefreshKey((k) => k + 1)}
                >
                  Повторить
                </Button>
              }
            />
          ) : listings.length === 0 ? (
            <div
            style={{
              background: 'rgba(255, 255, 255, 0.85)',
              padding: 40,
              borderRadius: 12,
              textAlign: 'center',
              boxShadow: '0 4px 12px rgba(0,0,0,0.05)',
            }}
            >
              <Empty description="У вас пока нет объявлений" />
            </div>
          ) : (
            <Space orientation="vertical" size={16} style={{ width: '100%' }}>
              {listings.map((l) => (
                <Card
                  key={l.id}
                  style={{
                    background: '#fffdfa',
                    borderRadius: 12,
                    border: '1px solid #b14f4c',
                    boxShadow: '0 4px 12px rgba(0,0,0,0.08)',
                  }}
                  styles={{ body: { padding: '16px 24px' } }}
                >
                  <Space
                    style={{ width: '100%', justifyContent: 'space-between' }}
                    wrap
                  >
                    <div>
                      <Link to={`/listings/${l.id}`}>
                        <Text strong style={{ fontSize: 18 }}>
                          {l.title}
                        </Text>
                      </Link>
                      <div style={{ margin: '8px 0' }}>
                        <Text type="secondary">
                          {l.city}, {l.address}
                        </Text>
                      </div>
                      <Tag color={l.status === 'active' ? 'green' : 'default'}>
                        {l.status === 'active' ? 'Активно' : 'Закрыто'}
                      </Tag>
                    </div>
                    <Space>
                      <Link to={`/listings/${l.id}/edit`}>
                        <Button size="middle">Редактировать</Button>
                      </Link>
                      <Popconfirm
                        title="Удалить объявление?"
                        description="Все заявки на него тоже удалятся."
                        okText="Удалить"
                        cancelText="Отмена"
                        okButtonProps={{ danger: true }}
                        onConfirm={() => handleDelete(l.id)}
                      >
                        <Button size="middle" danger>
                          Удалить
                        </Button>
                      </Popconfirm>
                    </Space>
                  </Space>
                </Card>
              ))}
            </Space>
          )}
        </div>
      </div>
    </div>
  );
}