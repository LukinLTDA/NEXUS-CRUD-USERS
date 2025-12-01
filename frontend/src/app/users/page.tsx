'use client';

import { useEffect, useState } from 'react';
import { Add, Warning } from '@mui/icons-material';
import { User } from '@/services/api';
import { 
  Card, 
  CardContent, 
  Button, 
  Alert, 
  Snackbar,
  Box,
  alpha,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogContentText,
  DialogActions,
  Typography,
  IconButton
} from '@mui/material';
import { Close } from '@mui/icons-material';
import UserList from '@/components/users/UserList';
import UserModal from '@/components/users/UserModal';
import LoadingState from '@/components/users/LoadingState';
import { useAuth } from '@/hooks/users/useAuth';
import { useUsers } from '@/hooks/users/useUsers';
import { useUserForm } from '@/hooks/users/useUserForm';

export default function UsersPage() {
  const { user, isLoading: authLoading } = useAuth();
  const { users, loading, error, success, loadUsers, createUser, updateUser, deleteUser, setError, setSuccess } = useUsers();
  const { showModal, editingUser, formData, openCreateModal, openEditModal, closeModal, updateField, prepareUpdateData, validatePasswords } = useUserForm();
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [userToDelete, setUserToDelete] = useState<number | null>(null);

  useEffect(() => {
    if (user) {
      loadUsers();
    }
  }, [user, loadUsers]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validatePasswords()) {
      setError('As senhas não coincidem');
      return;
    }

    if (editingUser) {
      const success = await updateUser(editingUser.id, prepareUpdateData());
      if (success) closeModal();
    } else {
      const success = await createUser(formData);
      if (success) closeModal();
    }
  };

  const handleDeleteClick = (id: number) => {
    setUserToDelete(id);
    setDeleteDialogOpen(true);
  };

  const handleDeleteConfirm = async () => {
    if (userToDelete) {
      await deleteUser(userToDelete);
      setDeleteDialogOpen(false);
      setUserToDelete(null);
    }
  };

  const handleDeleteCancel = () => {
    setDeleteDialogOpen(false);
    setUserToDelete(null);
  };

  if (authLoading || !user) {
    return <LoadingState />;
  }

  return (

      <Box className="page-content">
      <Box sx={{ width: '100%', px: { xs: 1.5, sm: 2, md: 3 }, pt: 3 }}>
        {/* Snackbars para mensagens */}
        <Snackbar
          open={!!success}
          autoHideDuration={6000}
          onClose={() => setSuccess(null)}
          anchorOrigin={{ vertical: 'top', horizontal: 'right' }}
        >
          <Alert 
            onClose={() => setSuccess(null)} 
            severity="success" 
            sx={{ width: '100%', borderRadius: '10px' }}
          >
            {success}
          </Alert>
        </Snackbar>

        <Snackbar
          open={!!error && !showModal}
          autoHideDuration={6000}
          onClose={() => setError(null)}
          anchorOrigin={{ vertical: 'top', horizontal: 'right' }}
        >
          <Alert 
            onClose={() => setError(null)} 
            severity="error" 
            sx={{ width: '100%', borderRadius: '10px' }}
          >
            {error}
          </Alert>
        </Snackbar>

        {/* Card com botão de adicionar */}
        <Card 
          elevation={0}
          sx={{ 
            mb: 1.5,
            borderRadius: '12px',
            border:'2px solid',
            borderColor: alpha('#1976d2', 0.1),
            background: 'linear-gradient(135deg, #ffffff 0%, #f8f9fa 100%)',
          }}
        >
          <CardContent sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', p: 1.5 }}>
            <Typography 
              variant="h5" 
              sx={{ 
                fontSize: '1.5rem',
                fontWeight: 700,
                background: 'linear-gradient(135deg,rgb(82, 81, 81) 0%,rgb(0, 0, 0) 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              }}
            >
              Usuários
            </Typography>
            <Button 
              variant="contained"
              size="small"
              startIcon={<Add />}
              onClick={openCreateModal}
              sx={{
                borderRadius: '8px',
                textTransform: 'none',
                fontWeight: 600,
                px: 2,
                py: 0.8,
                fontSize: '0.875rem',
                background: 'linear-gradient(135deg, rgb(47, 93, 223) 0%, #1e40af 50%, rgb(35, 26, 161) 100%)',
                boxShadow: '0 4px 12px rgba(47, 93, 223, 0.3)',
                '&:hover': {
                  background: 'linear-gradient(135deg, #1e40af 0%, #2563eb 50%, #1a1a1a 100%)',
                  boxShadow: '0 6px 16px rgba(47, 93, 223, 0.4)',
                  transform: 'translateY(-2px)',
                },
                transition: 'all 0.2s ease',
              }}
            >
              Usuário
            </Button>
          </CardContent>
        </Card>

        {/* Lista de usuários */}
        <UserList 
          users={users} 
          loading={loading} 
          onEdit={openEditModal} 
          onDelete={handleDeleteClick} 
        />
      </Box>

      {/* Modal de usuário */}
      <UserModal
        show={showModal}
        editingUser={editingUser}
        formData={formData}
        error={error}
        onHide={closeModal}
        onSubmit={handleSubmit}
        onFormChange={updateField}
      />

      {/* Dialog de confirmação de exclusão */}
      <Dialog
        open={deleteDialogOpen}
        onClose={handleDeleteCancel}
        PaperProps={{
          sx: {
            borderRadius: '16px',
            background: 'linear-gradient(135deg, #ffffff 0%, #f8f9fa 100%)',
          }
        }}
      >
        <DialogTitle sx={{ 
          display: 'flex', 
          alignItems: 'center', 
          gap: 1,
          pb: 2,
          borderBottom: '1px solid',
          borderColor: 'divider'
        }}>
          <Warning color="error" />
          <Box component="span" sx={{ fontWeight: 600 }}>Confirmar Exclusão</Box>
          <IconButton
            aria-label="close"
            onClick={handleDeleteCancel}
            sx={{
              position: 'absolute',
              right: 8,
              top: 8,
              color: 'text.secondary',
            }}
          >
            <Close />
          </IconButton>
        </DialogTitle>
        <DialogContent sx={{ pt: 3 }}>
          <DialogContentText sx={{ fontSize: '1rem', color: 'text.primary' }}>
            Tem certeza que deseja excluir este usuário? Esta ação não pode ser desfeita.
          </DialogContentText>
        </DialogContent>
        <DialogActions sx={{ p: 3, pt: 2, borderTop: '1px solid', borderColor: 'divider' }}>
          <Button 
            onClick={handleDeleteCancel}
            variant="outlined"
            sx={{
              borderRadius: '10px',
              textTransform: 'none',
              fontWeight: 600,
              px: 3,
            }}
          >
            Cancelar
          </Button>
          <Button 
            onClick={handleDeleteConfirm}
            variant="contained"
            color="error"
            sx={{
              borderRadius: '10px',
              textTransform: 'none',
              fontWeight: 600,
              px: 3,
              background: 'linear-gradient(135deg, #d32f2f 0%, #f44336 100%)',
              '&:hover': {
                background: 'linear-gradient(135deg, #c62828 0%, #d32f2f 100%)',
              }
            }}
          >
            Excluir
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
}

