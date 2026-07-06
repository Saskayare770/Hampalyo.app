# Security Specification for Hambalyo (Wedding Message Wall)

## 1. Data Invariants
- **Message Integrity**: A guestbook message must have a valid guest name (max 50 chars), a valid relationship tag (one of the allowed Somali terms), a valid content body (max 500 chars), a unique ID, and a valid server-side creation timestamp.
- **Insert-Only (No-auth Guest Write)**: Guests do not need to sign in (no login friction). However, client-side writes are strictly limit-controlled (create-only). Once written, a message cannot be edited or deleted by any guest.
- **Id Hardening**: Document IDs and ID fields must be valid alphanumeric strings of reasonable size.

---

## 2. The "Dirty Dozen" Payloads (Denial/Exploit Cases)

The following payloads represent malicious attempts to bypass security, poison data, or exhaust resources. All must return `PERMISSION_DENIED` on creation or update:

### Payload 1: Missing Required Field
```json
{
  "id": "msg-12345",
  "name": "Ali",
  "relationship": "Saaxib",
  "content": "Hambalyo!"
}
// Expected: PERMISSION_DENIED (Missing createdAt)
```

### Payload 2: Ghost/Shadow Fields (Privilege Escalation)
```json
{
  "id": "msg-12345",
  "name": "Ali",
  "relationship": "Saaxib",
  "content": "Hambalyo!",
  "createdAt": "SERVER_TIMESTAMP",
  "isAdmin": true
}
// Expected: PERMISSION_DENIED (Excess key 'isAdmin')
```

### Payload 3: Invalid Relationship Enum
```json
{
  "id": "msg-12345",
  "name": "Ali",
  "relationship": "Stranger",
  "content": "Hambalyo!",
  "createdAt": "SERVER_TIMESTAMP"
}
// Expected: PERMISSION_DENIED (Invalid enum value)
```

### Payload 4: Empty Name Field
```json
{
  "id": "msg-12345",
  "name": "",
  "relationship": "Saaxib",
  "content": "Hambalyo!",
  "createdAt": "SERVER_TIMESTAMP"
}
// Expected: PERMISSION_DENIED (Name size must be > 0)
```

### Payload 5: Excessive Name Field (Oversized Data)
```json
{
  "id": "msg-12345",
  "name": "Ali-Aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa",
  "relationship": "Saaxib",
  "content": "Hambalyo!",
  "createdAt": "SERVER_TIMESTAMP"
}
// Expected: PERMISSION_DENIED (Name size > 50 characters)
```

### Payload 6: Empty Content Field
```json
{
  "id": "msg-12345",
  "name": "Ali",
  "relationship": "Saaxib",
  "content": "",
  "createdAt": "SERVER_TIMESTAMP"
}
// Expected: PERMISSION_DENIED (Content size must be > 0)
```

### Payload 7: Oversized Content Field (Denial of Wallet Attack)
```json
{
  "id": "msg-12345",
  "name": "Ali",
  "relationship": "Saaxib",
  "content": "[Long string > 500 characters...]",
  "createdAt": "SERVER_TIMESTAMP"
}
// Expected: PERMISSION_DENIED (Content size > 500 characters)
```

### Payload 8: Spoofed Client-Side Timestamp
```json
{
  "id": "msg-12345",
  "name": "Ali",
  "relationship": "Saaxib",
  "content": "Hambalyo!",
  "createdAt": "2020-01-01T00:00:00Z"
}
// Expected: PERMISSION_DENIED (createdAt must equal request.time)
```

### Payload 9: Malformed Message ID
```json
{
  "id": "msg-$$$malformed-id!!!",
  "name": "Ali",
  "relationship": "Saaxib",
  "content": "Hambalyo!",
  "createdAt": "SERVER_TIMESTAMP"
}
// Expected: PERMISSION_DENIED (ID does not match allowed alphanumeric pattern)
```

### Payload 10: Unauthorized Document Update
```json
{
  "content": "Hacked message"
}
// Expected: PERMISSION_DENIED (All updates are forbidden)
```

### Payload 11: Unauthorized Document Delete
```json
{}
// Expected: PERMISSION_DENIED (Deletes are forbidden)
```

### Payload 12: Injection of Non-String Fields
```json
{
  "id": "msg-12345",
  "name": ["Ali"],
  "relationship": "Saaxib",
  "content": 12345,
  "createdAt": "SERVER_TIMESTAMP"
}
// Expected: PERMISSION_DENIED (Type mismatch)
```
