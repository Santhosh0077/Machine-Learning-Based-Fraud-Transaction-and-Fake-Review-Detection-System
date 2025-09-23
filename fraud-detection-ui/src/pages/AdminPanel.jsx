import React, { useState } from 'react'
import { motion } from 'framer-motion'
import {
  Box,
  Typography,
  Card,
  CardContent,
  Button,
  TextField,
  Grid,
  Alert,
  Chip,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  IconButton,
} from '@mui/material'
import {
  CheckCircle as ApproveIcon,
  Cancel as RejectIcon,
  Visibility as ViewIcon,
} from '@mui/icons-material'

const mockPendingCases = [
  {
    id: 1,
    type: 'Transaction',
    customerId: 'CUST123',
    amount: '$2,500.00',
    riskScore: 8.5,
    date: '2024-01-15',
    status: 'Pending Review',
  },
  {
    id: 2,
    type: 'Review',
    customerId: 'CUST456',
    amount: 'N/A',
    riskScore: 7.2,
    date: '2024-01-14',
    status: 'Pending Review',
  },
  {
    id: 3,
    type: 'Transaction',
    customerId: 'CUST789',
    amount: '$1,200.00',
    riskScore: 6.8,
    date: '2024-01-13',
    status: 'Pending Review',
  },
]

