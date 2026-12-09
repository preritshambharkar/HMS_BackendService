# HMS Backend Microservices

A Java-based Hospital Management System backend built using Spring Boot microservices and Spring Cloud. The project demonstrates service discovery, API gateway routing, authentication, and separate user and profile domains.

## Architecture

```text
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
```

| Module | Description |
|---|---|
| `ServiceRegistry` | Eureka server for service discovery |
| `Gateway` | Central API gateway with JWT support |
| `UserMS` | User management, authentication, validation, and JWT |
| `ProfileMS` | Patient and doctor profile management |

## Technology Stack

- Java 17
- Spring Boot
- Spring Cloud 2025.1.3
- Spring Cloud Netflix Eureka
- Spring Cloud Gateway
- Spring Data JPA
- Spring Security
- MySQL
- Maven
- Lombok
- JSON Web Tokens (JWT)

## Prerequisites

- Java 17 or later
- Maven 3.8+
- MySQL
- Git

## Project Structure

```text
HMS_BackendService/
├── ServiceRegistry/
├── Gateway/
├── UserMS/
├── ProfileMS/
└── README.md
```

## Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/preritshambharkar/HMS_BackendService.git
cd HMS_BackendService
```

### 2. Configure MySQL

Create the required database in MySQL, then update the datasource settings in:

```text
UserMS/src/main/resources/application.properties
ProfileMS/src/main/resources/application.properties
```

Example:

```properties
spring.datasource.url=jdbc:mysql://localhost:3306/hms
spring.datasource.username=your_username
spring.datasource.password=your_password
spring.jpa.hibernate.ddl-auto=update
spring.jpa.show-sql=true
```

Generate a secure JWT secret and replace the example development secret before deploying to production.

### 3. Start the services

Start the applications in this order:

```bash
cd ServiceRegistry
./mvnw spring-boot:run
```

In separate terminals:

```bash
cd Gateway
./mvnw spring-boot:run
```

```bash
cd UserMS
./mvnw spring-boot:run
```

```bash
cd ProfileMS
./mvnw spring-boot:run
```

## Build the Services

Build a service from its module directory:

```bash
./mvnw clean package
```

Repeat this command inside `ServiceRegistry`, `Gateway`, `UserMS`, and `ProfileMS`.

## Eureka Dashboard

After starting the service registry:

```text
http://localhost:8761
```

You should see the registered Gateway, UserMS, and ProfileMS services.

## Module Overview

### User Microservice

Handles:

- User registration
- User authentication
- Password validation
- JWT generation
- Duplicate and invalid-user handling

### Profile Microservice

Handles:

- Patient profiles
- Doctor profiles
- Profile validation
- Missing and duplicate profile handling

### API Gateway

Acts as the entry point for requests and routes them to the appropriate microservice.

### Service Registry

Uses Netflix Eureka to register and discover running services dynamically.

## Security Notice

Do not use the example JWT secret in production. Store secrets using environment variables or a secret manager, and never commit database passwords or signing keys to source control.

## Testing

Run tests for each service with:

```bash
./mvnw test
```

## Future Improvements

- Docker and Docker Compose support
- Centralized configuration with Spring Cloud Config
- API documentation with Swagger/OpenAPI
- Database migrations with Flyway or Liquibase
- Redis caching
- Centralized logging and distributed tracing
- CI/CD pipeline
- Unit and integration test coverage
- Production-grade security configuration

## License

No license is currently specified for this project. Add a license before distributing or reusing the repository.
