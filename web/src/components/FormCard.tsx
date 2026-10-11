import { Card } from 'antd';
import type { ReactNode } from 'react';

interface Props {
  title: string;
  children: ReactNode;
}

function FormCard({ title, children }: Props) {
  return (
    <div
      style={{
        flex: 1,
        minHeight: 0,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 24,
        background: '#fbf3e7',
        overflowY: 'auto',
      }}
    >
      <Card
        title={title}
        style={{
          width: '100%',
          maxWidth: 440,
          border: '2px solid #ED7470',
          borderRadius: 12,
        }}
      >
        {children}
      </Card>
    </div>
  );
}

export default FormCard;