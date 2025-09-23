import React, { useState } from 'react'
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
  Rating,
} from '@mui/material'
import { motion } from 'framer-motion'
import api from '../services/api'

export default function ReviewDetection() {
  const [reviewText, setReviewText] = useState('')
  const [rating, setRating] = useState(0)
  const [result, setResult] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleAnalyze = async () => {
    if (!reviewText.trim()) {
      setError('Please enter a review text')
      return
    }

    setLoading(true)
    setError('')
    setResult(null)

    try {
      const response = await api.post('/analyzeReview', {
        review: reviewText,
      })

      setResult(response.data)
    } catch (err) {
      setError('Failed to analyze review. Please try again.')
      console.error('Error analyzing review:', err)
    } finally {
      setLoading(false)
    }
  }

  const getFakeProbabilityColor = (prob) => {
    if (prob > 0.7) return 'error'
    if (prob > 0.4) return 'warning'
    return 'success'
  }

  const getFakeProbabilityLabel = (prob) => {
    if (prob > 0.7) return 'Likely Fake'
    if (prob > 0.4) return 'Possibly Fake'
    return 'Likely Genuine'
  }

  const sampleReviews = [
    "This product is absolutely amazing! Best purchase ever! Highly recommend to everyone!",
    "The quality is decent but shipping took longer than expected. It's okay for the price.",
    "Worst product ever. Complete waste of money. Do not buy this!",
    "Good product, works as described. Customer service was helpful when I had questions.",
  ]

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
          Review Detection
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
                  Analyze Review
                </Typography>
                
                <TextField
                  fullWidth
                  multiline
                  rows={6}
                  label="Review Text"
                  value={reviewText}
                  onChange={(e) => setReviewText(e.target.value)}
                  placeholder="Enter the review text to analyze..."
                  sx={{ 
                    mb: 2,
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

                <Box sx={{ mb: 2 }}>
                  <Typography component="legend" sx={{ color: '#fff' }}>Rating (optional)</Typography>
                  <Rating
                    value={rating}
                    onChange={(event, newValue) => {
                      setRating(newValue)
                    }}
                    sx={{
                      '& .MuiRating-iconFilled': {
                        color: '#ffff00'
                      },
                      '& .MuiRating-iconHover': {
                        color: '#ffff80'
                      }
                    }}
                  />
                </Box>

                <Box sx={{ mb: 2 }}>
                  <Typography variant="subtitle2" gutterBottom sx={{ color: '#fff' }}>
                    Sample Reviews:
                  </Typography>
                  {sampleReviews.map((sample, index) => (
                    <Button
                      key={index}
                      variant="outlined"
                      size="small"
                      sx={{ 
                        mr: 1, 
                        mb: 1,
                        borderColor: '#00ffff',
                        color: '#00ffff',
                        '&:hover': {
                          borderColor: '#ffff00',
                          color: '#ffff00',
                          backgroundColor: 'rgba(255, 255, 0, 0.1)'
                        }
                      }}
                      onClick={() => setReviewText(sample)}
                    >
                      Sample {index + 1}
                    </Button>
                  ))}
                </Box>

                {error && (
                  <Alert 
                    severity="error" 
                    sx={{ 
                      mb: 2,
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
                  onClick={handleAnalyze}
                  disabled={loading}
                  sx={{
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
                >
                  {loading ? <LinearProgress sx={{ color: '#000' }} /> : 'Analyze Review'}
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
                      Fake Review Probability: <span style={{ color: '#ffff00', fontWeight: 'bold' }}>{(result.is_fake_prob * 100).toFixed(1)}%</span>
                    </Typography>
                    <Chip
                      label={getFakeProbabilityLabel(result.is_fake_prob)}
                      color={getFakeProbabilityColor(result.is_fake_prob)}
                      sx={{ 
                        mt: 1,
                        backgroundColor: result.is_fake_prob > 0.7 ? '#ff0040' : 
                                       result.is_fake_prob > 0.4 ? '#ffaa00' : '#00ff40',
                        color: '#000',
                        fontWeight: 'bold'
                      }}
                    />
                  </Box>

                  <Typography variant="body2" sx={{ color: 'rgba(255, 255, 255, 0.8)' }}>
                    {result.is_fake_prob > 0.7 
                      ? 'This review shows strong indicators of being fake or manipulated. It may contain overly promotional language, lack specific details, or exhibit patterns common in fake reviews.'
                      : result.is_fake_prob > 0.4
                      ? 'This review shows some suspicious patterns. While it could be genuine, it exhibits characteristics that are sometimes associated with fake reviews.'
                      : 'This review appears to be genuine with low probability of being fake. It shows natural language patterns and authentic characteristics.'
                    }
                  </Typography>

                  {result.confidence && (
                    <Box sx={{ mt: 2 }}>
                      <Typography variant="body2" sx={{ color: '#fff' }}>
                        Confidence: <span style={{ color: '#00ffff', fontWeight: 'bold' }}>{(result.confidence * 100).toFixed(1)}%</span>
                      </Typography>
                    </Box>
                  )}
                </CardContent>
              </Card>
            </motion.div>
          )}
        </Grid>
      </Grid>
    </Box>
  )
}