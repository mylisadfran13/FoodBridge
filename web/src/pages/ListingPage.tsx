import { useParams, Link } from 'react-router-dom';
import { Typography, Card, Descriptions, Tag, Button, Space } from 'antd';
import { listings } from '../mock/listings';
import Listings from '../assets/listing.jpg';

const { Text } = Typography;

function ListingPage() {
  const { id } = useParams();
  const listing = listings.find((l) => l.id === Number(id));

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
      <Card
        title={listing.title}
        extra={
          listing.type === 'free' ? (
            <Tag color="green">Бесплатно</Tag>
          ) : (
            <Tag color="orange">−{listing.discountPercent}%</Tag>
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
              {new Date(listing.expiresAt).toLocaleString('ru-RU')}
            </Descriptions.Item>
            <Descriptions.Item label="Заведение">{listing.organizationName}</Descriptions.Item>
          </Descriptions>

          <Space>
            <Button type="primary">Оставить заявку</Button>
            <Link to="/catalog">
              <Button>Назад в каталог</Button>
            </Link>
          </Space>
        </Space>
      </Card>
    </div>
  );
}

export default ListingPage;