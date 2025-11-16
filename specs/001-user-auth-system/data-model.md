# Data Model: User Authentication and Authorization System

**Date**: 2025-11-16
**Purpose**: Define database schema, relationships, and validation rules for user management system

## Entity Relationship Diagram

```mermaid
erDiagram
    User ||--o{ UserAuthProvider : has
    User ||--o{ Session : creates
    User }o--|| UserRole : has
    UserRole ||--o{ RolePermission : has
    Permission }o--|| RolePermission : granted
    User ||--o{ AuditLog : generates

    User {
        uuid id PK
        string email UK
        string password_hash
        string first_name
        string last_name
        string avatar_url
        boolean email_verified
        timestamp email_verified_at
        timestamp created_at
        timestamp updated_at
        timestamp last_login_at
        boolean is_active
        timestamp deactivated_at
    }

    UserAuthProvider {
        uuid id PK
        uuid user_id FK
        string provider_name
        string provider_user_id
        json provider_data
        timestamp created_at
        timestamp updated_at
        boolean is_active
    }

    Role {
        uuid id PK
        string name UK
        string description
        timestamp created_at
        timestamp updated_at
        boolean is_active
    }

    UserRole {
        uuid id PK
        uuid user_id FK
        uuid role_id FK
        timestamp assigned_at
        uuid assigned_by FK
        timestamp expires_at
    }

    Permission {
        uuid id PK
        string name UK
        string resource
        string action
        string description
        timestamp created_at
        timestamp updated_at
    }

    RolePermission {
        uuid id PK
        uuid role_id FK
        uuid permission_id FK
        timestamp granted_at
        uuid granted_by FK
    }

    Session {
        uuid id PK
        uuid user_id FK
        string token_hash
        string refresh_token_hash
        json device_info
        string ip_address
        string user_agent
        timestamp created_at
        timestamp expires_at
        timestamp last_accessed_at
        boolean is_active
    }

    AuditLog {
        uuid id PK
        uuid user_id FK
        string action
        string resource_type
        string resource_id
        json old_values
        json new_values
        string ip_address
        string user_agent
        timestamp created_at
    }
```

## Entity Definitions

### User
Core entity representing system users with authentication methods and profile information.

**Fields**:
- `id`: UUID primary key
- `email`: Unique email address (case-insensitive)
- `password_hash`: Bcrypt hash for password authentication (nullable for OAuth-only users)
- `first_name`: User's first name
- `last_name`: User's last name
- `avatar_url`: Profile picture URL
- `email_verified`: Boolean flag for email verification status
- `email_verified_at`: Timestamp when email was verified
- `created_at`: Account creation timestamp
- `updated_at`: Last modification timestamp
- `last_login_at`: Last successful login timestamp
- `is_active`: Account status (for soft deletion)
- `deactivated_at`: Account deactivation timestamp

**Validation Rules**:
- Email: Valid email format, unique case-insensitive
- Password: Minimum 8 characters, at least one uppercase, one lowercase, one number, one special character
- Names: Required, max 100 characters each
- Avatar URL: Valid URL format, optional

### UserAuthProvider
Links users to external identity providers for OAuth2/OIDC authentication.

**Fields**:
- `id`: UUID primary key
- `user_id`: Foreign key to User table
- `provider_name`: Provider identifier (google, microsoft, github)
- `provider_user_id`: User's ID on the provider platform
- `provider_data`: JSON object with provider-specific user data
- `created_at`: Link creation timestamp
- `updated_at`: Last modification timestamp
- `is_active`: Provider link status

**Validation Rules**:
- Provider name: Must be one of configured providers
- Provider user ID: Required, unique per provider
- User can have multiple providers but provider_user_id must be unique per provider_name

### Role
Defines permission sets and access levels in the system.

**Predefined Roles**:
- `admin`: Full system access
- `moderator`: Limited administrative access
- `user`: Standard user access

**Fields**:
- `id`: UUID primary key
- `name`: Unique role name
- `description`: Role purpose and scope
- `created_at`: Role creation timestamp
- `updated_at`: Last modification timestamp
- `is_active`: Role status

**Validation Rules**:
- Name: Required, unique, alphanumeric with underscores
- Description: Required, max 500 characters

### UserRole
Associates users with roles, supporting role assignments and expiration.

**Fields**:
- `id`: UUID primary key
- `user_id`: Foreign key to User table
- `role_id`: Foreign key to Role table
- `assigned_at`: Role assignment timestamp
- `assigned_by`: User who assigned the role (nullable for system assignments)
- `expires_at`: Role expiration timestamp (nullable for permanent roles)

**Validation Rules**:
- User cannot have the same role assigned twice
- Cannot assign expired roles
- Only admins can assign admin roles

