# 🚀 Deployment Guide - Fraud Detection System

This guide provides step-by-step instructions for setting up and running the E-Commerce Fraud Detection System on a new PC.

## 🚀 Quick Start Options

### Option 1: Automated Setup (Windows)
```bash
# Download the repository and run:
setup-new-pc.bat
```

### Option 2: Automated Setup (Linux/Mac)
```bash
# Download the repository and run:
./setup-new-pc.sh
```

### Option 3: Docker (Easiest - Complete System)
```bash
# Run the complete system with frontend and backend:
docker-compose -f docker-compose.full.yml up -d

# Access the application:
# Frontend: http://localhost:5173
# Backend API: http://localhost:8080/api
```

## 📋 Prerequisites Checklist

### Required Software
- [ ] **Java 17+** (OpenJDK or Oracle JDK)
- [ ] **Node.js 16+** (includes npm)
- [ ] **Git** (for cloning the repository)
- [ ] **Docker** (optional, for containerized deployment)

### System Requirements
- **RAM**: Minimum 4GB, Recommended 8GB+
- **Storage**: 2GB free space
- **Network**: Internet connection for dependencies
- **OS**: Windows, macOS, or Linux

## 🎯 Quick Setup (3 Methods)

---

## Method 1: 🐳 Docker Deployment (Easiest - 5 minutes)

### Step 1: Install Docker
```bash
# Windows: Download from https://docker.com/products/docker-desktop
# macOS: Download from https://docker.com/products/docker-desktop
# Linux: sudo apt install docker.io docker-compose
```

### Step 2: Clone & Run
```bash
# Clone the repository
git clone https://github.com/Rohit-solanki2725/E---Commerce-fraud-detection-system.git
cd E---Commerce-fraud-detection-system

# Start with Docker Compose
docker-compose up --build
```

### Step 3: Access the Application
- **Backend API**: http://localhost:8080
- **Frontend**: http://localhost:5173 (after frontend setup)

---

## Method 2: ⚡ Manual Setup (Recommended - 15 minutes)

### Step 1: Environment Setup
```bash
# Install Java 17
# Windows: winget install Oracle.JDK.17
# macOS: brew install openjdk@17
# Linux: sudo apt install openjdk-17-jdk

# Install Node.js 16+
# Windows: winget install OpenJS.NodeJS
# macOS: brew install node
# Linux: sudo apt install nodejs npm

# Verify installations
java -version
node --version
npm --version
```

### Step 2: Clone Repository
```bash
# Clone the project
git clone https://github.com/Rohit-solanki2725/E---Commerce-fraud-detection-system.git
cd E---Commerce-fraud-detection-system
```

### Step 3: Backend Setup
```bash
# Start backend server
./gradlew bootRun

# Windows alternative
gradlew.bat bootRun

# Backend will start on http://localhost:8080
```

### Step 4: Frontend Setup
```bash
# Navigate to frontend directory
cd fraud-detection-ui

# Install dependencies
npm install

# Start development server
npm run dev

# Frontend will start on http://localhost:5173
```

---

## Method 3: 📦 Production Deployment (Advanced - 30 minutes)

### Backend Production Build
```bash
# Build JAR file
./gradlew build

# Run production JAR
java -jar build/libs/fraud-detection-1.0.0.jar
```

### Frontend Production Build
```bash
cd fraud-detection-ui

# Build for production
npm run build

# Serve with any static file server
npx serve dist
```

---

## 🔧 Configuration Guide

### Backend Configuration (`application.properties`)
```properties
# Server Configuration
server.port=8080

# Database Configuration (H2 for development)
spring.datasource.url=jdbc:h2:mem:testdb
spring.datasource.driverClassName=org.h2.Driver
spring.datasource.username=sa
spring.datasource.password=

# JPA Configuration
spring.jpa.database-platform=org.hibernate.dialect.H2Dialect
spring.jpa.hibernate.ddl-auto=update

# JWT Configuration
jwt.secret=your-secret-key-here
jwt.expiration=86400000

# ML Model Configuration
ml.models.path=./models/
ml.decision.thresholds=./decision_thresholds.json
```

### Frontend Configuration (`fraud-detection-ui/vite.config.js`)
```javascript
export default {
  server: {
    port: 5173,
    proxy: {
      '/api': {
        target: 'http://localhost:8080',
        changeOrigin: true
      }
    }
  }
}
```

