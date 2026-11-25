import { Card } from 'antd';
import type { ReactNode } from 'react';
import logoOutBg from '../../assets/logoOut.png';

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
        backgroundImage: `url(${logoOutBg})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat',
        overflowY: 'auto',
      }}
    >
      <Card
        title={<div style={{ textAlign: 'center', fontSize: 20 }}>{title}</div>}
        style={{
          width: '100%',
          maxWidth: 440,
          background: '#ffffff',
          border: '2px solid #ED7470',
          borderRadius: 12,
          boxShadow: '0 8px 24px rgba(0, 0, 0, 0.15)',
        }}
        styles={{ 
          header: { textAlign: 'center', borderBottom: '1px solid #fdf2f2' } 
        }}
      >
        {children}
      </Card>
    </div>
  );
}

export default FormCard;