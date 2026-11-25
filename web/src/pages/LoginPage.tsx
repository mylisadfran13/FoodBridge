import { useState } from 'react';
import { Form, Input, Button, Typography, message } from 'antd';
import { Link, Navigate, useLocation, useNavigate } from 'react-router-dom';
import FormCard from '../shared/ui/FormCard';
import { useAuth } from '../app/providers/AuthContext';

const { Text } = Typography;

interface LoginForm {
  email: string;
  password: string;
}

interface LocationState {
  from?: { pathname?: string };
}

function LoginPage() {
  const [form] = Form.useForm<LoginForm>();
  const { login, isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [submitting, setSubmitting] = useState(false);

  const onFinish = async (values: LoginForm) => {
    setSubmitting(true);
    try {
      await login(values.email, values.password);
      const from = (location.state as LocationState | null)?.from?.pathname;
      navigate(from ?? '/', { replace: true });
    } catch (e: unknown) {
      const detail =
        (e as { response?: { data?: { detail?: string } } })?.response?.data?.detail ??
        'Не удалось войти. Попробуйте ещё раз.';
      message.error(detail);
      setSubmitting(false); 
    }
  };

  if (isAuthenticated && !submitting) {
    return <Navigate to="/" replace />;
  }

  return (
    <FormCard title="Вход">
      <Form
        form={form}
        layout="vertical"
        onFinish={onFinish}
        requiredMark={false}
      >
        <Form.Item
          label="Email"
          name="email"
          rules={[
            { required: true, message: 'Введите email' },
            { type: 'email', message: 'Некорректный email' },
          ]}
        >
          <Input placeholder="you@example.com" size="large" autoComplete="email" />
        </Form.Item>

        <Form.Item
          label="Пароль"
          name="password"
          rules={[{ required: true, message: 'Введите пароль' }]}
        >
          <Input.Password
            placeholder="••••••"
            size="large"
            autoComplete="current-password"
          />
        </Form.Item>

        <Form.Item style={{ marginBottom: 12 }}>
          <Button
            type="primary"
            htmlType="submit"
            size="large"
            block
            loading={submitting}
          >
            Войти
          </Button>
        </Form.Item>
      </Form>

      <div style={{ textAlign: 'center' }}>
        <Text type="secondary">Нет аккаунта? </Text>
        <Link to="/register" style={{ color: '#ED7470', fontWeight: 500 }}>
          Зарегистрироваться
        </Link>
      </div>
    </FormCard>
  );
}

export default LoginPage;