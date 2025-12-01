'use client';

import { useState, useCallback } from 'react';
import { User, CreateUserDto, UpdateUserDto } from '@/services/api';

export function useUserForm() {
  const [showModal, setShowModal] = useState(false);
  const [editingUser, setEditingUser] = useState<User | null>(null);
  const [formData, setFormData] = useState<CreateUserDto>({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    phone: '',
  });

  const openCreateModal = useCallback(() => {
    setEditingUser(null);
    setFormData({ name: '', email: '', password: '', confirmPassword: '', phone: '' });
    setShowModal(true);
  }, []);

  const openEditModal = useCallback((user: User) => {
    setEditingUser(user);
    setFormData({
      name: user.name,
      email: user.email,
      password: '',
      confirmPassword: '',
      phone: user.phone || '',
    });
    setShowModal(true);
  }, []);

  const closeModal = useCallback(() => {
    setShowModal(false);
    setEditingUser(null);
    setFormData({ name: '', email: '', password: '', confirmPassword: '', phone: '' });
  }, []);

  const updateField = useCallback((field: keyof CreateUserDto, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  }, []);

  const prepareUpdateData = useCallback((): UpdateUserDto => {
    const updateData: UpdateUserDto = {
      name: formData.name,
      email: formData.email,
      phone: formData.phone || undefined,
    };
    
    if (formData.password) {
      updateData.password = formData.password;
      updateData.confirmPassword = formData.confirmPassword;
    }
    
    return updateData;
  }, [formData]);

  const validatePasswords = useCallback((): boolean => {
    if (!editingUser && formData.password !== formData.confirmPassword) {
      return false;
    }
    if (editingUser && formData.password && formData.password !== formData.confirmPassword) {
      return false;
    }
    return true;
  }, [editingUser, formData]);

  return {
    showModal,
    editingUser,
    formData,
    openCreateModal,
    openEditModal,
    closeModal,
    updateField,
    prepareUpdateData,
    validatePasswords,
    setShowModal,
  };
}