export default function AdminPanel() {
  const [pendingCases, setPendingCases] = useState(mockPendingCases)
  const [threshold, setThreshold] = useState(7.0)
  const [message, setMessage] = useState('')

  const handleApprove = (id) => {
    setPendingCases(prev => prev.filter(case_ => case_.id !== id))
    setMessage('Case approved successfully')
    setTimeout(() => setMessage(''), 3000)
  }

  const handleReject = (id) => {
    setPendingCases(prev => prev.filter(case_ => case_.id !== id))
    setMessage('Case rejected successfully')
    setTimeout(() => setMessage(''), 3000)
  }

  const getRiskColor = (score) => {
    if (score >= 8) return 'error'
    if (score >= 6) return 'warning'
    return 'info'
  }

  const getStatusColor = (status) => {
    switch (status) {
      case 'Approved': return 'success'
      case 'Rejected': return 'error'
      case 'Pending Review': return 'warning'
      default: return 'default'
    }
  }

  return (
    <Box sx={{ 
      minHeight: '100vh', 
      background: 'linear-gradient(135deg, #0f0f23 0%, #1a1a2e 50%, #16213e 100%)',
      p: 3,
      position: 'relative',
      overflow: 'hidden'
    }}>
      {/* Animated background elements */}
      <Box sx={{
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        background: 'radial-gradient(circle at 20% 80%, rgba(120, 119, 198, 0.3) 0%, transparent 50%), radial-gradient(circle at 80% 20%, rgba(255, 119, 198, 0.3) 0%, transparent 50%)',
        animation: 'pulse 4s ease-in-out infinite alternate'
      }} />
      
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <Typography 
          variant="h4" 
          gutterBottom
          sx={{
            color: '#fff',
            textShadow: '0 0 10px #00ffff, 0 0 20px #00ffff',
            fontWeight: 'bold',
            mb: 4
          }}
        >
          Admin Panel
        </Typography>
      </motion.div>

      {message && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
        >
          <Alert 
            severity="success" 
            sx={{ 
              mb: 2,
              backgroundColor: 'rgba(0, 255, 0, 0.1)',
              border: '1px solid #00ff00',
              color: '#00ff00',
              '& .MuiAlert-icon': {
                color: '#00ff00'
              }
            }}
          >
            {message}
          </Alert>
        </motion.div>
      )}

      <Grid container spacing={3}>
        <Grid item xs={12} md={4}>
          <motion.div
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <Card sx={{
              background: 'rgba(255, 255, 255, 0.1)',
              backdropFilter: 'blur(10px)',
              border: '1px solid rgba(255, 255, 255, 0.2)',
              borderRadius: '16px',
              boxShadow: '0 8px 32px rgba(0, 255, 255, 0.1)',
              height: '100%'
            }}>
              <CardContent>
                <Typography variant="h6" gutterBottom sx={{ color: '#fff', fontWeight: 'bold' }}>
                  System Configuration
                </Typography>
                
                <Box sx={{ mb: 3 }}>
                  <Typography variant="subtitle2" gutterBottom sx={{ color: 'rgba(255, 255, 255, 0.8)' }}>
                    Risk Threshold Setting
                  </Typography>
                  <TextField
                    fullWidth
                    type="number"
                    label="Risk Threshold"
                    value={threshold}
                    onChange={(e) => setThreshold(parseFloat(e.target.value))}
                    inputProps={{ min: 0, max: 10, step: 0.1 }}
                    helperText="Scores above this threshold require manual review"
                    sx={{
                      '& .MuiOutlinedInput-root': {
                        color: '#fff',
                        '& fieldset': {
                          borderColor: 'rgba(255, 255, 255, 0.3)'
                        },
                        '&:hover fieldset': {
                          borderColor: '#00ffff'
                        },
                        '&.Mui-focused fieldset': {
                          borderColor: '#00ffff'
                        }
                      },
                      '& .MuiInputLabel-root': {
                        color: 'rgba(255, 255, 255, 0.7)'
                      },
                      '& .MuiFormHelperText-root': {
                        color: 'rgba(255, 255, 255, 0.6)'
                      }
                    }}
                  />
                </Box>

                <Button 
                  variant="contained" 
                  fullWidth
                  sx={{
                    background: 'linear-gradient(45deg, #00ffff, #0080ff)',
                    color: '#000',
                    fontWeight: 'bold',
                    '&:hover': {
                      background: 'linear-gradient(45deg, #00cccc, #0066cc)'
                    }
                  }}
                >
                  Update Settings
                </Button>
              </CardContent>
            </Card>
          </motion.div>
        </Grid>

        <Grid item xs={12} md={4}>
          <motion.div
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <Card sx={{
              background: 'rgba(255, 255, 255, 0.1)',
              backdropFilter: 'blur(10px)',
              border: '1px solid rgba(255, 255, 255, 0.2)',
              borderRadius: '16px',
              boxShadow: '0 8px 32px rgba(255, 255, 0, 0.1)',
              height: '100%'
            }}>
              <CardContent>
                <Typography variant="h6" gutterBottom sx={{ color: '#fff', fontWeight: 'bold' }}>
                  System Statistics
                </Typography>
                
                <Box sx={{ mb: 2 }}>
                  <Typography variant="body2" sx={{ color: 'rgba(255, 255, 255, 0.8)', mb: 1 }}>
                    Pending Reviews: <span style={{ color: '#ffff00', fontWeight: 'bold' }}>{pendingCases.length}</span>
                  </Typography>
                  <Typography variant="body2" sx={{ color: 'rgba(255, 255, 255, 0.8)', mb: 1 }}>
                    Total Cases Today: <span style={{ color: '#00ff00', fontWeight: 'bold' }}>12</span>
                  </Typography>
                  <Typography variant="body2" sx={{ color: 'rgba(255, 255, 255, 0.8)', mb: 1 }}>
                    Accuracy Rate: <span style={{ color: '#00ffff', fontWeight: 'bold' }}>98.2%</span>
                  </Typography>
                  <Typography variant="body2" sx={{ color: 'rgba(255, 255, 255, 0.8)' }}>
                    System Status: <span style={{ color: '#00ff00', fontWeight: 'bold' }}>Online</span>
                  </Typography>
                </Box>
              </CardContent>
            </Card>
          </motion.div>
        </Grid>

        <Grid item xs={12} md={4}>
          <motion.div
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <Card sx={{
              background: 'rgba(255, 255, 255, 0.1)',
              backdropFilter: 'blur(10px)',
              border: '1px solid rgba(255, 255, 255, 0.2)',
              borderRadius: '16px',
              boxShadow: '0 8px 32px rgba(255, 100, 100, 0.1)',
              height: '100%'
            }}>
              <CardContent>
                <Typography variant="h6" gutterBottom sx={{ color: '#fff', fontWeight: 'bold' }}>
                  Quick Actions
                </Typography>
                
                <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                  <Button 
                    variant="outlined" 
                    fullWidth
                    sx={{
                      borderColor: '#00ffff',
                      color: '#00ffff',
                      '&:hover': {
                        borderColor: '#00cccc',
                        backgroundColor: 'rgba(0, 255, 255, 0.1)'
                      }
                    }}
                  >
                    Export Reports
                  </Button>
                  <Button 
                    variant="outlined" 
                    fullWidth
                    sx={{
                      borderColor: '#ff00ff',
                      color: '#ff00ff',
                      '&:hover': {
                        borderColor: '#cc00cc',
                        backgroundColor: 'rgba(255, 0, 255, 0.1)'
                      }
                    }}
                  >
                    View System Logs
                  </Button>
                  <Button 
                    variant="outlined" 
                    fullWidth
                    sx={{
                      borderColor: '#ffff00',
                      color: '#ffff00',
                      '&:hover': {
                        borderColor: '#cccc00',
                        backgroundColor: 'rgba(255, 255, 0, 0.1)'
                      }
                    }}
                  >
                    Model Retraining
                  </Button>
                  <Button 
                    variant="outlined" 
                    fullWidth
                    sx={{
                      borderColor: '#ff0040',
                      color: '#ff0040',
                      '&:hover': {
                        borderColor: '#cc0030',
                        backgroundColor: 'rgba(255, 0, 64, 0.1)'
                      }
                    }}
                  >
                    Emergency Stop
                  </Button>
                </Box>
              </CardContent>
            </Card>
          </motion.div>
        </Grid>

        <Grid item xs={12}>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <Card sx={{
              background: 'rgba(255, 255, 255, 0.1)',
              backdropFilter: 'blur(10px)',
              border: '1px solid rgba(255, 255, 255, 0.2)',
              borderRadius: '16px',
              boxShadow: '0 8px 32px rgba(255, 255, 255, 0.1)'
            }}>
              <CardContent>
                <Typography variant="h6" gutterBottom sx={{ color: '#fff', fontWeight: 'bold' }}>
                  Pending Review Cases
                </Typography>
                
                <TableContainer component={Paper} variant="outlined" sx={{
                  backgroundColor: 'transparent',
                  border: '1px solid rgba(255, 255, 255, 0.2)',
                  borderRadius: '8px'
                }}>
                  <Table>
                    <TableHead>
                      <TableRow sx={{ backgroundColor: 'rgba(255, 255, 255, 0.1)' }}>
                        <TableCell sx={{ color: '#fff', fontWeight: 'bold' }}>ID</TableCell>
                        <TableCell sx={{ color: '#fff', fontWeight: 'bold' }}>Type</TableCell>
                        <TableCell sx={{ color: '#fff', fontWeight: 'bold' }}>Customer ID</TableCell>
                        <TableCell sx={{ color: '#fff', fontWeight: 'bold' }}>Amount</TableCell>
                        <TableCell sx={{ color: '#fff', fontWeight: 'bold' }}>Risk Score</TableCell>
                        <TableCell sx={{ color: '#fff', fontWeight: 'bold' }}>Date</TableCell>
                        <TableCell sx={{ color: '#fff', fontWeight: 'bold' }}>Status</TableCell>
                        <TableCell align="center" sx={{ color: '#fff', fontWeight: 'bold' }}>Actions</TableCell>
                      </TableRow>
                  </TableHead>
                  <TableBody>
                    {pendingCases.map((case_) => (
                      <TableRow key={case_.id}>
                        <TableCell>{case_.id}</TableCell>
                        <TableCell>{case_.type}</TableCell>
                        <TableCell>{case_.customerId}</TableCell>
                        <TableCell>{case_.amount}</TableCell>
                        <TableCell>
                          <Chip
                            label={case_.riskScore.toFixed(1)}
                            color={getRiskColor(case_.riskScore)}
                            size="small"
                          />
                        </TableCell>
                        <TableCell>{case_.date}</TableCell>
                        <TableCell>
                          <Chip
                            label={case_.status}
                            color={getStatusColor(case_.status)}
                            size="small"
                          />
                        </TableCell>
                        <TableCell align="center">
                          <IconButton
                            size="small"
                            color="success"
                            onClick={() => handleApprove(case_.id)}
                          >
                            <ApproveIcon />
                          </IconButton>
                          <IconButton
                            size="small"
                            color="error"
                            onClick={() => handleReject(case_.id)}
                          >
                            <RejectIcon />
                          </IconButton>
                          <IconButton size="small" color="primary">
                            <ViewIcon />
                          </IconButton>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </TableContainer>

              {pendingCases.length === 0 && (
                <Box sx={{ textAlign: 'center', py: 4 }}>
                  <Typography variant="body1" color="text.secondary">
                    No pending cases to review
                  </Typography>
                </Box>
              )}
            </CardContent>
          </Card>
        </motion.div>
      </Grid>
    </Grid>
    </Box>
  )
}