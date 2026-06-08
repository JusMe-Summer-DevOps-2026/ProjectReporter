# Project Container
An backend service monitoring project creation


## ERD Diagram

```mermaid
erDiagram

  USER ||--o{ PROJECT : has
  USER {
    int id
    string public_id
    string nickname
    string fname
    string lname
  }

  PROJECT_ROLES {
    int id
    string label
  }

  PROJECT {
    int id
    string public_id
    int created_by
    string name
    string description
    string status
    string repository_url
    Date created_at
  }

  PROJECT_COLLABORATORS {
    int project_id
    int role
    int user_id
  }

  PROJECT_LOGS {
    int id
    Date created_at
    int project_id
    int created_by
    jsonb report
  }
```
