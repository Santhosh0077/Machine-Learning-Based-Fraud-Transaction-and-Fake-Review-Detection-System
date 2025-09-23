FROM openjdk:17-jdk-slim

WORKDIR /app

# Copy Gradle wrapper and build files
COPY gradlew gradlew.bat gradle/ ./
COPY build.gradle gradle.properties settings.gradle ./

# Copy source code
COPY src ./src

# Build the application
RUN ./gradlew build -x test

# Copy models and config
COPY models ./models
COPY decision_thresholds.json ./

# Expose port
EXPOSE 8080

# Run the application
ENTRYPOINT ["java", "-jar", "build/libs/fraud-detection-1.0.0.jar"]