import { Card, Tag, Space, Typography } from 'antd';
import { Link } from 'react-router-dom';
import type { Listing } from './types';

const { Text } = Typography;

interface Props {
  listing: Listing;
}

function ListingCard({ listing }: Props) {
  const isClosed = listing.status === 'closed';

  return (
    <Link to={`/listings/${listing.id}`}>
      <Card
        title={listing.title}
        extra={
          isClosed ? (
            <Tag>Закрыто</Tag>
          ) : listing.type === 'free' ? (
            <Tag color="green">Бесплатно</Tag>
          ) : (
            <Tag color="orange">−{listing.discount_percent}%</Tag>
          )
        }
        hoverable
        style={{
          background: '#fff8d9',
          border: '2px solid #ED7470',
          borderRadius: 12,
          opacity: isClosed ? 0.6 : 1,
        }}
        styles={{
          header: { borderBottom: '1px solid #ED7470' }
        }}
      >
        <Space orientation="vertical" size={4} style={{ width: '100%' }}>
          <Text type="secondary">{listing.category}</Text>
          <Text strong>{listing.quantity}</Text>
          <Text>
            {listing.city}, {listing.address}
          </Text>
          <Text type="secondary" style={{ fontSize: 12 }}>
            Годно до: {new Date(listing.expires_at).toLocaleString('ru-RU')}
          </Text>
          <Text type="secondary" style={{ fontSize: 12 }}>
            {listing.organization_name}
          </Text>
        </Space>
      </Card>
    </Link>
  );
}

export default ListingCard;