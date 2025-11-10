import { Modal, Form, Input } from 'antd';

const StudentFormModal = ({ visible, onCancel, onSubmit, initialValues }) => {
  const [form] = Form.useForm();

  return (
    <Modal
      title={initialValues ? 'Edit Student' : 'Add Student'}
      open={visible}
      onCancel={onCancel}
      onOk={() => form.submit()}
    >
      <Form
        form={form}
        layout="vertical"
        initialValues={initialValues}
        onFinish={onSubmit}
      >
        <Form.Item
          name="name"
          label="Name"
          rules={[{ required: true, message: 'Name is required' }]}
        >
          <Input />
        </Form.Item>
        <Form.Item
          name="age"
          label="Age"
          rules={[
            { required: true, message: 'Age is required' },
            {
              type: 'number',
              min: 1,
              transform: (v) => Number(v),
              message: 'Age must be ≥ 1',
            },
          ]}
        >
          <Input type="number" />
        </Form.Item>
      </Form>
    </Modal>
  );
};

export default StudentFormModal;
