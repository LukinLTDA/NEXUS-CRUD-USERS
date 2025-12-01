'use client';

import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  TextField,
  Alert,
  Stack,
  Box,
  IconButton,
  InputAdornment,
} from '@mui/material';
import { Edit, Add, Close, Visibility, VisibilityOff } from '@mui/icons-material';
import { useState } from 'react';
import { User, CreateUserDto, UpdateUserDto } from '@/services/api';

interface UserModalProps {
  show: boolean;
  editingUser: User | null;
  formData: CreateUserDto;
  error: string | null;
  onHide: () => void;
  onSubmit: (e: React.FormEvent) => void;
  onFormChange: (field: keyof CreateUserDto, value: string) => void;
}

export default function UserModal({
  show,
  editingUser,
  formData,
  error,
  onHide,
  onSubmit,
  onFormChange,
}: UserModalProps) {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  return (
    <Dialog 
      open={show} 
      onClose={onHide}
      maxWidth="sm"
      fullWidth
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
        {editingUser ? (
          <>
            <Edit color="primary" />
            <Box component="span" sx={{ fontWeight: 600 }}>Editar Usuário</Box>
          </>
        ) : (
          <>
            <Add color="primary" />
            <Box component="span" sx={{ fontWeight: 600 }}>Novo Usuário</Box>
          </>
        )}
        <IconButton
          aria-label="close"
          onClick={onHide}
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
      
      <form onSubmit={onSubmit}>
        <DialogContent sx={{ pt: 3 }}>
          {error && (
            <Alert severity="error" sx={{ mb: 3, borderRadius: '8px' }}>
              {error}
            </Alert>
          )}
          
          <Stack spacing={3}>
            <TextField
              label="Nome Completo"
              fullWidth
              required
              value={formData.name}
              onChange={(e) => onFormChange('name', e.target.value)}
              variant="outlined"
              sx={{
                '& .MuiOutlinedInput-root': {
                  borderRadius: '10px',
                }
              }}
            />

            <TextField
              label="Email"
              type="email"
              fullWidth
              required
              value={formData.email}
              onChange={(e) => onFormChange('email', e.target.value)}
              variant="outlined"
              sx={{
                '& .MuiOutlinedInput-root': {
                  borderRadius: '10px',
                }
              }}
            />

            {!editingUser && (
              <>
                <TextField
                  label="Senha"
                  type={showPassword ? 'text' : 'password'}
                  fullWidth
                  required
                  value={formData.password}
                  onChange={(e) => onFormChange('password', e.target.value)}
                  variant="outlined"
                  inputProps={{ minLength: 6 }}
                  InputProps={{
                    endAdornment: (
                      <InputAdornment position="end">
                        <IconButton
                          onClick={() => setShowPassword(!showPassword)}
                          edge="end"
                        >
                          {showPassword ? <VisibilityOff /> : <Visibility />}
                        </IconButton>
                      </InputAdornment>
                    ),
                  }}
                  sx={{
                    '& .MuiOutlinedInput-root': {
                      borderRadius: '10px',
                    }
                  }}
                />

                <TextField
                  label="Confirmar Senha"
                  type={showConfirmPassword ? 'text' : 'password'}
                  fullWidth
                  required
                  value={formData.confirmPassword}
                  onChange={(e) => onFormChange('confirmPassword', e.target.value)}
                  variant="outlined"
                  inputProps={{ minLength: 6 }}
                  InputProps={{
                    endAdornment: (
                      <InputAdornment position="end">
                        <IconButton
                          onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                          edge="end"
                        >
                          {showConfirmPassword ? <VisibilityOff /> : <Visibility />}
                        </IconButton>
                      </InputAdornment>
                    ),
                  }}
                  sx={{
                    '& .MuiOutlinedInput-root': {
                      borderRadius: '10px',
                    }
                  }}
                />
              </>
            )}

            {editingUser && (
              <>
                <TextField
                  label="Nova Senha (deixe em branco para manter a atual)"
                  type={showPassword ? 'text' : 'password'}
                  fullWidth
                  value={formData.password}
                  onChange={(e) => onFormChange('password', e.target.value)}
                  variant="outlined"
                  inputProps={{ minLength: 6 }}
                  placeholder="Deixe em branco para manter a senha atual"
                  InputProps={{
                    endAdornment: (
                      <InputAdornment position="end">
                        <IconButton
                          onClick={() => setShowPassword(!showPassword)}
                          edge="end"
                        >
                          {showPassword ? <VisibilityOff /> : <Visibility />}
                        </IconButton>
                      </InputAdornment>
                    ),
                  }}
                  sx={{
                    '& .MuiOutlinedInput-root': {
                      borderRadius: '10px',
                    }
                  }}
                />

                {formData.password && (
                  <TextField
                    label="Confirmar Nova Senha"
                    type={showConfirmPassword ? 'text' : 'password'}
                    fullWidth
                    value={formData.confirmPassword}
                    onChange={(e) => onFormChange('confirmPassword', e.target.value)}
                    variant="outlined"
                    inputProps={{ minLength: 6 }}
                    InputProps={{
                      endAdornment: (
                        <InputAdornment position="end">
                          <IconButton
                            onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                            edge="end"
                          >
                            {showConfirmPassword ? <VisibilityOff /> : <Visibility />}
                          </IconButton>
                        </InputAdornment>
                      ),
                    }}
                    sx={{
                      '& .MuiOutlinedInput-root': {
                        borderRadius: '10px',
                      }
                    }}
                  />
                )}
              </>
            )}

            <TextField
              label="Telefone (opcional)"
              fullWidth
              value={formData.phone || ''}
              onChange={(e) => onFormChange('phone', e.target.value)}
              placeholder="(11) 98765-4321"
              variant="outlined"
              sx={{
                '& .MuiOutlinedInput-root': {
                  borderRadius: '10px',
                }
              }}
            />
          </Stack>
        </DialogContent>

        <DialogActions sx={{ p: 3, pt: 2, borderTop: '1px solid', borderColor: 'divider' }}>
          <Button 
            onClick={onHide}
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
            type="submit"
            variant="contained"
            sx={{
              borderRadius: '10px',
              textTransform: 'none',
              fontWeight: 600,
              px: 3,
              background: 'linear-gradient(135deg, #1976d2 0%, #42a5f5 100%)',
              '&:hover': {
                background: 'linear-gradient(135deg, #1565c0 0%, #1976d2 100%)',
              }
            }}
          >
            {editingUser ? 'Atualizar' : 'Criar'}
          </Button>
        </DialogActions>
      </form>
    </Dialog>
  );
}

