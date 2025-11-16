# API Contracts: User Authentication and Authorization System

**Date**: 2025-11-16
**Format**: RESTful API with OpenAPI 3.0 specification
**Base URL**: `https://api.example.com/v1`

## Authentication Endpoints

### Register User
**POST** `/auth/register`

Register a new user with email and password.

**Request Body**:
```json
{
  "email": "user@example.com",
  "password": "SecurePass123!",
  "firstName": "John",
  "lastName": "Doe"
}
```

**Response**:
```json
{
  "success": true,
  "data": {
    "user": {
      "id": "uuid",
      "email": "user@example.com",
      "firstName": "John",
      "lastName": "Doe",
      "emailVerified": false,
      "createdAt": "2025-11-16T10:00:00Z"
    },
    "message": "Registration successful. Please check your email to verify your account."
  }
}
```

**Error Responses**:
- `400` - Invalid email format or weak password
- `409` - Email already exists

### Login
**POST** `/auth/login`

Authenticate user with email and password.

**Request Body**:
```json
{
  "email": "user@example.com",
  "password": "SecurePass123!",
  "rememberMe": true
}
```

**Response**:
```json
{
  "success": true,
  "data": {
    "user": {
      "id": "uuid",
      "email": "user@example.com",
      "firstName": "John",
      "lastName": "Doe",
      "roles": ["user"],
      "permissions": ["auth:login", "user:read"]
    },
    "tokens": {
      "accessToken": "jwt_token",
      "refreshToken": "refresh_token",
      "expiresIn": 86400
    }
  }
}
```

**Error Responses**:
- `401` - Invalid credentials
- `403` - Account deactivated

### OAuth2 Provider Login
**GET** `/auth/oauth/{provider}`

Initiate OAuth2 flow with external provider.

**Path Parameters**:
- `provider`: `google` | `microsoft` | `github`

**Query Parameters**:
- `redirectUri`: URL to redirect after authentication (optional)

**Response**: Redirect to provider's authorization endpoint

### OAuth2 Callback
**GET** `/auth/oauth/{provider}/callback`

Handle OAuth2 callback from provider.

**Query Parameters**:
- `code`: Authorization code from provider
- `state`: CSRF protection state

**Response**: Redirect to frontend with tokens

### Refresh Token
**POST** `/auth/refresh`

Refresh access token using refresh token.

**Request Body**:
```json
{
  "refreshToken": "refresh_token"
}
```

**Response**:
```json
{
  "success": true,
  "data": {
    "accessToken": "new_jwt_token",
    "expiresIn": 86400
  }
}
```

### Logout
**POST** `/auth/logout`

Invalidate user session.

**Request Headers**:
- `Authorization`: `Bearer {access_token}`

**Response**:
```json
{
  "success": true,
  "data": {
    "message": "Logout successful"
  }
}
```

## User Management Endpoints

### Get Current User
**GET** `/users/me`

Get current user profile.

**Request Headers**:
- `Authorization`: `Bearer {access_token}`

**Response**:
```json
{
  "success": true,
  "data": {
    "user": {
      "id": "uuid",
      "email": "user@example.com",
      "firstName": "John",
      "lastName": "Doe",
      "avatarUrl": "https://example.com/avatar.jpg",
      "emailVerified": true,
      "roles": ["user"],
      "permissions": ["user:read"],
      "createdAt": "2025-11-16T10:00:00Z",
      "lastLoginAt": "2025-11-16T15:30:00Z"
    }
  }
}
```

### Update User Profile
**PUT** `/users/me`

Update current user profile.

**Request Headers**:
- `Authorization`: `Bearer {access_token}`

**Request Body**:
```json
{
  "firstName": "John",
  "lastName": "Smith",
  "avatarUrl": "https://example.com/new-avatar.jpg"
}
```

**Response**:
```json
{
  "success": true,
  "data": {
    "user": {
      "id": "uuid",
      "email": "user@example.com",
      "firstName": "John",
      "lastName": "Smith",
      "avatarUrl": "https://example.com/new-avatar.jpg"
    }
  }
}
```

### Change Password
**PUT** `/users/me/password`

Change user password.

**Request Headers**:
- `Authorization`: `Bearer {access_token}`

**Request Body**:
```json
{
  "currentPassword": "OldPass123!",
  "newPassword": "NewPass456!"
}
```

**Response**:
```json
{
  "success": true,
  "data": {
    "message": "Password changed successfully"
  }
}
```

### Get User Sessions
**GET** `/users/me/sessions`

Get all active sessions for current user.

**Request Headers**:
- `Authorization`: `Bearer {access_token}`

**Response**:
```json
{
  "success": true,
  "data": {
    "sessions": [
      {
        "id": "uuid",
        "deviceInfo": {
          "type": "desktop",
          "os": "Windows",
          "browser": "Chrome"
        },
        "ipAddress": "192.168.1.100",
        "createdAt": "2025-11-16T10:00:00Z",
        "lastAccessedAt": "2025-11-16T15:30:00Z",
        "expiresAt": "2025-11-17T10:00:00Z",
        "isCurrent": true
      }
    ]
  }
}
```

### Revoke Session
**DELETE** `/users/me/sessions/{sessionId}`

