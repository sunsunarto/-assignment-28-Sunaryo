'use client';
import React, { useState, useMemo, useCallback } from 'react';
import { Input, Button, Spin } from 'antd';
import { PlusOutlined } from '@ant-design/icons';
import StudentTable from '../components/StudentTable/page';
import StudentFormModal from '../components/StudentFormModal/page';
import { useStudents } from '../hooks/page';

const AdvancedCRUD = () => {
  const { students = [], loading, addOrUpdateStudent, deleteStudent } = useStudents();
  const [search, setSearch] = useState('');
  const [modalVisible, setModalVisible] = useState(false);
  const [editing, setEditing] = useState(null);

  const filtered = useMemo(() => {
    return students.filter((s) =>
      s.name.toLowerCase().includes(search.toLowerCase())
    );
  }, [search, students]);

  const handleOpenModal = useCallback((student = null) => {
    setEditing(student);
    setModalVisible(true);
  }, []);

  const handleCloseModal = useCallback(() => {
    setModalVisible(false);
    setEditing(null);
  }, []);

  const handleSubmit = useCallback(
    (values) => {
      addOrUpdateStudent({ ...editing, ...values }, !!editing);
      handleCloseModal();
    },
    [editing, addOrUpdateStudent, handleCloseModal]
  );

  return (
    <Spin spinning={loading}>
      <div style={{ marginBottom: 16, display: 'flex', justifyContent: 'space-between' }}>
        <Input
          placeholder="Search by name"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={{ width: 300 }}
        />
        <Button
          type="primary"
          icon={<PlusOutlined />}
          onClick={() => handleOpenModal()}
        >
          Add Student
        </Button>
      </div>

      <StudentTable
        data={filtered}
        onEdit={handleOpenModal}
        onDelete={deleteStudent}
      />

      <StudentFormModal
        visible={modalVisible}
        onCancel={handleCloseModal}
        onSubmit={handleSubmit}
        initialValues={editing}
      />
    </Spin>
  );
};

export default AdvancedCRUD;