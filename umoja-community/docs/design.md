
# Umoja Community - Core Design Document

## 1. User Stories

1. As a visitor, I want to view all available communities so that I can discover communities that interest me.

2. As a visitor, I want to search communities by name so that I can quickly find a specific community.

3. As a member, I want to view community details so that I can understand its purpose.

4. As a member, I want to create a community so that people with similar interests can connect.

5. As a member, I want to join a community so that I can participate in its activities.

6. As an admin, I want to manage communities so that the platform remains organized.

7. As an admin, I want to manage community members so that communities remain safe and organized.

## 2. Roles

### Admin
- Create communities.
- Update community information.
- Delete communities.
- Manage community members.
- Moderate community activities.

### Member
- Browse communities.
- Search for communities.
- View community details.
- Create communities.
- Join communities.
- Participate in discussions.

## 3. Entities

The Umoja Community platform contains five core entities.

### 1. User
- id: Unique user identifier.
- name: User's full name.
- email: User's email address.
- password: Hashed user password.
- role: Admin or Member.
- createdAt: Account creation date.

### 2. Community
- id: Unique community identifier.
- name: Community name.
- description: Community description.
- type: Community category or type.
- createdAt: Community creation date.

### 3. Membership
- id: Unique membership identifier.
- userId: ID of the user.
- communityId: ID of the community.
- status: Pending, Approved, or Rejected.
- joinedAt: Membership creation date.

### 4. Post
- id: Unique post identifier.
- userId: ID of the author.
- communityId: ID of the community.
- content: Post content.
- createdAt: Post creation date.

### 5. Comment
- id: Unique comment identifier.
- postId: ID of the related post.
- userId: ID of the author.
- content: Comment content.
- createdAt: Comment creation date.

## 4. API

All endpoints use the global `/api` prefix.

| HTTP Method | Endpoint | Description |
|---|---|---|
| GET | /api/communities | Retrieve all communities |
| GET | /api/communities?search=technology | Search communities by name |
| GET | /api/communities/:id | Retrieve one community by ID |
| POST | /api/communities | Create a new community |

### Architecture

The application follows NestJS modular architecture.

- Module: Organizes the communities feature.
- Controller: Handles HTTP requests and responses.
- Service: Contains business logic and manages community data.
- Community Interface: Defines the structure of a community.

### Storage Strategy

The current implementation uses an in-memory array inside CommunitiesService.

Community data will be lost whenever the server restarts.

In the next development stage, MongoDB will replace the in-memory storage. The controller will continue using the same service methods and will not need to change.
