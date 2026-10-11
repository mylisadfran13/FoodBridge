import { Form, Input, Button, Typography, message } from 'antd';
import { Link } from 'react-router-dom';
import FormCard from '../components/FormCard';

const { Text } = Typography;

interface LoginForm {
  email: string;
  password: string;
}

function LoginPage() {
  const [form] = Form.useForm<LoginForm>();

  const onFinish = (values: LoginForm) => {
    console.log('Логин:', values);
    message.info('Вход появится в следующих лабораторных');
  };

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
          <Input placeholder="you@example.com" size="large" />
        </Form.Item>

        <Form.Item
          label="Пароль"
          name="password"
          rules={[
            { required: true, message: 'Введите пароль' },
            { min: 6, message: 'Минимум 6 символов' },
          ]}
        >
          <Input.Password placeholder="••••••" size="large" />
        </Form.Item>

        <Form.Item style={{ marginBottom: 12 }}>
          <Button
            type="primary"
            htmlType="submit"
            size="large"
            block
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