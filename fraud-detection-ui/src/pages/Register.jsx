import React, { useState } from 'react'
import { TextField, Button, Card, Typography, Box, Link as MuiLink } from '@mui/material'
import { useAuth } from '../contexts/AuthContext'
import { useNavigate, Link } from 'react-router-dom'

export default function Register() {
  const [form, setForm] = useState({ name: "", email: "", password: "", role: "USER" })
  const { register } = useAuth()
  const navigate = useNavigate()

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    
    // Basic validation
    if (!form.name || !form.email || !form.password) {
      alert("Please fill in all required fields (Name, Email, Password)")
      return
    }
    
    if (form.password.length < 6) {
      alert("Password must be at least 6 characters long")
      return
    }
    
    try {
      const result = await register(form.name, form.email, form.password, form.role || 'USER')
      if (result.success) {
        alert("Signup successful! Welcome to Fraud Detection System.")
        navigate("/dashboard")
      } else {
        alert("Signup failed: " + result.error)
      }
    } catch (err) {
      alert("Signup failed: " + (err.message || "Network error or server unavailable"))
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
          background: 'radial-gradient(circle, rgba(0, 242, 254, 0.1) 0%, transparent 70%)',
          animation: 'pulse 4s ease-in-out infinite',
        },
        '@keyframes pulse': {
          '0%, 100%': { transform: 'scale(1)', opacity: 0.5 },
          '50%': { transform: 'scale(1.1)', opacity: 0.8 },
        }
      }}
    >
      <Card 
        sx={{
          background: 'rgba(255, 255, 255, 0.05)',
          backdropFilter: 'blur(20px)',
          border: '1px solid rgba(0, 242, 254, 0.3)',
          borderRadius: '20px',
          p: 6,
          width: '450px',
          boxShadow: '0 25px 45px rgba(0, 0, 0, 0.6), inset 0 0 20px rgba(0, 242, 254, 0.1)',
          position: 'relative',
          zIndex: 1,
        }}
      >
        <Typography 
          variant="h4" 
          sx={{
            mb: 1,
            textAlign: 'center',
            color: '#00f2fe',
            fontWeight: 'bold',
            textShadow: '0 0 20px rgba(0, 242, 254, 0.8)',
            letterSpacing: '2px',
          }}
        >
          CREATE ACCOUNT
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
          Create your fraud detection account
        </Typography>
        
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <TextField 
            name="name" 
            label="Full Name" 
            variant="outlined" 
            onChange={handleChange} 
            required 
            fullWidth 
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
                '& fieldset': { borderColor: 'rgba(0, 242, 254, 0.3)' },
                '&:hover fieldset': { borderColor: '#00f2fe' },
                '&.Mui-focused fieldset': { borderColor: '#00f2fe' },
              },
            }}
          />
          
          <TextField 
            name="email" 
            label="Email" 
            type="email" 
            onChange={handleChange} 
            required 
            fullWidth 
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
                '& fieldset': { borderColor: 'rgba(0, 242, 254, 0.3)' },
                '&:hover fieldset': { borderColor: '#00f2fe' },
                '&.Mui-focused fieldset': { borderColor: '#00f2fe' },
              },
            }}
          />
          
          <TextField 
            name="password" 
            label="Password" 
            type="password" 
            onChange={handleChange} 
            required 
            fullWidth 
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
                '& fieldset': { borderColor: 'rgba(0, 242, 254, 0.3)' },
                '&:hover fieldset': { borderColor: '#00f2fe' },
                '&.Mui-focused fieldset': { borderColor: '#00f2fe' },
              },
            }}
          />
          
          <TextField 
            name="role" 
            label="Role (admin/seller/customer)" 
            onChange={handleChange} 
            fullWidth 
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
                '& fieldset': { borderColor: 'rgba(0, 242, 254, 0.3)' },
                '&:hover fieldset': { borderColor: '#00f2fe' },
                '&.Mui-focused fieldset': { borderColor: '#00f2fe' },
              },
            }}
          />
          
          <Button 
            type="submit" 
            variant="contained" 
            aria-label="Create account"
            sx={{
              mt: 3,
              mb: 2,
              background: 'linear-gradient(45deg, #00f2fe, #4facfe)',
              color: '#000',
              fontWeight: 'bold',
              padding: '12px 24px',
              borderRadius: '25px',
              fontSize: '16px',
              letterSpacing: '1px',
              minHeight: '48px',
              boxShadow: '0 10px 25px rgba(0, 242, 254, 0.4)',
              transition: 'all 0.3s ease',
              '&:hover': {
                background: 'linear-gradient(45deg, #4facfe, #00f2fe)',
                boxShadow: '0 15px 35px rgba(0, 242, 254, 0.6)',
                transform: 'translateY(-2px)',
              },
              '&:focus': {
                outline: '2px solid #00f2fe',
                outlineOffset: '2px',
              }
            }}
          >
            SIGN UP
          </Button>
          <Box sx={{ textAlign: 'center' }}>
            <MuiLink 
              component={Link}
              to="/login" 
              variant="body2"
              sx={{ 
                color: '#a0a0a0',
                textDecoration: 'none',
                '&:hover': {
                  color: '#00f2fe',
                  textDecoration: 'underline',
                }
              }}
            >
              Already have an account? Sign In
            </MuiLink>
          </Box>
        </form>
      </Card>
    </Box>
  )
}