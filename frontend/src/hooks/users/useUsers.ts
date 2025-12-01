'use client';

import { useState, useCallback } from 'react';
import { usersApi, User, CreateUserDto, UpdateUserDto } from '@/services/api';

export function useUsers() {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  const loadUsers = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await usersApi.getAll();
      setUsers(data);
    } catch (err: any) {
      setError(err.response?.data?.message || 'Erro ao carregar usuários');
    } finally {
      setLoading(false);
    }
  }, []);

  const createUser = useCallback(async (data: CreateUserDto) => {
    try {
      setError(null);
      await usersApi.create(data);
      setSuccess('Usuário criado com sucesso!');
      await loadUsers();
      setTimeout(() => setSuccess(null), 3000);
      return true;
    } catch (err: any) {
      setError(err.response?.data?.message || 'Erro ao criar usuário');
      return false;
    }
  }, [loadUsers]);

  const updateUser = useCallback(async (id: number, data: UpdateUserDto) => {
    try {
      setError(null);
      await usersApi.update(id, data);
      setSuccess('Usuário atualizado com sucesso!');
      await loadUsers();
      setTimeout(() => setSuccess(null), 3000);
      return true;
    } catch (err: any) {
      setError(err.response?.data?.message || 'Erro ao atualizar usuário');
      return false;
    }
  }, [loadUsers]);

  const deleteUser = useCallback(async (id: number) => {
    try {
      setError(null);
      await usersApi.delete(id);
      setSuccess('Usuário excluído com sucesso!');
      await loadUsers();
      setTimeout(() => setSuccess(null), 3000);
      return true;
    } catch (err: any) {
      setError(err.response?.data?.message || 'Erro ao excluir usuário');
      return false;
    }
  }, [loadUsers]);

  return {
    users,
    loading,
    error,
    success,
    loadUsers,
    createUser,
    updateUser,
    deleteUser,
    setError,
    setSuccess,
  };
}

