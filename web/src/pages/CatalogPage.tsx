import { useState } from 'react';
import { Typography, Card, Tag, Space, Input, Button, Popover, Select, Form, Badge } from 'antd';
import { FilterOutlined } from '@ant-design/icons';
import { listings } from '../mock/listings';
import tablecloth from '../assets/tablecloth.jpg';
import { Link } from 'react-router-dom';

const { Text } = Typography;

function CatalogPage() {
  const [search, setSearch] = useState('');
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [city, setCity] = useState<string | undefined>();
  const [type, setType] = useState<string | undefined>();
  const [category, setCategory] = useState<string | undefined>();

  const filterContent = (
    <Form layout="vertical" style={{ width: 240 }}>
      <Form.Item label="Город" style={{ marginBottom: 12 }}>
        <Select
          placeholder="Любой"
          allowClear
          value={city}
          onChange={setCity}
          options={[
            { value: 'Москва', label: 'Москва' },
            { value: 'Санкт-Петербург', label: 'Санкт-Петербург' },
            { value: 'Пермь', label: 'Пермь' },
            { value: 'Иваново', label: 'Иваново' },
          ]}
        />
      </Form.Item>
      <Form.Item label="Категория" style={{ marginBottom: 12 }}>
        <Select
          placeholder="Любая"
          allowClear
          value={category}
          onChange={setCategory}
          options={[
            { value: 'Выпечка', label: 'Выпечка' },
            { value: 'Готовая еда', label: 'Готовая еда' },
            { value: 'Продукты', label: 'Продукты' },
          ]}
        />
      </Form.Item>
      <Form.Item label="Тип" style={{ marginBottom: 0 }}>
        <Select
          placeholder="Любой"
          allowClear
          value={type}
          onChange={setType}
          options={[
            { value: 'free', label: 'Бесплатно' },
            { value: 'discount', label: 'Со скидкой' },
          ]}
        />
      </Form.Item>
    </Form>
  );

  return (
    <div
      style={{
        flex: 1,
        minHeight: 0,
        backgroundImage: `url(${tablecloth})`,
        backgroundSize: '100% 100%',
        backgroundRepeat: 'no-repeat',
        display: 'flex',
        flexDirection: 'column',
        padding: '110px 140px',
        boxSizing: 'border-box',
      }}
    >
      <div
        style={{
          flex: 1,
          minHeight: 0,
          overflowY: 'auto',
          paddingRight: 12,
        }}
      >
        <div style={{ display: 'flex', gap: 12, marginBottom: 16 }}>
          <Input
            placeholder="Поиск..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            allowClear
            size="large"
            style={{
              background: '#fdfdfd',
              border: '2px solid #b15855'
            }}
          />
          <Popover
            content={filterContent}
            title="Фильтры"
            trigger="click"
            open={filtersOpen}
            onOpenChange={setFiltersOpen}
            placement="bottomRight"
          >
            <Badge dot={Boolean(city || type || category)}>
              <Button shape="circle" size="large" icon={<FilterOutlined />}
              style={{
              background: '#fddfdf',
              border: '2px solid #b15855',
            }}
            />
            </Badge>
          </Popover>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          {listings.map((listing) => (
            <Link key={listing.id} to={`/listings/${listing.id}`}>
              <Card
              key={listing.id}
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
          ))}
        </div>
      </div>
    </div>
  );
}

export default CatalogPage;