import { useState } from 'react';
import { Form, Input, Button, Typography, Radio, message } from 'antd';
import { Link, Navigate, useNavigate } from 'react-router-dom';
import FormCard from '../shared/ui/FormCard';
import { useAuth } from '../app/providers/AuthContext';

const { Text } = Typography;

interface RegisterForm {
  name: string;
  email: string;
  password: string;
  city: string;
  role: 'organization' | 'recipient';
}

function RegisterPage() {
  const [form] = Form.useForm<RegisterForm>();
  const { register, isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const [submitting, setSubmitting] = useState(false);

  const onFinish = async (values: RegisterForm) => {
    setSubmitting(true);
    try {
      await register(values);
      navigate('/', { replace: true });
    } catch (e: unknown) {
      const detail =
        (e as { response?: { data?: { detail?: string } } })?.response?.data?.detail ??
        'Не удалось зарегистрироваться.';
      message.error(detail);
      setSubmitting(false);
    }
  };

  if (isAuthenticated && !submitting) {
    return <Navigate to="/" replace />;
  }

  return (
    <FormCard title="Регистрация">
      <Form
        form={form}
        layout="vertical"
        onFinish={onFinish}
        requiredMark={false}
        initialValues={{ role: 'organization' }}
      >
        <Form.Item
          label="Название / имя"
          name="name"
          rules={[{ required: true, message: 'Введите название или имя' }]}
        >
          <Input placeholder="Пекарня «хлебушек» или Имя" size="large" />
        </Form.Item>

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
          rules={[
            { required: true, message: 'Введите пароль' },
            { min: 8, message: 'Минимум 8 символов' },
          ]}
        >
          <Input.Password
            placeholder="••••••"
            size="large"
            autoComplete="new-password"
          />
        </Form.Item>

        <Form.Item
          label="Город"
          name="city"
          rules={[{ required: true, message: 'Укажите город' }]}
        >
          <Input placeholder="Москва" size="large" />
        </Form.Item>

        <Form.Item
          label="Кто вы?"
          name="role"
          rules={[{ required: true, message: 'Выберите роль' }]}
        >
          <Radio.Group>
            <Radio value="organization">Заведение</Radio>
            <Radio value="recipient">Получатель</Radio>
          </Radio.Group>
        </Form.Item>

        <Form.Item style={{ marginBottom: 12 }}>
          <Button
            type="primary"
            htmlType="submit"
            size="large"
            block
            loading={submitting}
          >
            Создать аккаунт
          </Button>
        </Form.Item>
      </Form>

      <div style={{ textAlign: 'center' }}>
        <Text type="secondary">Уже есть аккаунт? </Text>
        <Link to="/login" style={{ color: '#ED7470', fontWeight: 500 }}>
          Войти
        </Link>
      </div>
    </FormCard>
  );
}

export default RegisterPage;