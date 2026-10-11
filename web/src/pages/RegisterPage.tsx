import { Form, Input, Button, Typography, Radio } from 'antd';
import { Link } from 'react-router-dom';
import FormCard from '../components/FormCard';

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

  const onFinish = (values: RegisterForm) => {
    console.log('регистрация', values);
  };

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
          <Input
            placeholder="Пекарня «хлебушек» или Имя"
            size="large"
          />
        </Form.Item>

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
          <Button type="primary" htmlType="submit" size="large" block>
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