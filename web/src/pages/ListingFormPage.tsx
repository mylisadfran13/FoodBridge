import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import {
  Button,
  DatePicker,
  Form,
  Input,
  InputNumber,
  Radio,
  Select,
  Skeleton,
  message,
} from 'antd';
import dayjs, { Dayjs } from 'dayjs';
import FormCard from '../shared/ui/FormCard';
import { listingsApi } from '../shared/api/listings';
import type {
  Listing,
  ListingCreatePayload,
  ListingType,
} from '../entities/listing/types';

interface FormValues {
  title: string;
  description: string;
  category: string;
  type: ListingType;
  discount_percent?: number | null;
  quantity: string;
  expires_at: Dayjs;
  address: string;
  city: string;
}

const CATEGORIES = ['Выпечка', 'Готовая еда', 'Продукты', 'Напитки', 'Другое'];

export default function ListingFormPage() {
  const { id } = useParams();
  const isEdit = Boolean(id);
  const navigate = useNavigate();
  const [form] = Form.useForm<FormValues>();
  const [messageApi, ctxHolder] = message.useMessage();
  const [isLoading, setIsLoading] = useState(isEdit);
  const [submitting, setSubmitting] = useState(false);
  const [listingType, setListingType] = useState<ListingType>('free');

  useEffect(() => {
    if (!isEdit || !id) return;
    let cancelled = false;
    (async () => {
      try {
        const data: Listing = await listingsApi.get(Number(id));
        if (cancelled) return;
        form.setFieldsValue({
          title: data.title,
          description: data.description,
          category: data.category,
          type: data.type,
          discount_percent: data.discount_percent,
          quantity: data.quantity,
          expires_at: dayjs(data.expires_at),
          address: data.address,
          city: data.city,
        });
        setListingType(data.type);
      } catch {
        messageApi.error('Не удалось загрузить объявление');
        navigate('/my-listings');
      } finally {
        if (!cancelled) setIsLoading(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [id, isEdit, form, messageApi, navigate]);

  const onFinish = async (values: FormValues) => {
    setSubmitting(true);
    try {
      const payload: ListingCreatePayload = {
        title: values.title,
        description: values.description,
        category: values.category,
        type: values.type,
        discount_percent:
          values.type === 'discount' ? values.discount_percent ?? null : null,
        quantity: values.quantity,
        expires_at: values.expires_at.toISOString(),
        address: values.address,
        city: values.city,
      };
      if (isEdit && id) {
        await listingsApi.update(Number(id), payload);
        messageApi.success('Объявление обновлено');
      } else {
        await listingsApi.create(payload);
        messageApi.success('Объявление создано');
      }
      navigate('/my-listings');
    } catch (e: any) {
      const detail = e?.response?.data?.detail ?? 'Не удалось сохранить';
      messageApi.error(typeof detail === 'string' ? detail : 'Ошибка валидации');
    } finally {
      setSubmitting(false);
    }
  };

  if (isLoading) {
    return (
      <div style={{ padding: 24 }}>
        <Skeleton active paragraph={{ rows: 6 }} />
      </div>
    );
  }

  return (
    <FormCard title={isEdit ? 'Редактирование объявления' : 'Новое объявление'}>
      {ctxHolder}
      <Form
        form={form}
        layout="vertical"
        onFinish={onFinish}
        requiredMark={false}
        initialValues={{ type: 'free' }}
        onValuesChange={(changed) => {
          if (changed.type) setListingType(changed.type);
        }}
      >
        <Form.Item
          label="Название"
          name="title"
          rules={[{ required: true, message: 'Введите название' }]}
        >
          <Input size="large" />
        </Form.Item>

        <Form.Item
          label="Описание"
          name="description"
          rules={[{ required: true, message: 'Опишите предложение' }]}
        >
          <Input.TextArea rows={3} />
        </Form.Item>

        <Form.Item
          label="Категория"
          name="category"
          rules={[{ required: true, message: 'Выберите категорию' }]}
        >
          <Select options={CATEGORIES.map((c) => ({ value: c, label: c }))} />
        </Form.Item>

        <Form.Item label="Тип" name="type" rules={[{ required: true }]}>
          <Radio.Group>
            <Radio value="free">Бесплатно</Radio>
            <Radio value="discount">Со скидкой</Radio>
          </Radio.Group>
        </Form.Item>

        {listingType === 'discount' && (
          <Form.Item
            label="Скидка, %"
            name="discount_percent"
            rules={[{ required: true, message: 'Укажите процент' }]}
          >
            <InputNumber min={1} max={90} style={{ width: '100%' }} />
          </Form.Item>
        )}

        <Form.Item
          label="Количество"
          name="quantity"
          rules={[{ required: true, message: 'Укажите количество' }]}
        >
          <Input placeholder="например, 10 порций" />
        </Form.Item>

        <Form.Item
          label="Годно до"
          name="expires_at"
          rules={[{ required: true, message: 'Выберите дату' }]}
        >
          <DatePicker
            showTime
            style={{ width: '100%' }}
            format="DD.MM.YYYY HH:mm"
          />
        </Form.Item>

        <Form.Item
          label="Город"
          name="city"
          rules={[{ required: true, message: 'Укажите город' }]}
        >
          <Input />
        </Form.Item>

        <Form.Item
          label="Адрес"
          name="address"
          rules={[{ required: true, message: 'Укажите адрес' }]}
        >
          <Input />
        </Form.Item>

        <Form.Item>
          <Button
            type="primary"
            htmlType="submit"
            block
            size="large"
            loading={submitting}
          >
            {isEdit ? 'Сохранить' : 'Создать объявление'}
          </Button>
        </Form.Item>
      </Form>
    </FormCard>
  );
}