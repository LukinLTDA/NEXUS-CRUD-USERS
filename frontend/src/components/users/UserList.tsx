'use client';

import { Grid, Card, CardContent, Typography, Box, CircularProgress } from '@mui/material';
import { Inbox } from '@mui/icons-material';
import { User } from '@/services/api';
import UserCard from './UserCard';

interface UserListProps {
  users: User[];
  loading: boolean;
  onEdit: (user: User) => void;
  onDelete: (id: number) => void;
}

export default function UserList({ users, loading, onEdit, onDelete }: UserListProps) {
  if (loading) {
    return (
      <Box 
        sx={{ 
          display: 'flex', 
          justifyContent: 'center', 
          alignItems: 'center', 
          minHeight: '400px' 
        }}
      >
        <CircularProgress size={60} thickness={4} />
      </Box>
    );
  }

  if (users.length === 0) {
    return (
      <Card 
        elevation={0}
        sx={{ 
          borderRadius: '16px',
          border: '1px solid',
          borderColor: 'divider',
          background: 'linear-gradient(135deg, #ffffff 0%, #f8f9fa 100%)',
        }}
      >
        <CardContent sx={{ textAlign: 'center', py: 6 }}>
          <Box sx={{ mb: 2 }}>
            <Inbox sx={{ fontSize: 64, color: 'text.secondary', opacity: 0.5 }} />
          </Box>
          <Typography variant="h5" sx={{ fontWeight: 600, mb: 1, color: 'text.primary' }}>
            Nenhum usuário encontrado
          </Typography>
          <Typography variant="body1" sx={{ color: 'text.secondary' }}>
            Clique no botão acima para adicionar seu primeiro usuário!
          </Typography>
        </CardContent>
      </Card>
    );
  }

  return (
    <Grid container spacing={3}>
      {users.map((user) => (
        <Grid item xs={12} sm={6} md={4} lg={3} key={user.id}>
          <UserCard user={user} onEdit={onEdit} onDelete={onDelete} />
        </Grid>
      ))}
    </Grid>
  );
}

