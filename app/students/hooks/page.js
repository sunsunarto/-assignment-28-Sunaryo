import { useState, useEffect, useCallback } from 'react';
import { notification } from 'antd';

export const useStudents = () => {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(false);

  const fetchData = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/students', { method: 'GET' }); // ✅ GET method explicitly
      if (!res.ok) throw new Error(`Status ${res.status}`);
      const data = await res.json();
      setStudents(Array.isArray(data) ? data : []);
    } catch (error) {
      console.error('Fetch error:', error);
      notification.error({ message: 'Failed to fetch students' });
    } finally {
      setLoading(false);
    }
  }, []);

  const addOrUpdateStudent = async (student, isEdit = false) => {
    setLoading(true);
    try {
      const url = isEdit ? `/api/students/${student.id}` : '/api/students';
      const method = isEdit ? 'PUT' : 'POST';
      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: student.name, age: student.age }),
      });

      if (!res.ok) {
        const errorText = await res.text();
        throw new Error(errorText || 'Unknown error');
      }

      notification.success({ message: isEdit ? 'Student updated' : 'Student added' });
      fetchData();
    } catch (error) {
      console.error('Save error:', error);
      notification.error({ message: 'Failed to save student' });
    } finally {
      setLoading(false);
    }
  };


  const deleteStudent = async (id) => {
    setLoading(true);
    try {
      const res = await fetch(`/api/students/${id}`, { method: 'DELETE' });
      if (!res.ok) {
        const errorText = await res.text();
        throw new Error(errorText || 'Unknown error');
      }

      notification.success({ message: 'Student deleted' });
      fetchData();
    } catch (error) {
      console.error('Delete error:', error);
      notification.error({ message: 'Failed to delete student' });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  return { students, loading, fetchData, addOrUpdateStudent, deleteStudent };
};