Revoke a specific session.

**Request Headers**:
- `Authorization`: `Bearer {access_token}`

**Path Parameters**:
- `sessionId`: UUID of session to revoke

**Response**:
```json
{
  "success": true,
  "data": {
    "message": "Session revoked successfully"
  }
}
```

## Admin Endpoints

### Get All Users
**GET** `/admin/users`

Get all users (admin only).

**Request Headers**:
- `Authorization`: `Bearer {access_token}`

**Query Parameters**:
- `page`: Page number (default: 1)
- `limit`: Items per page (default: 20, max: 100)
- `search`: Search by email or name (optional)
- `role`: Filter by role (optional)
- `isActive`: Filter by active status (optional)

**Response**:
```json
{
  "success": true,
  "data": {
    "users": [
      {
        "id": "uuid",
        "email": "user@example.com",
        "firstName": "John",
        "lastName": "Doe",
        "emailVerified": true,
        "isActive": true,
        "roles": ["user"],
        "createdAt": "2025-11-16T10:00:00Z",
        "lastLoginAt": "2025-11-16T15:30:00Z"
      }
    ],
    "pagination": {
      "page": 1,
      "limit": 20,
      "total": 100,
      "totalPages": 5
    }
  }
}
```

### Get User Details
**GET** `/admin/users/{userId}`

Get detailed user information (admin only).

**Request Headers**:
- `Authorization`: `Bearer {access_token}`

**Path Parameters**:
- `userId`: UUID of user

**Response**:
```json
{
  "success": true,
  "data": {
    "user": {
      "id": "uuid",
      "email": "user@example.com",
      "firstName": "John",
      "lastName": "Doe",
      "avatarUrl": "https://example.com/avatar.jpg",
      "emailVerified": true,
      "isActive": true,
      "roles": ["user"],
      "authProviders": [
        {
          "provider": "google",
          "providerUserId": "google_user_id",
          "createdAt": "2025-11-16T10:00:00Z"
        }
      ],
      "sessions": [
        {
          "id": "uuid",
          "deviceInfo": {...},
          "createdAt": "2025-11-16T10:00:00Z"
        }
      ],
      "createdAt": "2025-11-16T10:00:00Z",
      "lastLoginAt": "2025-11-16T15:30:00Z"
    }
  }
}
```

### Update User Role
**PUT** `/admin/users/{userId}/roles`

Update user roles (admin only).

**Request Headers**:
- `Authorization**: `Bearer {access_token}`

**Path Parameters**:
- `userId`: UUID of user

**Request Body**:
```json
{
  "roles": ["user", "moderator"],
  "expiresAt": "2026-11-16T10:00:00Z"
}
```

**Response**:
```json
{
  "success": true,
  "data": {
    "user": {
      "id": "uuid",
      "email": "user@example.com",
      "roles": ["user", "moderator"]
    }
  }
}
```

### Deactivate User
**PUT** `/admin/users/{userId}/deactivate`

Deactivate user account (admin only).

**Request Headers**:
- `Authorization`: `Bearer {access_token}`

**Path Parameters**:
- `userId`: UUID of user

**Response**:
```json
{
  "success": true,
  "data": {
    "message": "User deactivated successfully"
  }
}
```

## Password Reset Endpoints

### Request Password Reset
**POST** `/auth/password-reset/request`

Request password reset email.

**Request Body**:
```json
{
  "email": "user@example.com"
}
```

**Response**:
```json
{
  "success": true,
  "data": {
    "message": "If the email exists, a password reset link has been sent"
  }
}
```

### Reset Password
**POST** `/auth/password-reset/reset`

Reset password with token.

**Request Body**:
```json
{
  "token": "reset_token",
  "newPassword": "NewPass123!"
}
```

**Response**:
```json
{
  "success": true,
  "data": {
    "message": "Password reset successful"
  }
}
```

## Error Response Format

All error responses follow this format:

```json
{
  "success": false,
  "error": {
    "code": "ERROR_CODE",
    "message": "Human-readable error message",
    "details": {
      "field": "Additional error details"
    }
  }
}
```

## Common Error Codes

- `UNAUTHORIZED` - Invalid or missing authentication
- `FORBIDDEN` - Insufficient permissions
- `NOT_FOUND` - Resource not found
- `VALIDATION_ERROR` - Request validation failed
- `RATE_LIMIT_EXCEEDED` - Too many requests
- `INTERNAL_SERVER_ERROR` - Server error
- `EMAIL_NOT_VERIFIED` - Email verification required
- `WEAK_PASSWORD` - Password doesn't meet security requirements
- `EMAIL_EXISTS` - Email already registered

## Rate Limiting

- **Authentication endpoints**: 5 requests per minute per IP
- **Password reset**: 3 requests per hour per email
- **API endpoints**: 100 requests per minute per user
- **Admin endpoints**: 50 requests per minute per admin

## Security Headers

All responses include these security headers:
- `Strict-Transport-Security`: max-age=31536000; includeSubDomains
- `X-Content-Type-Options`: nosniff
- `X-Frame-Options`: DENY
- `X-XSS-Protection`: 1; mode=block
- `Content-Security-Policy`: default-src 'self'