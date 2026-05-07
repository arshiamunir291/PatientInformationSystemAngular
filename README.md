# PatientInformationSystem

 => Overview

Full-stack integration of Angular + .NET Core Web API with JWT authentication, secure API calls, and clean architecture.

 => Auth Flow

Login → Backend validates → JWT issued → Stored in Angular → Interceptor attaches token → Backend verifies on each request

=>  Stack =>
Angular (HttpClient, Interceptors, Services)
ASP.NET Core Web API
JWT Authentication

=> Frontend =>
Services handle all API calls
Interceptor adds JWT token automatically
API base URL managed in services

=>Backend =>
JWT authentication enabled
[Authorize] protects patient APIs
Standard REST CRUD endpoints

=> APIs =>
POST   /api/auth/login
GET    /api/patients
POST   /api/patients
PUT    /api/patients/{id}
DELETE /api/patients/{id}

