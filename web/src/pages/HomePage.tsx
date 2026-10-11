import { Typography, Button, Space, Row, Col, Card } from 'antd';
import { Link } from 'react-router-dom';
import {
  ShopOutlined,
  HeartOutlined,
  GlobalOutlined,
} from '@ant-design/icons';
import logo from '../assets/logo.png';

const { Title, Paragraph, Text } = Typography;

function HomePage() {
  return (
    <div
      style={{
        flex: 1,
        minHeight: 0,
        overflowY: 'auto',
        background: '#fbf3e7',
      }}
    >
      {}
      <div
        style={{
          padding: '64px 24px',
          maxWidth: 900,
          margin: '0 auto',
          textAlign: 'center',
        }}
      >
        <img
        src={logo}
        alt="FoodBridge"
        style={{
        maxWidth: 420,
        width: '100%',
        height: 'auto',
        marginBottom: 24,
        display: 'block',
        marginLeft: 'auto',
        marginRight: 'auto',
        }}
        />

        <Paragraph
          style={{
            fontSize: 20,
            color: '#444',
            marginBottom: 32,
            fontFamily: 'system-ui',
          }}
        >
          Сервис фудшеринга: заведения размещают излишки еды, а волонтёры
          и благотворительные организации находят их рядом и забирают
          бесплатно или со скидкой.
        </Paragraph>
        <Space size="middle" wrap>
          <Link to="/catalog">
            <Button
              type="primary"
              size="large"
              style={{ background: '#ED7470', borderColor: '#ED7470' }}
            >
              Смотреть предложения
            </Button>
          </Link>
          <Link to="/register">
            <Button size="large">Присоединиться</Button>
          </Link>
        </Space>
      </div>

      {}
      <div
        style={{
          padding: '0 24px 64px 24px',
          maxWidth: 1100,
          margin: '0 auto',
        }}
      >
        <Row gutter={[24, 24]}>
          <Col xs={24} md={8}>
            <Card
              style={{
                border: '2px solid #ED7470',
                borderRadius: 12,
                height: '100%',
                textAlign: 'center',
              }}
            >
              <ShopOutlined style={{ fontSize: 40, color: '#ED7470' }} />
              <Title level={4} style={{ marginTop: 16 }}>
                Для заведений
              </Title>
              <Text type="secondary">
                Разместите излишки еды - пекарни, кафе и рестораны могут
                передать её тем, кому она нужна, вместо того чтобы выбрасывать.
              </Text>
            </Card>
          </Col>

          <Col xs={24} md={8}>
            <Card
              style={{
                border: '2px solid #ED7470',
                borderRadius: 12,
                height: '100%',
                textAlign: 'center',
              }}
            >
              <HeartOutlined style={{ fontSize: 40, color: '#ED7470' }} />
              <Title level={4} style={{ marginTop: 16 }}>
                Для волонтёров
              </Title>
              <Text type="secondary">
                Найдите предложения рядом с вами и договоритесь о передаче.
                Подходит для фондов, приютов и неравнодушных людей.
              </Text>
            </Card>
          </Col>

          <Col xs={24} md={8}>
            <Card
              style={{
                border: '2px solid #ED7470',
                borderRadius: 12,
                height: '100%',
                textAlign: 'center',
              }}
            >
              <GlobalOutlined style={{ fontSize: 40, color: '#ED7470' }} />
              <Title level={4} style={{ marginTop: 16 }}>
                Меньше отходов
              </Title>
              <Text type="secondary">
                Вместе мы сокращаем количество пригодной к употреблению еды,
                которая отправляется в мусор.
              </Text>
            </Card>
          </Col>
        </Row>
      </div>

      {}
      <div
        style={{
          padding: '48px 24px 80px 24px',
          maxWidth: 900,
          margin: '0 auto',
          textAlign: 'center',
        }}
      >
        <Title level={2} style={{ color: '#ED7470' }}>
          Как это работает
        </Title>
        <Row gutter={[24, 24]} style={{ marginTop: 32 }}>
          <Col xs={24} md={8}>
            <Title level={3} style={{ color: '#ED7470' }}>
              1
            </Title>
            <Text strong>Регистрация</Text>
            <Paragraph type="secondary" style={{ marginTop: 8 }}>
              Создайте аккаунт заведения или получателя за минуту.
            </Paragraph>
          </Col>
          <Col xs={24} md={8}>
            <Title level={3} style={{ color: '#ED7470' }}>
              2
            </Title>
            <Text strong>Публикация или поиск</Text>
            <Paragraph type="secondary" style={{ marginTop: 8 }}>
              Заведение размещает объявление, получатель находит его в каталоге.
            </Paragraph>
          </Col>
          <Col xs={24} md={8}>
            <Title level={3} style={{ color: '#ED7470' }}>
              3
            </Title>
            <Text strong>Передача</Text>
            <Paragraph type="secondary" style={{ marginTop: 8 }}>
              Получатель оставляет заявку, заведение подтверждает - и вы
              договариваетесь о времени и месте.
            </Paragraph>
          </Col>
        </Row>
      </div>
    </div>
  );
}

export default HomePage;