### Permission
Granular access control definitions for system resources.

**Predefined Permissions**:
- `user:create`, `user:read`, `user:update`, `user:delete`
- `role:create`, `role:read`, `role:update`, `role:delete`
- `auth:login`, `auth:logout`, `auth:reset_password`
- `session:read`, `session:revoke`

**Fields**:
- `id`: UUID primary key
- `name`: Unique permission name (resource:action format)
- `resource`: Resource type (user, role, auth, session)
- `action`: Action type (create, read, update, delete, login, etc.)
- `description`: Permission purpose
- `created_at`: Permission creation timestamp
- `updated_at`: Last modification timestamp

### RolePermission
Grants permissions to roles, defining access control matrix.

**Fields**:
- `id`: UUID primary key
- `role_id`: Foreign key to Role table
- `permission_id`: Foreign key to Permission table
- `granted_at`: Permission grant timestamp
- `granted_by`: User who granted the permission

**Validation Rules**:
- Cannot grant the same permission to the same role twice
- Only admins can modify role permissions

### Session
User authentication session with device, timing, and security metadata.

**Fields**:
- `id`: UUID primary key
- `user_id`: Foreign key to User table
- `token_hash`: Hashed JWT token for session identification
- `refresh_token_hash`: Hashed refresh token for session renewal
- `device_info`: JSON object with device information (type, OS, browser)
- `ip_address`: User's IP address at session creation
- `user_agent`: Browser user agent string
- `created_at`: Session creation timestamp
- `expires_at`: Session expiration timestamp
- `last_accessed_at`: Last activity timestamp
- `is_active`: Session status

**Validation Rules**:
- Maximum 10 active sessions per user
- Sessions expire after 24 hours of inactivity
- Refresh tokens valid for 7 days
- Device info limited to 1KB

### AuditLog
Record of authentication, authorization, and security events.

**Fields**:
- `id`: UUID primary key
- `user_id`: Foreign key to User table (nullable for system events)
- `action`: Action performed (login, logout, role_assigned, etc.)
- `resource_type`: Type of resource affected
- `resource_id`: ID of affected resource
- `old_values`: JSON object with previous state
- `new_values`: JSON object with new state
- `ip_address`: User's IP address
- `user_agent`: Browser user agent string
- `created_at`: Event timestamp

**Validation Rules**:
- Action and resource_type are required
- Audit entries cannot be modified or deleted
- All authentication events must be logged

## Indexes and Constraints

### Unique Constraints
- `(email)` on User table (case-insensitive)
- `(provider_name, provider_user_id)` on UserAuthProvider table
- `(name)` on Role table
- `(name)` on Permission table
- `(user_id, role_id)` on UserRole table
- `(role_id, permission_id)` on RolePermission table

### Indexes
- `(email)` on User for login lookups
- `(user_id)` on UserAuthProvider for user provider lookups
- `(user_id, expires_at)` on UserRole for active role lookups
- `(user_id, is_active, expires_at)` on Session for active session lookups
- `(user_id, created_at)` on AuditLog for user activity logs
- `(action, created_at)` on AuditLog for event type queries

## Data Integrity Rules

1. **Email Uniqueness**: No two users can have the same email address
2. **Provider Uniqueness**: Provider user IDs must be unique per provider
3. **Role Assignment**: Users cannot be assigned inactive roles
4. **Session Limits**: Maximum 10 active sessions per user
5. **Audit Immutability**: Audit log entries cannot be modified or deleted
6. **Soft Deletion**: Users are deactivated rather than deleted to preserve audit trail

## Security Considerations

1. **Password Hashing**: All passwords hashed with bcrypt (cost factor 12)
2. **Token Hashing**: Session tokens stored as hashes to prevent token theft
3. **PII Protection**: Sensitive data encrypted at rest
4. **Audit Trail**: All modifications to user data logged
5. **Rate Limiting**: Database queries protected by application-level rate limiting
6. **Access Control**: Database access restricted by application layer

## Performance Optimizations

1. **Connection Pooling**: Database connections managed by Prisma connection pool
2. **Query Optimization**: Indexed fields for common query patterns
3. **Caching**: Role and permission data cached for frequent authorization checks
4. **Session Cleanup**: Expired sessions automatically removed
5. **Audit Log Partitioning**: Audit data partitioned by date for performance

## Migration Strategy

1. **Initial Schema**: Create all tables with proper constraints
2. **Seed Data**: Insert predefined roles and permissions
3. **Index Creation**: Create indexes after data migration for performance
4. **Data Validation**: Validate existing data integrity
5. **Rollback Plan**: Migration scripts include rollback procedures