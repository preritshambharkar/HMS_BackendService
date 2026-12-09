HMS Backend Microservices
A Java-based Hospital Management System backend built using Spring Boot microservices and Spring Cloud. The project demonstrates service discovery, API gateway routing, authentication, and separate user and profile domains.
<br/>
Architecture
Text
Client
  |
  v
API Gateway
  |
  +--> Eureka Service Registry
  |
  +--> User Microservice
  |
  +--> Profile Microservice
Module	Description
ServiceRegistry	Eureka server for service discovery
Gateway	Central API gateway with JWT support
UserMS	User management, authentication, validation, and JWT
ProfileMS	Patient and doctor profile management
Technology Stack
Java 17
Spring Boot
Spring Cloud 2025.1.3
Spring Cloud Netflix Eureka
Spring Cloud Gateway
Spring Data JPA
Spring Security
MySQL
Maven
Lombok
JSON Web Tokens (JWT)
Prerequisites
Make sure the following software is installed:

Java 17 or later
Maven 3.8+
MySQL
Git
Project Structure
Text
HMS_BackendService/
├── ServiceRegistry/
├── Gateway/
├── UserMS/
├── ProfileMS/
└── README.md
Getting Started
1. Clone the repository
bash
git clone https://github.com/preritshambharkar/HMS_BackendService.git
cd HMS_BackendService
2. Configure MySQL
Create the required database schemas in MySQL and update the datasource configuration in:

Text
UserMS/src/main/resources/application.properties
ProfileMS/src/main/resources/application.properties
Example configuration:

properties
spring.datasource.url=jdbc:mysql://localhost:3306/hms
spring.datasource.username=your_username
spring.datasource.password=your_password
spring.jpa.hibernate.ddl-auto=update
spring.jpa.show-sql=true
The JWT secret must also be changed before deploying outside a local development environment.

3. Start the services
Start the applications in the following order:

bash
cd ServiceRegistry
./mvnw spring-boot:run
In separate terminals:

bash
cd Gateway
./mvnw spring-boot:run
bash
cd UserMS
./mvnw spring-boot:run
bash
cd ProfileMS
./mvnw spring-boot:run
Build the Services
Build each microservice from its directory:

bash
cd ServiceRegistry
./mvnw clean package
Repeat the command inside Gateway, UserMS, and ProfileMS.

Eureka Dashboard
After starting the service registry, open:

Text
http://localhost:8761
You should see the registered Gateway, UserMS, and ProfileMS services.

Module Overview
User Microservice
Handles:

User registration
User authentication
Password validation
JWT generation
Duplicate and invalid-user handling
Profile Microservice
Handles:

Patient profiles
Doctor profiles
Profile validation
Missing and duplicate profile handling
API Gateway
Acts as the entry point for requests and forwards them to the appropriate microservice.

Service Registry
Uses Netflix Eureka to register and discover running services dynamically.

Security Notice
Do not use the repository's example JWT secret in production.

Generate a secure secret and configure it using environment variables or a secret manager. Also ensure database credentials and sensitive configuration values are never committed to source control.

Testing
Run tests for each service with:

bash
./mvnw test
Future Improvements
Docker and Docker Compose support
Centralized configuration with Spring Cloud Config
Complete API documentation with Swagger/OpenAPI
Database migrations with Flyway or Liquibase
Redis caching
Centralized logging and distributed tracing
CI/CD pipeline
Unit and integration test coverage
Production-grade security configuration
License
No license is currently specified for this project. Add a license before distributing or reusing the repository.
