import React, { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import {
  Avatar,
  Button,
  CssBaseline,
  TextField,
  FormControlLabel,
  Checkbox,
  Link as MuiLink,
  Paper,
  Box,
  Grid,
  Typography,
  Alert,
  Container,
} from '@mui/material'
import { LockOutlined as LockOutlinedIcon } from '@mui/icons-material'
import { useAuth } from '../contexts/AuthContext'

export default function Login() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const { login } = useAuth()
  const navigate = useNavigate()

  const handleSubmit = async (event) => {
    event.preventDefault()
    setError('')
    setLoading(true)

    try {
      const result = await login(email, password)
      if (result.success) {
        navigate('/')
      } else {
        setError(result.error || 'Login failed')
      }
    } catch (err) {
      setError('Network error or server unavailable')
    } finally {
      setLoading(false)
    }
  }

  return (
    <Box 
      sx={{
        minHeight: '100vh',
        background: 'linear-gradient(135deg, #0f0f23 0%, #1a1a2e 50%, #16213e 100%)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        position: 'relative',
        overflow: 'hidden',
        '&::before': {
          content: '""',
          position: 'absolute',
          width: '200%',
          height: '200%',
          background: 'radial-gradient(circle, rgba(255, 0, 128, 0.1) 0%, transparent 70%)',
          animation: 'pulse 4s ease-in-out infinite',
        },
        '@keyframes pulse': {
          '0%, 100%': { transform: 'scale(1)', opacity: 0.5 },
          '50%': { transform: 'scale(1.1)', opacity: 0.8 },
        }
      }}
    >
      <Container component="main" maxWidth="xs">
        <CssBaseline />
        <Box
          sx={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
          }}
        >
          <Avatar 
            sx={{ 
              m: 1, 
              background: 'linear-gradient(45deg, #ff0080, #ff4d94)',
              boxShadow: '0 0 20px rgba(255, 0, 128, 0.6)',
            }}
          >
            <LockOutlinedIcon />
          </Avatar>
          <Typography 
            component="h1" 
            variant="h5"
            sx={{
              color: '#ff0080',
              fontWeight: 'bold',
              textShadow: '0 0 20px rgba(255, 0, 128, 0.8)',
              letterSpacing: '2px',
              mb: 1,
            }}
          >
            SIGN IN
          </Typography>
          <Typography 
            variant="body2" 
            sx={{ 
              color: '#a0a0a0', 
              textAlign: 'center', 
              mb: 3,
              fontSize: '14px'
            }}
          >
            Access fraud detection tools and analytics
          </Typography>
          {error && (
            <Alert 
              severity="error" 
              sx={{ 
                mt: 2, 
                width: '100%',
                background: 'rgba(255, 0, 128, 0.1)',
                border: '1px solid rgba(255, 0, 128, 0.5)',
                color: '#ff0080',
                '& .MuiAlert-icon': {
                  color: '#ff0080',
                }
              }}
            >
              {error}
            </Alert>
          )}
          <Box component="form" noValidate onSubmit={handleSubmit} sx={{ mt: 1, width: '100%' }}>
            <TextField
              margin="normal"
              required
              fullWidth
              id="email"
              label="Email Address"
              name="email"
              autoComplete="email"
              autoFocus
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              InputLabelProps={{ 
                style: { color: '#a0a0a0' } 
              }} 
              InputProps={{ 
                style: { 
                  color: '#ffffff',
                  background: 'rgba(255, 255, 255, 0.1)',
                  borderRadius: '12px',
                } 
              }}
              sx={{
                '& .MuiOutlinedInput-root': {
                  '& fieldset': { borderColor: 'rgba(255, 0, 128, 0.3)' },
                  '&:hover fieldset': { borderColor: '#ff0080' },
                  '&.Mui-focused fieldset': { borderColor: '#ff0080' },
                },
                mb: 2,
              }}
            />
            <TextField
              margin="normal"
              required
              fullWidth
              name="password"
              label="Password"
              type="password"
              id="password"
              autoComplete="current-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              InputLabelProps={{ 
                style: { color: '#a0a0a0' } 
              }} 
              InputProps={{ 
                style: { 
                  color: '#ffffff',
                  background: 'rgba(255, 255, 255, 0.1)',
                  borderRadius: '12px',
                } 
              }}
              sx={{
                '& .MuiOutlinedInput-root': {
                  '& fieldset': { borderColor: 'rgba(255, 0, 128, 0.3)' },
                  '&:hover fieldset': { borderColor: '#ff0080' },
                  '&.Mui-focused fieldset': { borderColor: '#ff0080' },
                },
                mb: 2,
              }}
            />
            <Button
              type="submit"
              fullWidth
              variant="contained"
              disabled={loading}
              sx={{
                background: 'linear-gradient(45deg, #ff0080, #ff4d94)',
                color: '#fff',
                fontWeight: 'bold',
                padding: '12px 24px',
                borderRadius: '25px',
                fontSize: '16px',
                letterSpacing: '1px',
                boxShadow: '0 10px 25px rgba(255, 0, 128, 0.4)',
                transition: 'all 0.3s ease',
                '&:hover': {
                  background: 'linear-gradient(45deg, #ff4d94, #ff0080)',
                  boxShadow: '0 15px 35px rgba(255, 0, 128, 0.6)',
                  transform: 'translateY(-2px)',
                },
                '&:disabled': {
                  background: 'rgba(255, 255, 255, 0.1)',
                  color: '#666',
                },
                mb: 3,
              }}
            >
              {loading ? 'SIGNING IN...' : 'SIGN IN'}
            </Button>
            <Box sx={{ mt: 2, mb: 2 }}>
              <Button
                component={Link}
                to="/register"
                fullWidth
                variant="outlined"
                aria-label="Create new account"
                sx={{
                  borderColor: '#ff0080',
                  color: '#ff0080',
                  fontWeight: 'bold',
                  padding: '12px 24px',
                  borderRadius: '25px',
                  fontSize: '16px',
                  letterSpacing: '1px',
                  minHeight: '48px',
                  '&:hover': {
                    borderColor: '#ff4d94',
                    backgroundColor: 'rgba(255, 0, 128, 0.1)',
                    color: '#ff4d94',
                  },
                  '&:focus': {
                    outline: '2px solid #ff0080',
                    outlineOffset: '2px',
                  }
                }}
              >
                CREATE NEW ACCOUNT
              </Button>
            </Box>
            <Grid container justifyContent="center">
              <Grid item>
                <MuiLink 
                  href="#" 
                  variant="body2"
                  sx={{ 
                    color: '#a0a0a0',
                    textDecoration: 'none',
                    '&:hover': {
                      color: '#ff0080',
                      textDecoration: 'underline',
                    }
                  }}
                >
                  Forgot password?
                </MuiLink>
              </Grid>
            </Grid>
          </Box>
        </Box>
      </Container>
    </Box>
  )
}