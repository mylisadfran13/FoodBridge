import { Button, Popover, Select, Form, Badge } from 'antd';
import { FilterOutlined } from '@ant-design/icons';
import type { ListingType } from '../../entities/listing/types';

interface Props {
  city?: string;
  category?: string;
  type?: ListingType;
  cityOptions: string[];
  categoryOptions: string[];
  onChange: (patch: {
    city?: string;
    category?: string;
    type?: ListingType;
  }) => void;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function FilterPopover({
  city,
  category,
  type,
  cityOptions,
  categoryOptions,
  onChange,
  open,
  onOpenChange,
}: Props) {
  const content = (
    <Form layout="vertical" style={{ width: 240 }}>
      <Form.Item label="Город" style={{ marginBottom: 12 }}>
        <Select
          placeholder="Любой"
          allowClear
          showSearch
          value={city}
          onChange={(val) => onChange({ city: val })}
          options={cityOptions.map((c) => ({ value: c, label: c }))}
          notFoundContent="Нет доступных городов"
        />
      </Form.Item>
      <Form.Item label="Категория" style={{ marginBottom: 12 }}>
        <Select
          placeholder="Любая"
          allowClear
          showSearch
          value={category}
          onChange={(val) => onChange({ category: val })}
          options={categoryOptions.map((c) => ({ value: c, label: c }))}
          notFoundContent="Нет доступных категорий"
        />
      </Form.Item>
      <Form.Item label="Тип" style={{ marginBottom: 0 }}>
        <Select
          placeholder="Любой"
          allowClear
          value={type}
          onChange={(val) => onChange({ type: val as ListingType | undefined })}
          options={[
            { value: 'free', label: 'Бесплатно' },
            { value: 'discount', label: 'Со скидкой' },
          ]}
        />
      </Form.Item>
    </Form>
  );

  return (
    <Popover
      content={content}
      title="Фильтры"
      trigger="click"
      open={open}
      onOpenChange={onOpenChange}
      placement="bottomRight"
    >
      <Badge dot={Boolean(city || type || category)}>
        <Button
          shape="circle"
          size="large"
          icon={<FilterOutlined />}
          style={{ background: '#fffbcf', border: '2px solid #b15855' }}
        />
      </Badge>
    </Popover>
  );
}