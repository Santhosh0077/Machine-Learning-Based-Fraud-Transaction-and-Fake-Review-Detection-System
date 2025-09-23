import React, { useState } from 'react'
import { motion } from 'framer-motion'
import {
  Box,
  Typography,
  TextField,
  Button,
  Card,
  CardContent,
  Grid,
  Alert,
  LinearProgress,
  Chip,
} from '@mui/material'
import { DataGrid } from '@mui/x-data-grid'
import api from '../services/api'

export default function TransactionMonitoring() {
  const [transactionData, setTransactionData] = useState({
    amount: '',
    hour: '',
    day_of_week: '',
    card_age_days: '',
    merchant_risk: '',
  })
  const [result, setResult] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleInputChange = (event) => {
    const { name, value } = event.target
    setTransactionData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleAnalyze = async () => {
    setLoading(true)
    setError('')
    setResult(null)

    try {
      const response = await api.post('/analyzeTransaction', {
        amount: parseFloat(transactionData.amount),
        hour: parseInt(transactionData.hour),
        day_of_week: parseInt(transactionData.day_of_week),
        card_age_days: parseInt(transactionData.card_age_days),
        merchant_risk: parseFloat(transactionData.merchant_risk),
      })

      setResult(response.data)
    } catch (err) {
      setError('Failed to analyze transaction. Please try again.')
      console.error('Error analyzing transaction:', err)
    } finally {
      setLoading(false)
    }
  }

  const getRiskColor = (score) => {
    if (score > 1000) return 'error'
    if (score > 500) return 'warning'
    return 'success'
  }

  const getRiskLabel = (score) => {
    if (score > 1000) return 'High Risk'
    if (score > 500) return 'Medium Risk'
    return 'Low Risk'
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
          Transaction Monitoring
        </Typography>
      </motion.div>

      <Grid container spacing={3}>
        <Grid item xs={12} md={6}>
          <motion.div
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <Card sx={{
              background: 'rgba(255, 255, 255, 0.1)',
              backdropFilter: 'blur(10px)',
              border: '1px solid rgba(255, 255, 255, 0.2)',
              borderRadius: '16px',
              boxShadow: '0 8px 32px rgba(0, 255, 255, 0.1)'
            }}>
              <CardContent>
                <Typography variant="h6" gutterBottom sx={{ color: '#fff', fontWeight: 'bold' }}>
                  Analyze Transaction
                </Typography>
                
                <Grid container spacing={2}>
                  <Grid item xs={12} sm={6}>
                    <TextField
                      fullWidth
                      label="Transaction Amount"
                      name="amount"
                      type="number"
                      value={transactionData.amount}
                      onChange={handleInputChange}
                      placeholder="e.g., 150.50"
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
                        }
                      }}
                    />
                  </Grid>
                  <Grid item xs={12} sm={6}>
                    <TextField
                      fullWidth
                      label="Hour (0-23)"
                      name="hour"
                      type="number"
                      value={transactionData.hour}
                      onChange={handleInputChange}
                      placeholder="e.g., 14"
                      inputProps={{ min: 0, max: 23 }}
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
                        }
                      }}
                    />
                  </Grid>
                  <Grid item xs={12} sm={6}>
                    <TextField
                      fullWidth
                      label="Day of Week (0-6)"
                      name="day_of_week"
                      type="number"
                      value={transactionData.day_of_week}
                      onChange={handleInputChange}
                      placeholder="e.g., 3"
                      inputProps={{ min: 0, max: 6 }}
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
                        }
                      }}
                    />
                  </Grid>
                  <Grid item xs={12} sm={6}>
                    <TextField
                      fullWidth
                      label="Card Age (days)"
                      name="card_age_days"
                      type="number"
                      value={transactionData.card_age_days}
                      onChange={handleInputChange}
                      placeholder="e.g., 365"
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
                        }
                      }}
                    />
                  </Grid>
                  <Grid item xs={12} sm={6}>
                    <TextField
                      fullWidth
                      label="Merchant Risk Score"
                      name="merchant_risk"
                      type="number"
                      value={transactionData.merchant_risk}
                      onChange={handleInputChange}
                      placeholder="e.g., 0.5"
                      inputProps={{ min: 0, max: 1, step: 0.01 }}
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
                        }
                      }}
                    />
                  </Grid>
                </Grid>

                {error && (
                  <Alert 
                    severity="error" 
                    sx={{ 
                      mt: 2,
                      backgroundColor: 'rgba(255, 0, 0, 0.1)',
                      border: '1px solid #ff0040',
                      color: '#ff0040',
                      '& .MuiAlert-icon': {
                        color: '#ff0040'
                      }
                    }}
                  >
                    {error}
                  </Alert>
                )}

                <Button
                  variant="contained"
                  fullWidth
                  sx={{ 
                    mt: 3,
                    background: 'linear-gradient(45deg, #00ffff, #0080ff)',
                    color: '#000',
                    fontWeight: 'bold',
                    '&:hover': {
                      background: 'linear-gradient(45deg, #00cccc, #0066cc)'
                    },
                    '&:disabled': {
                      background: 'rgba(255, 255, 255, 0.2)',
                      color: 'rgba(255, 255, 255, 0.5)'
                    }
                  }}
                  onClick={handleAnalyze}
                  disabled={loading}
                >
                  {loading ? <LinearProgress sx={{ color: '#000' }} /> : 'Analyze Transaction'}
                </Button>
              </CardContent>
            </Card>
          </motion.div>
        </Grid>

        <Grid item xs={12} md={6}>
          {result && (
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <Card sx={{
                background: 'rgba(255, 255, 255, 0.1)',
                backdropFilter: 'blur(10px)',
                border: '1px solid rgba(255, 255, 255, 0.2)',
                borderRadius: '16px',
                boxShadow: '0 8px 32px rgba(255, 255, 0, 0.1)'
              }}>
                <CardContent>
                  <Typography variant="h6" gutterBottom sx={{ color: '#fff', fontWeight: 'bold' }}>
                    Analysis Result
                  </Typography>
                  
                  <Box sx={{ mb: 2 }}>
                    <Typography variant="body1" gutterBottom sx={{ color: '#fff' }}>
                      Anomaly Score: <span style={{ color: '#ffff00', fontWeight: 'bold' }}>{result.anomaly_score?.toFixed(2)}</span>
                    </Typography>
                    <Chip
                      label={getRiskLabel(result.anomaly_score)}
                      color={getRiskColor(result.anomaly_score)}
                      sx={{ 
                        mt: 1,
                        backgroundColor: result.anomaly_score > 1000 ? '#ff0040' : 
                                       result.anomaly_score > 500 ? '#ffaa00' : '#00ff40',
                        color: '#000',
                        fontWeight: 'bold'
                      }}
                    />
                  </Box>

                  <Typography variant="body2" sx={{ color: 'rgba(255, 255, 255, 0.8)' }}>
                    {result.anomaly_score > 1000 
                      ? 'This transaction shows high risk patterns and should be flagged for review.'
                      : result.anomaly_score > 500
                      ? 'This transaction shows medium risk patterns. Monitor closely.'
                      : 'This transaction appears to be normal with low risk indicators.'
                    }
                  </Typography>
                </CardContent>
              </Card>
            </motion.div>
          )}
        </Grid>
      </Grid>
    </Box>
  );
}
