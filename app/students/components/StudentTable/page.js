import { Table, Button, Popconfirm } from 'antd';

const StudentTable = ({ data, onEdit, onDelete }) => {
  const columns = [
    { title: 'Name', dataIndex: 'name' },
    { title: 'Age', dataIndex: 'age' },
    {
      title: 'Actions',
      render: (_, record) => (
        <>
          <Button type="link" onClick={() => onEdit(record)}>Edit</Button>
          <Popconfirm title="Delete this student?" onConfirm={() => onDelete(record.id)}>
            <Button type="link" danger>Delete</Button>
          </Popconfirm>
        </>
      ),
    },
  ];

  return <Table rowKey="id" columns={columns} dataSource={data} pagination={{ pageSize: 5 }} />;
};

export default StudentTable;
