import { useCallback, useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import {
  Alert,
  Button,
  Card,
  Descriptions,
  Form,
  Input,
  Modal,
  Skeleton,
  Space,
  Tag,
  Typography,
  message,
} from 'antd';
import { listingsApi } from '../shared/api/listings';
import { requestsApi } from '../shared/api/requests';
import type { Listing } from '../entities/listing/types';
import { useAuth } from '../app/providers/AuthContext';
import Listings from '../assets/listing.jpg';

const { Text } = Typography;

function ListingPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user, isAuthenticated } = useAuth();
  const [messageApi, ctxHolder] = message.useMessage();

  const [listing, setListing] = useState<Listing | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [requestOpen, setRequestOpen] = useState(false);
  const [requestForm] = Form.useForm<{ message: string }>();
  const [submitting, setSubmitting] = useState(false);

  const load = useCallback(async () => {
    if (!id) return;
    setIsLoading(true);
    setError(null);
    try {
      const data = await listingsApi.get(Number(id));
      setListing(data);
    } catch (e: any) {
      if (e?.response?.status === 404) {
        setError('Объявление не найдено');
      } else {
        setError('Не удалось загрузить объявление');
      }
    } finally {
      setIsLoading(false);
    }
  }, [id]);

  useEffect(() => {
    load();
  }, [load]);

  const handleRequest = async (values: { message: string }) => {
    if (!listing) return;
    setSubmitting(true);
    try {
      await requestsApi.create({
        listing_id: listing.id,
        message: values.message || null,
      });
      messageApi.success('Заявка отправлена');
      setRequestOpen(false);
      requestForm.resetFields();
    } catch (e: any) {
      const detail = e?.response?.data?.detail ?? 'Не удалось отправить заявку';
      messageApi.error(detail);
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = () => {
    if (!listing) return;
    Modal.confirm({
      title: 'Удалить объявление?',
      content: 'Все заявки на него тоже будут удалены.',
      okText: 'Удалить',
      okButtonProps: { danger: true },
      cancelText: 'Отмена',
      onOk: async () => {
        await listingsApi.remove(listing.id);
        messageApi.success('Объявление удалено');
        navigate('/catalog');
      },
    });
  };

  const handleClose = async () => {
    if (!listing) return;
    await listingsApi.update(listing.id, { status: 'closed' });
    messageApi.success('Объявление закрыто');
    load();
  };

  if (isLoading) {
    return (
      <div style={{ padding: 24 }}>
        <Skeleton active paragraph={{ rows: 4 }} />
      </div>
    );
  }

  if (error || !listing) {
    return (
      <div style={{ padding: 24 }}>
        <Alert
          type="error"
          message={error ?? 'Объявление не найдено'}
          action={
            <Link to="/catalog">
              <Button size="small">В каталог</Button>
            </Link>
          }
        />
      </div>
    );
  }

  const isOwner = isAuthenticated && user?.id === listing.organization_id;
  const canRequest =
    isAuthenticated && user?.role === 'recipient' && listing.status === 'active';

  return (
    <div
      style={{
        backgroundImage: `url(${Listings})`,
        backgroundSize: '100% 100%',
        backgroundRepeat: 'no-repeat',
        flex: 1,
        minHeight: 0,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 24,
      }}
    >
      {ctxHolder}
      <Card
        title={listing.title}
        extra={
          listing.status === 'closed' ? (
            <Tag>Закрыто</Tag>
          ) : listing.type === 'free' ? (
            <Tag color="green">Бесплатно</Tag>
          ) : (
            <Tag color="orange">−{listing.discount_percent}%</Tag>
          )
        }
        style={{
          border: `2px solid ${listing.type === 'free' ? '#52c41a' : '#fa8c16'}`,
          borderRadius: 12,
          width: '100%',
          maxWidth: 900,
        }}
      >
        <Space orientation="vertical" size={16} style={{ width: '100%' }}>
          <Text>{listing.description}</Text>

          <Descriptions column={1} bordered size="small">
            <Descriptions.Item label="Категория">{listing.category}</Descriptions.Item>
            <Descriptions.Item label="Количество">{listing.quantity}</Descriptions.Item>
            <Descriptions.Item label="Город">{listing.city}</Descriptions.Item>
            <Descriptions.Item label="Адрес">{listing.address}</Descriptions.Item>
            <Descriptions.Item label="Годно до">
              {new Date(listing.expires_at).toLocaleString('ru-RU')}
            </Descriptions.Item>
            <Descriptions.Item label="Заведение">
              {listing.organization_name}
            </Descriptions.Item>
          </Descriptions>

          <Space wrap>
            {canRequest && (
              <Button type="primary" onClick={() => setRequestOpen(true)}>
                Оставить заявку
              </Button>
            )}
            {isAuthenticated && user?.role === 'organization' && !isOwner && (
              <Text type="secondary">Заявки могут оставлять только получатели</Text>
            )}
            {!isAuthenticated && (
              <Link to="/login">
                <Button type="primary">Войдите, чтобы оставить заявку</Button>
              </Link>
            )}
            {isOwner && (
              <>
                <Link to={`/listings/${listing.id}/edit`}>
                  <Button>Редактировать</Button>
                </Link>
                {listing.status === 'active' && (
                  <Button onClick={handleClose}>Закрыть</Button>
                )}
                <Button danger onClick={handleDelete}>
                  Удалить
                </Button>
              </>
            )}
            <Link to="/catalog">
              <Button>Назад в каталог</Button>
            </Link>
          </Space>
        </Space>
      </Card>

      <Modal
        title={`Заявка на «${listing.title}»`}
        open={requestOpen}
        onCancel={() => setRequestOpen(false)}
        onOk={() => requestForm.submit()}
        confirmLoading={submitting}
        okText="Отправить"
        cancelText="Отмена"
      >
        <Form form={requestForm} layout="vertical" onFinish={handleRequest}>
          <Form.Item
            label="Сообщение (необязательно)"
            name="message"
            rules={[{ max: 500, message: 'Максимум 500 символов' }]}
          >
            <Input.TextArea
              rows={4}
              placeholder="Например: сможем забрать завтра до 15:00"
              showCount
              maxLength={500}
            />
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
}

export default ListingPage;