---

## 🧪 Testing the Setup

### Backend Health Check
```bash
# Test backend is running
curl http://localhost:8080/api/health

# Should return: {"status":"UP"}
```

### Frontend Health Check
```bash
# Test frontend is accessible
curl http://localhost:5173

# Should return HTML content
```

### API Testing
```bash
# Test authentication endpoint
curl -X POST http://localhost:8080/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"admin@frauddetection.com","password":"admin123"}'
```

---

## 🎯 First-Time Setup

### Create Admin User
1. **Register Admin Account**:
   - Go to: http://localhost:5173/register
   - Name: `Admin User`
   - Email: `admin@frauddetection.com`
   - Password: `admin123`
   - Role: `ADMIN`

2. **Login as Admin**:
   - Go to: http://localhost:5173/login
   - Use admin credentials
   - Access admin panel at: http://localhost:5173/admin

### Test Fraud Detection
1. **Transaction Analysis**:
   - Go to: http://localhost:5173/transactions
   - Enter sample transaction data
   - Click "Analyze Transaction"

2. **Review Analysis**:
   - Go to: http://localhost:5173/reviews
   - Enter sample review text
   - Click "Analyze Review"

---

## 🐛 Troubleshooting

### Common Issues

#### Port Already in Use
```bash
# Kill processes on port 8080 (Windows)
netstat -ano | findstr :8080
taskkill /PID <PID> /F

# Kill processes on port 8080 (Linux/Mac)
lsof -ti:8080 | xargs kill -9
```

#### Java Version Issues
```bash
# Check Java version
java -version

# Set JAVA_HOME (Windows)
set JAVA_HOME=C:\Program Files\Java\jdk-17

# Set JAVA_HOME (Linux/Mac)
export JAVA_HOME=/usr/lib/jvm/java-17-openjdk
```

#### Node.js Version Issues
```bash
# Check Node version
node --version

# Update npm
npm install -g npm@latest

# Clear npm cache
npm cache clean --force
```

#### Frontend Build Issues
```bash
# Clear node_modules and reinstall
cd fraud-detection-ui
rm -rf node_modules package-lock.json
npm install

# Force rebuild
npm run build --force
```

#### Backend Build Issues
```bash
# Clean Gradle cache
./gradlew clean

# Force dependency refresh
./gradlew build --refresh-dependencies

# Skip tests if needed
./gradlew build -x test
```

---

## 🔒 Security Considerations

### Production Deployment
1. **Change default passwords**
2. **Use environment variables for secrets**
3. **Enable HTTPS with SSL certificates**
4. **Configure firewall rules**
5. **Set up database backups**

### Environment Variables
```bash
# Backend
export JWT_SECRET=your-secure-secret-key
export DB_PASSWORD=your-database-password

# Frontend
export REACT_APP_API_URL=https://your-domain.com/api
```

---

## 📊 Performance Optimization

### Backend Optimization
- Use PostgreSQL instead of H2 for production
- Enable connection pooling
- Configure JVM heap size: `-Xmx2g -Xms1g`
- Enable G1 garbage collector

### Frontend Optimization
- Enable production builds: `npm run build`
- Use CDN for static assets
- Enable gzip compression
- Configure proper caching headers

---

## 📞 Support

### System Requirements Check
```bash
# Run system check script
./scripts/system-check.sh
```

### Logs Location
- **Backend logs**: `logs/spring-boot.log`
- **Frontend logs**: `fraud-detection-ui/logs/`
- **Docker logs**: `docker logs <container-name>`

### Getting Help
1. Check this deployment guide
2. Review README.md for detailed documentation
3. Check GitHub issues: https://github.com/Rohit-solanki2725/E---Commerce-fraud-detection-system/issues
4. Examine application logs for error details

---

## ✅ Deployment Checklist

- [ ] Java 17+ installed and configured
- [ ] Node.js 16+ installed and configured
- [ ] Git installed and configured
- [ ] Repository cloned successfully
- [ ] Backend starts on port 8080
- [ ] Frontend starts on port 5173
- [ ] Admin user created and tested
- [ ] Fraud detection features working
- [ ] Security configurations applied
- [ ] Performance optimizations enabled

**🎉 Your fraud detection system is now ready for deployment on any PC!**