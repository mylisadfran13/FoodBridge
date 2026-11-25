import { useEffect, useState } from 'react';
import {
  Alert,
  Button,
  Card,
  Empty,
  Skeleton,
  Space,
  Tag,
  Typography,
  message,
} from 'antd';
import { requestsApi } from '../shared/api/requests';
import type { ListingRequest, RequestStatus } from '../entities/request/types';
import { useAuth } from '../app/providers/AuthContext';
import myRequestsBg from '../assets/my-requests.png';

const { Text } = Typography;

const STATUS_LABEL: Record<RequestStatus, { label: string; color: string }> = {
  pending: { label: 'Ожидает', color: 'gold' },
  confirmed: { label: 'Подтверждена', color: 'green' },
  rejected: { label: 'Отклонена', color: 'red' },
  cancelled: { label: 'Отменена', color: 'default' },
};

export default function MyRequestsPage() {
  const { user } = useAuth();
  const [messageApi, ctxHolder] = message.useMessage();
  const [requests, setRequests] = useState<ListingRequest[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [refreshKey, setRefreshKey] = useState(0);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      setIsLoading(true);
      setError(null);
      try {
        const data = await requestsApi.list();
        if (!cancelled) setRequests(data);
      } catch {
        if (!cancelled) setError('Не удалось загрузить заявки');
      } finally {
        if (!cancelled) setIsLoading(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [refreshKey]);

  const updateStatus = async (id: number, status: RequestStatus) => {
    try {
      const updated = await requestsApi.update(id, status);
      setRequests((prev) => prev.map((r) => (r.id === id ? updated : r)));
      messageApi.success('Статус обновлён');
    } catch (e: any) {
      messageApi.error(e?.response?.data?.detail ?? 'Не удалось обновить');
    }
  };

  const isRecipient = user?.role === 'recipient';

  return (
    <div
      style={{
        flex: 1,
        minHeight: 0,
        backgroundImage: `url(${myRequestsBg})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat',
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
              background: 'rgba(255, 255, 255, 0.5)',
              padding: '5px 8px',
              borderRadius: 12,
              marginBottom: 24,
              border: '2px solid #ED7470',
              boxShadow: '0 4px 12px rgba(0,0,0,0.05)',
              display: 'inline-block',
            }}
          >
            <Typography.Title level={3} style={{ margin: 0, color: '#ED7470' }}>
              {isRecipient ? 'Мои заявки' : 'Заявки на мои объявления'}
            </Typography.Title>
          </div>

          {isLoading ? (
            <Skeleton active paragraph={{ rows: 3 }} />
          ) : error ? (
            <Alert
              type="error"
              message={error}
              action={
                <Button size="small" onClick={() => setRefreshKey((k) => k + 1)}>
                  Повторить
                </Button>
              }
            />
          ) : requests.length === 0 ? (
            <div style={{ background: 'rgba(255, 255, 255, 0.8)', padding: 40, borderRadius: 12, textAlign: 'center' }}>
              <Empty description="Заявок пока нет" />
            </div>
          ) : (
            <Space orientation="vertical" size={16} style={{ width: '100%' }}>
              {requests.map((r) => {
                const st = STATUS_LABEL[r.status];
                const canCancel =
                  isRecipient && r.status === 'pending' && r.recipient_id === user?.id;
                const canModerate = !isRecipient && r.status === 'pending';
                
                return (
                  <Card
                    key={r.id}
                    style={{
                      background: '#fffdfa',
                      borderRadius: 12,
                      border: '3px solid #f0c4c2',
                      boxShadow: '0 4px 12px rgba(0,0,0,0.08)',
                    }}
                    styles={{ body: { padding: '16px 24px' } }}
                  >
                    <Space
                      orientation="vertical"
                      size={8}
                      style={{ width: '100%' }}
                    >
                      <Space
                        style={{ width: '100%', justifyContent: 'space-between' }}
                        wrap
                      >
                        <Text strong style={{ fontSize: 18 }}>{r.listing_title}</Text>
                        <Tag color={st.color}>{st.label}</Tag>
                      </Space>
                      
                      <Text type="secondary" style={{ fontSize: 14 }}>
                        {isRecipient
                          ? `Заявка от ${new Date(r.created_at).toLocaleString('ru-RU')}`
                          : `От: ${r.recipient_name} · ${new Date(r.created_at).toLocaleString('ru-RU')}`}
                      </Text>
                      
                      {r.message && (
                        <div style={{ 
                          background: '#fef6d4', 
                          padding: '8px 12px', 
                          borderRadius: 8, 
                          borderLeft: '3px solid #ED7470' 
                        }}>
                          <Text>«{r.message}»</Text>
                        </div>
                      )}
                      
                      {(canCancel || canModerate) && (
                        <div style={{ marginTop: 8 }}>
                          {canCancel && (
                            <Button
                              size="middle"
                              danger
                              onClick={() => updateStatus(r.id, 'cancelled')}
                            >
                              Отменить заявку
                            </Button>
                          )}
                          {canModerate && (
                            <Space>
                              <Button
                                size="middle"
                                type="primary"
                                onClick={() => updateStatus(r.id, 'confirmed')}
                              >
                                Подтвердить
                              </Button>
                              <Button
                                size="middle"
                                danger
                                onClick={() => updateStatus(r.id, 'rejected')}
                              >
                                Отклонить
                              </Button>
                            </Space>
                          )}
                        </div>
                      )}
                    </Space>
                  </Card>
                );
              })}
            </Space>
          )}
        </div>
      </div>
    </div>
  );
}