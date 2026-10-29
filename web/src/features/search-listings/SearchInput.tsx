import { Input } from 'antd';

interface Props {
  value: string;
  onChange: (value: string) => void;
}

export function SearchInput({ value, onChange }: Props) {
  return (
    <Input
      placeholder="Поиск..."
      value={value}
      onChange={(e) => onChange(e.target.value)}
      allowClear
      size="large"
      style={{
        background: '#fdfdfd',
        border: '2px solid #b15855',
      }}
    />
  );
}