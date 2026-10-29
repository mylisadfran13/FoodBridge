import { Button, Popover, Select, Form, Badge } from 'antd';
import { FilterOutlined } from '@ant-design/icons';

interface Props {
  city?: string;
  category?: string;
  type?: string;
  onChange: (patch: { city?: string; category?: string; type?: string }) => void;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function FilterPopover({ city, category, type, onChange, open, onOpenChange }: Props) {
  const content = (
    <Form layout="vertical" style={{ width: 240 }}>
      <Form.Item label="Город" style={{ marginBottom: 12 }}>
        <Select
          placeholder="Любой"
          allowClear
          value={city}
          onChange={(val) => onChange({ city: val })}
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
          onChange={(val) => onChange({ category: val })}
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
          onChange={(val) => onChange({ type: val })}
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
          style={{ background: '#fddfdf', border: '2px solid #b15855' }}
        />
      </Badge>
    </Popover>
  );
}