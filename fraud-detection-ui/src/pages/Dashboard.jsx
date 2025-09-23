import React, { useState, useEffect } from 'react'
import {
  Grid,
  Card,
  CardContent,
  Typography,
  Box,
  Alert,
  LinearProgress,
} from '@mui/material'
import {
  CreditCard as CreditCardIcon,
  RateReview as RateReviewIcon,
  Warning as WarningIcon,
  CheckCircle as CheckCircleIcon,
} from '@mui/icons-material'
import { motion } from 'framer-motion'
import axios from 'axios'

const StatCard = ({ title, value, icon, color }) => (
  <Card>
    <CardContent>
      <Box display="flex" alignItems="center" justifyContent="space-between">
        <Box>
          <Typography color="textSecondary" gutterBottom variant="h6">
            {title}
          </Typography>
          <Typography variant="h3" component="h2">
            {value}
          </Typography>
        </Box>
        <Box sx={{ color: color, fontSize: 40 }}>
          {icon}
        </Box>
      </Box>
    </CardContent>
  </Card>
)

export default function Dashboard() {
  const [stats, setStats] = useState({
    totalTransactions: 0,
    suspiciousTransactions: 0,
    totalReviews: 0,
    fakeReviews: 0,
  })
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    fetchDashboardData()
  }, [])

  const fetchDashboardData = async () => {
    try {
      // Mock data for now - replace with actual API calls
      setTimeout(() => {
        setStats({
          totalTransactions: 1250,
          suspiciousTransactions: 45,
          totalReviews: 890,
          fakeReviews: 23,
        })
        setLoading(false)
      }, 1000)
    } catch (err) {
      setError('Failed to fetch dashboard data')
      setLoading(false)
    }
  }

  if (loading) {
    return (
      <Box sx={{ 
        display: 'flex', 
        justifyContent: 'center', 
        alignItems: 'center',
        minHeight: '100vh',
        background: 'linear-gradient(135deg, #0f0f23 0%, #1a1a2e 50%, #16213e 100%)',
      }}>
        <LinearProgress 
          sx={{ 
            width: '60%',
            '& .MuiLinearProgress-bar': {
              background: 'linear-gradient(90deg, #ff0080, #00f2fe)',
            },
            backgroundColor: 'rgba(255,255,255,0.1)',
          }}
        />
      </Box>
    )
  }

  return (
    <Box sx={{ 
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #0f0f23 0%, #1a1a2e 50%, #16213e 100%)',
      padding: '32px',
      color: '#ffffff',
      position: 'relative',
      overflow: 'hidden',
      '&::before': {
        content: '""',
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        background: 'radial-gradient(circle at 20% 80%, rgba(255, 0, 128, 0.1) 0%, transparent 50%), radial-gradient(circle at 80% 20%, rgba(0, 242, 254, 0.1) 0%, transparent 50%)',
        pointerEvents: 'none',
      },
    }}>
      <Typography variant="h4" gutterBottom sx={{ color: '#ff0080', fontWeight: 'bold', textShadow: '0 0 20px rgba(255, 0, 128, 0.8)' }}>
        Dashboard
      </Typography>
      
      {error && (
        <Alert severity="error" sx={{ mb: 2, background: 'rgba(255,0,0,0.2)', color: '#fff', border: '1px solid rgba(255,0,0,0.5)' }}>
          {error}
        </Alert>
      )}

      <Grid container spacing={3}>
        <Grid item xs={12} sm={6} md={3}>
          <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
            <Card sx={{
              background: 'rgba(255, 255, 255, 0.1)',
              backdropFilter: 'blur(10px)',
              border: '1px solid rgba(25, 118, 210, 0.5)',
              borderRadius: '16px',
              boxShadow: '0 8px 32px rgba(25, 118, 210, 0.2)',
              transition: 'all 0.3s ease',
              '&:hover': {
                border: '1px solid rgba(25, 118, 210, 0.8)',
                boxShadow: '0 12px 40px rgba(25, 118, 210, 0.4)',
              },
            }}>
              <CardContent>
                <Box display="flex" alignItems="center" justifyContent="space-between">
                  <Box>
                    <Typography variant="h6" sx={{ color: '#64b5f6' }}>
                      Total Transactions
                    </Typography>
                    <Typography variant="h3" component="h2" sx={{ color: '#fff' }}>
                      {stats.totalTransactions}
                    </Typography>
                  </Box>
                  <Box sx={{ color: '#1976d2', fontSize: 40 }}>
                    <CreditCardIcon />
                  </Box>
                </Box>
              </CardContent>
            </Card>
          </motion.div>
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
            <Card sx={{
              background: 'rgba(255, 255, 255, 0.1)',
              backdropFilter: 'blur(10px)',
              border: '1px solid rgba(220, 0, 78, 0.5)',
              borderRadius: '16px',
              boxShadow: '0 8px 32px rgba(220, 0, 78, 0.2)',
              transition: 'all 0.3s ease',
              '&:hover': {
                border: '1px solid rgba(220, 0, 78, 0.8)',
                boxShadow: '0 12px 40px rgba(220, 0, 78, 0.4)',
              },
            }}>
              <CardContent>
                <Box display="flex" alignItems="center" justifyContent="space-between">
                  <Box>
                    <Typography variant="h6" sx={{ color: '#f48fb1' }}>
                      Suspicious Transactions
                    </Typography>
                    <Typography variant="h3" component="h2" sx={{ color: '#fff' }}>
                      {stats.suspiciousTransactions}
                    </Typography>
                  </Box>
                  <Box sx={{ color: '#dc004e', fontSize: 40 }}>
                    <WarningIcon />
                  </Box>
                </Box>
              </CardContent>
            </Card>
          </motion.div>
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
            <Card sx={{
              background: 'rgba(255, 255, 255, 0.1)',
              backdropFilter: 'blur(10px)',
              border: '1px solid rgba(56, 142, 60, 0.5)',
              borderRadius: '16px',
              boxShadow: '0 8px 32px rgba(56, 142, 60, 0.2)',
              transition: 'all 0.3s ease',
              '&:hover': {
                border: '1px solid rgba(56, 142, 60, 0.8)',
                boxShadow: '0 12px 40px rgba(56, 142, 60, 0.4)',
              },
            }}>
              <CardContent>
                <Box display="flex" alignItems="center" justifyContent="space-between">
                  <Box>
                    <Typography variant="h6" sx={{ color: '#81c784' }}>
                      Total Reviews
                    </Typography>
                    <Typography variant="h3" component="h2" sx={{ color: '#fff' }}>
                      {stats.totalReviews}
                    </Typography>
                  </Box>
                  <Box sx={{ color: '#388e3c', fontSize: 40 }}>
                    <RateReviewIcon />
                  </Box>
                </Box>
              </CardContent>
            </Card>
          </motion.div>
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
            <Card sx={{
              background: 'rgba(255, 255, 255, 0.1)',
              backdropFilter: 'blur(10px)',
              border: '1px solid rgba(245, 124, 0, 0.5)',
              borderRadius: '16px',
              boxShadow: '0 8px 32px rgba(245, 124, 0, 0.2)',
              transition: 'all 0.3s ease',
              '&:hover': {
                border: '1px solid rgba(245, 124, 0, 0.8)',
                boxShadow: '0 12px 40px rgba(245, 124, 0, 0.4)',
              },
            }}>
              <CardContent>
                <Box display="flex" alignItems="center" justifyContent="space-between">
                  <Box>
                    <Typography variant="h6" sx={{ color: '#ffb74d' }}>
                      Fake Reviews Detected
                    </Typography>
                    <Typography variant="h3" component="h2" sx={{ color: '#fff' }}>
                      {stats.fakeReviews}
                    </Typography>
                  </Box>
                  <Box sx={{ color: '#f57c00', fontSize: 40 }}>
                    <CheckCircleIcon />
                  </Box>
                </Box>
              </CardContent>
            </Card>
          </motion.div>
        </Grid>
      </Grid>

      <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <Box sx={{ mt: 4 }}>
            <Typography variant="h6" gutterBottom sx={{ color: '#ff0080', fontWeight: 'bold' }}>
              Recent Activity
            </Typography>
            <Card sx={{
              background: 'rgba(255, 255, 255, 0.05)',
              backdropFilter: 'blur(10px)',
              border: '1px solid rgba(255, 0, 128, 0.2)',
              borderRadius: '16px',
              boxShadow: '0 8px 32px rgba(255, 0, 128, 0.1)',
            }}>
              <CardContent>
                <Typography variant="body1" gutterBottom sx={{ color: '#ccc' }}>
                  • High-risk transaction detected: $2,500 from IP 192.168.1.100
                </Typography>
                <Typography variant="body1" gutterBottom sx={{ color: '#ccc' }}>
                  • Fake review flagged: Product ID #12345
                </Typography>
                <Typography variant="body1" gutterBottom sx={{ color: '#ccc' }}>
                  • Transaction anomaly score: 8.5/10 for Order #789
                </Typography>
                <Typography variant="body1" sx={{ color: '#ccc' }}>
                  • System health: All services operational
                </Typography>
              </CardContent>
            </Card>
          </Box>
        </motion.div>
    </Box>
  )
}
