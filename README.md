
# EducationVision AI - Complete Setup Guide

EducationVision AI is a next-generation learning platform that combines personalized mentorship, interactive content, and immersive VR experiences to transform education. At its core is "MotherAI," an AI guide that tracks progress, offers emotional support, and provides instant academic help.

## Features

- **MotherAI Chat Assistant**: Real-time AI responses using Gemini API for emotional support, motivation tracking, and contextual doubt solving.
- **Interactive Learning Dashboard**: Separate, insightful views for both students and parents. Includes progress tracking and career path recommendations.
- **Comprehensive Course Navigation**: Spans multiple education levels (K-12, Higher Ed, Professional) with embedded video lessons.
- **Adaptive AI Tutor Modes**: AI can switch between "Scientist," "Storyteller," and "Engineer" modes to teach concepts in different ways.
- **VR Learning Modules**: Simulates chemistry labs and other interactive visualizations.

---

## Prerequisites

- Java 17 or higher
- Maven 3.6+
- MySQL Server
- A modern web browser (Chrome, Firefox, etc.)
- Google Gemini API Key (free tier available)

---

## Step-by-Step Setup

### 1. Backend (Spring Boot)

**a. Get Gemini API Key:**
1.  Go to [Google AI Studio](https://aistudio.google.com/app/apikey).
2.  Sign in with your Google account.
3.  Click "Create API Key" and copy your new key.

**b. Configure Application:**
1.  Open `src/main/resources/application.properties`.
2.  Update the MySQL database connection details (`spring.datasource.url`, `spring.datasource.username`, `spring.datasource.password`). Create a database named `education_vision_db`.
3.  Replace `YOUR_GEMINI_API_KEY_HERE` with your actual Gemini API key.

```properties
# application.properties

# Server Configuration
server.port=8080

# MySQL Database Configuration
spring.datasource.url=jdbc:mysql://localhost:3306/education_vision_db?createDatabaseIfNotExist=true
spring.datasource.username=your_mysql_user
spring.datasource.password=your_mysql_password
spring.datasource.driver-class-name=com.mysql.cj.jdbc.Driver
spring.jpa.hibernate.ddl-auto=update
spring.jpa.show-sql=true

# Gemini API Key
gemini.api.key=YOUR_GEMINI_API_KEY_HERE
```

**c. Build and Run:**
Open a terminal in the root directory and run:

```bash
# Using Maven Wrapper (Recommended)
./mvnw spring-boot:run

# Or using Maven directly
mvn spring-boot:run
```
The backend server will start on `http://localhost:8080`.

### 2. Frontend (React)
The frontend is served by the Spring Boot application. No separate build steps are needed.

---

## Accessing the Application

1. Open your browser and navigate to: `http://localhost:8080`
2. Use the default login credentials to explore the application:
    - **Username**: `ogteam`
    - **Password**: `ogteam`

---

## API Endpoints

The primary API endpoint for the chatbot functionality:

- **`POST /api/chat/ask`**: Sends a message to the MotherAI chatbot.

**Request Body:**
```json
{
  "message": "I'm feeling stressed about my exams."
}
```

**Response Body:**
```json
{
  "response": "💖 **MotherAI Check-in:** I sense you might be feeling overwhelmed. Your well-being is the priority! Take a deep breath! ..."
}
```
