import { Card, Tag, Space, Typography } from 'antd';
import { Link } from 'react-router-dom';
import type { Listing } from './types';

const { Text } = Typography;

interface Props {
  listing: Listing;
}

function ListingCard({ listing }: Props) {
  return (
    <Link to={`/listings/${listing.id}`}>
      <Card
        title={listing.title}
        extra={
          listing.type === 'free' ? (
            <Tag color="green">Бесплатно</Tag>
          ) : (
            <Tag color="orange">−{listing.discountPercent}%</Tag>
          )
        }
        hoverable
        style={{
          background: '#f5f0da',
          border: '2px solid #ED7470',
          borderRadius: 12,
        }}
      >
        <Space orientation="vertical" size={4} style={{ width: '100%' }}>
          <Text type="secondary">{listing.category}</Text>
          <Text strong>{listing.quantity}</Text>
          <Text>
            {listing.city}, {listing.address}
          </Text>
          <Text type="secondary" style={{ fontSize: 12 }}>
            Годно до: {new Date(listing.expiresAt).toLocaleString('ru-RU')}
          </Text>
          <Text type="secondary" style={{ fontSize: 12 }}>
            {listing.organizationName}
          </Text>
        </Space>
      </Card>
    </Link>
  );
}

export default ListingCard;