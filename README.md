# 🔍 E-Commerce Fraud Detection System

A comprehensive fraud detection system built with machine learning, Spring Boot backend, and React frontend. The system detects fraudulent transactions and fake reviews using advanced ML models.

## 🚀 Features

### **Core Functionality**
- **Transaction Fraud Detection**: ML-powered anomaly detection using autoencoder neural networks
- **Fake Review Detection**: Naive Bayes classifier for identifying fraudulent reviews
- **Real-time Analysis**: Instant fraud scoring and decision making
- **Admin Dashboard**: Comprehensive system monitoring and user management

### **Security & Access Control**
- **JWT Authentication**: Secure token-based authentication
- **Role-Based Access**: Admin and User roles with different permissions
- **Protected Routes**: Admin panel restricted to administrators only

### **User Interface**
- **Modern React Frontend**: Material-UI components with responsive design
- **Interactive Dashboard**: Real-time fraud statistics and analytics
- **Transaction Monitoring**: User-friendly fraud analysis interface
- **Admin Console**: System management and user controls

## 🏗️ Architecture

### **Backend (Spring Boot)**
```
Spring Boot Application
├── REST Controllers (API Layer)
├── Service Layer (Business Logic)
├── Machine Learning Services
├── Security Layer (JWT + Spring Security)
├── Data Layer (JPA/Hibernate)
└── Model Management (DeepLearning4j)
```

### **Frontend (React)**
```
React Application
├── Authentication System
├── Dashboard Components
├── Transaction Monitoring
├── Review Detection
├── Admin Panel
└── Responsive UI (Material-UI)
```

## 🛠️ Technology Stack

### **Backend**
- **Framework**: Spring Boot 3.x
- **Security**: Spring Security + JWT
- **ML Framework**: DeepLearning4j, Weka
- **Database**: H2 (Development)
- **Build Tool**: Gradle

### **Frontend**
- **Framework**: React 18
- **UI Library**: Material-UI (MUI)
- **Routing**: React Router DOM
- **HTTP Client**: Axios
- **Build Tool**: Vite

### **Machine Learning**
- **Transaction Detection**: Autoencoder Neural Network
- **Review Detection**: Naive Bayes Classifier
- **Decision Engine**: Threshold-based classification

## 📋 Prerequisites

- Java 17 or higher
- Node.js 16 or higher
- npm or yarn
- Git

## 🚀 Quick Start

### **1. Clone the Repository**
```bash
git clone https://github.com/nishit-sharma-27/E---Commerce-fraud-detection-system.git
cd E---Commerce-fraud-detection-system
```

### **2. Backend Setup**
```bash
# Start the Spring Boot application
./gradlew bootRun
```
The backend will start on: http://localhost:8080

### **3. Frontend Setup**
```bash
# Navigate to frontend directory
cd fraud-detection-ui

# Install dependencies
npm install

# Start development server
npm run dev
```
The frontend will start on: http://localhost:5173

## 🔧 Configuration

### **Backend Configuration**
- **Port**: 8080 (configurable in `application.properties`)
- **JWT Secret**: Configurable in `application.properties`
- **ML Models**: Located in `/models` directory
- **Decision Thresholds**: Configurable in `decision_thresholds.json`

### **Frontend Configuration**
- **API URL**: Configurable in frontend services
- **Development Port**: 5173 (Vite default)

## 🎯 Usage

### **Admin User Setup**
1. Register as admin with role "ADMIN"
2. Login with admin credentials
3. Access admin panel for system management

### **Regular Users**
1. Register with role "USER"
2. Access dashboard and fraud detection tools
3. Cannot access admin panel (restricted)

### **Fraud Detection**
1. **Transaction Analysis**: Enter transaction details
   - Amount, Time, Day of Week
   - Card Age, Merchant Risk Level
2. **Review Analysis**: Submit product/service reviews
3. **Real-time Results**: Get fraud probability and actions

## 📊 Fraud Detection Models

### **Transaction Anomaly Detection**
- **Model**: Autoencoder Neural Network (DeepLearning4j)
- **Training Data**: Legitimate transaction patterns
- **Detection Method**: Reconstruction error analysis
- **Thresholds**: 
  - High Risk: > 1000 (BLOCK)
  - Medium Risk: > 500 (FLAG)
  - Low Risk: ≤ 500 (ALLOW)

### **Review Classification**
- **Model**: Naive Bayes Classifier (Weka)
- **Training Data**: Fake vs Genuine reviews
- **Features**: Text analysis and pattern recognition
- **Output**: Probability of review being fake

## 🐳 Docker Deployment

### **Using Docker Compose**
```bash
# Build and run with Docker Compose
docker-compose up --build
```

### **Individual Containers**
```bash
# Backend container
docker build -t fraud-detection-backend .
docker run -p 8080:8080 fraud-detection-backend

# Frontend container
cd fraud-detection-ui
docker build -t fraud-detection-frontend .
docker run -p 5173:5173 fraud-detection-frontend
```

## 🔒 Security Features

- **JWT Token Authentication**: Secure session management
- **Password Encryption**: BCrypt password hashing
- **Role-Based Access Control**: Admin/User role separation
- **Protected API Endpoints**: Secure REST APIs
- **CORS Configuration**: Cross-origin request handling

## 🧪 Testing

### **Backend Tests**
```bash
# Run all tests
./gradlew test

# Run specific test class
./gradlew test --tests ApiIntegrationTest
```

### **Frontend Tests**
```bash
# Navigate to frontend directory
cd fraud-detection-ui

# Run tests
npm test
```

## 📈 Performance

- **Real-time Processing**: Sub-second fraud detection
- **Scalable Architecture**: Microservices-ready design
- **Efficient ML Models**: Optimized for production use
- **Responsive UI**: Fast and smooth user experience

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🙏 Acknowledgments

- **DeepLearning4j**: For neural network implementation
- **Weka**: For machine learning algorithms
- **Spring Boot**: For robust backend framework
- **React & Material-UI**: For modern frontend development

## 📞 Support

For support and questions:
- Create an issue in the GitHub repository
- Check the documentation and code comments
- Review the test cases for usage examples

---

**⭐ Star this repository if you find it helpful!**