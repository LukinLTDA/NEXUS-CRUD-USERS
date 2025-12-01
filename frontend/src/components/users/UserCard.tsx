'use client';

import { 
  Card, 
  CardContent, 
  Button, 
  Avatar, 
  Typography, 
  Box, 
  Stack,
  Divider,
  alpha
} from '@mui/material';
import { Edit, Delete, Email, Phone } from '@mui/icons-material';
import { User } from '@/services/api';

interface UserCardProps {
  user: User;
  onEdit: (user: User) => void;
  onDelete: (id: number) => void;
}

export default function UserCard({ user, onEdit, onDelete }: UserCardProps) {
  const getInitials = (name: string) => {
    return name
      .split(' ')
      .map(n => n[0])
      .join('')
      .toUpperCase()
      .slice(0, 2);
  };

  return (
    <Card 
      elevation={0}
      sx={{ 
        height: '100%',
        background: 'linear-gradient(135deg, #ffffff 0%, #f8f9fa 100%)',
        borderRadius: '16px',
        border: '1px solid',
        borderColor: alpha('#1976d2', 0.1),
        display: 'flex',
        flexDirection: 'column',
        transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
        position: 'relative',
        overflow: 'hidden',
        '&::before': {
          content: '""',
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          height: '4px',
          background: 'linear-gradient(90deg, #1976d2 0%, #42a5f5 100%)',
        },
        '&:hover': {
          transform: 'translateY(-8px) scale(1.02)',
          boxShadow: '0 12px 40px rgba(25, 118, 210, 0.15)',
          borderColor: alpha('#1976d2', 0.3),
        }
      }}
    >
      <CardContent sx={{ display: 'flex', flexDirection: 'column', flexGrow: 1, p: 2 }}>
        <Box sx={{ display: 'flex', alignItems: 'flex-start', mb: 1.5 }}>
          {/* Avatar circular com gradiente */}
          <Avatar
            sx={{
              width: 50,
              height: 50,
              background: 'linear-gradient(135deg, #e3f2fd 0%, #bbdefb 100%)',
              color: '#1976d2',
              fontSize: '18px',
              fontWeight: 700,
              mr: 1.5,
              flexShrink: 0,
              boxShadow: '0 4px 12px rgba(25, 118, 210, 0.2)',
              border: '2px solid',
              borderColor: '#ffffff',
            }}
          >
            {getInitials(user.name)}
          </Avatar>

          {/* Informações do usuário */}
          <Box sx={{ flexGrow: 1, minWidth: 0 }}>
            <Typography 
              variant="h6" 
              sx={{ 
                fontSize: '1.1rem',
                fontWeight: 700,
                color: '#1a1a1a',
                mb: 0.5,
                lineHeight: 1.2,
                overflow: 'hidden',
                textOverflow: 'ellipsis',
                whiteSpace: 'nowrap'
              }}
            >
              {user.name}
            </Typography>
            
            <Stack spacing={1} sx={{ mt: 1 }}>
              <Box 
                sx={{ 
                  display: 'flex', 
                  alignItems: 'center',
                  p: 0.75,
                  borderRadius: '6px',
                  bgcolor: alpha('#e3f2fd', 0.3),
                  transition: 'all 0.2s ease',
                  '&:hover': {
                    bgcolor: alpha('#e3f2fd', 0.5),
                  }
                }}
              >
                <Email 
                  sx={{ 
                    fontSize: '16px', 
                    mr: 1, 
                    color: '#1976d2',
                  }} 
                />
                <Typography 
                  variant="body2" 
                  sx={{ 
                    color: '#424242',
                    fontWeight: 500,
                    fontSize: '0.875rem',
                    overflow: 'hidden',
                    textOverflow: 'ellipsis',
                    whiteSpace: 'nowrap'
                  }}
                >
                  {user.email}
                </Typography>
              </Box>
              
              {user.phone && (
                <Box 
                  sx={{ 
                    display: 'flex', 
                    alignItems: 'center',
                    p: 0.75,
                    borderRadius: '6px',
                    bgcolor: alpha('#e3f2fd', 0.3),
                    transition: 'all 0.2s ease',
                    '&:hover': {
                      bgcolor: alpha('#e3f2fd', 0.5),
                    }
                  }}
                >
                  <Phone 
                    sx={{ 
                      fontSize: '16px', 
                      mr: 1, 
                      color: '#1976d2',
                    }} 
                  />
                  <Typography 
                    variant="body2" 
                    sx={{ 
                      color: '#424242',
                      fontWeight: 500,
                      fontSize: '0.875rem'
                    }}
                  >
                    {user.phone}
                  </Typography>
                </Box>
              )}
            </Stack>
          </Box>
        </Box>

        <Divider sx={{ my: 1.5, borderColor: alpha('#1976d2', 0.1) }} />

        {/* Botões na parte inferior */}
        <Stack direction="row" spacing={1} sx={{ mt: 'auto' }}>
          <Button 
            variant="contained" 
            color="primary"
            size="small"
            startIcon={<Edit />}
            onClick={() => onEdit(user)} 
            fullWidth
            sx={{
              borderRadius: '8px',
              fontWeight: 600,
              textTransform: 'none',
              py: 0.8,
              background: 'linear-gradient(135deg, #1976d2 0%, #42a5f5 100%)',
              boxShadow: '0 4px 12px rgba(25, 118, 210, 0.3)',
              '&:hover': {
                background: 'linear-gradient(135deg, #1565c0 0%, #1976d2 100%)',
                boxShadow: '0 6px 16px rgba(25, 118, 210, 0.4)',
                transform: 'translateY(-2px)',
              },
              transition: 'all 0.2s ease',
            }}
          >
            Editar
          </Button>
          <Button 
            variant="contained" 
            color="error"
            size="small"
            startIcon={<Delete />}
            onClick={() => onDelete(user.id)} 
            fullWidth
            sx={{
              borderRadius: '8px',
              fontWeight: 600,
              textTransform: 'none',
              py: 0.8,
              background: 'linear-gradient(135deg, #d32f2f 0%, #f44336 100%)',
              boxShadow: '0 4px 12px rgba(211, 47, 47, 0.3)',
              '&:hover': {
                background: 'linear-gradient(135deg, #c62828 0%, #d32f2f 100%)',
                boxShadow: '0 6px 16px rgba(211, 47, 47, 0.4)',
                transform: 'translateY(-2px)',
              },
              transition: 'all 0.2s ease',
            }}
          >
            Excluir
          </Button>
        </Stack>
      </CardContent>
    </Card>
  );
}

