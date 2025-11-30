# Testing Backend Connection for Admin Dashboard

## 🔍 **Quick Debug Checklist:**

### 1. **Is Backend Running?**

Check if the backend is running on port 8080:

```bash
# From backend directory
cd ../book-my-venue
./mvnw spring-boot:run
# OR if using your IDE, run UserServiceApplication
```

**Verify it's running:**
```bash
curl http://localhost:8080/api/v1/auth/login
# Should return 400/405, not "Connection refused"
```

---

### 2. **Check CORS Configuration**

Backend needs to allow `http://localhost:5173` (Vite dev server)

**File:** `user-service/src/main/resources/application.yml`

```yaml
cors:
  allowed-origins:
    - http://localhost:3000
    - http://localhost:5173  # ← Must include this
    - http://localhost:5174
    - http://localhost:8080
```

---

### 3. **Test Partnership Endpoint Manually**

**Open browser console and run:**

```javascript
// Test if backend is reachable
fetch('http://localhost:8080/api/v1/partnerships/requests', {
  headers: {
    'Authorization': 'Bearer ' + localStorage.getItem('accessToken')
  }
})
.then(r => r.json())
.then(console.log)
.catch(console.error)
```

**Expected responses:**
- ✅ `200 OK` with data
- ✅ `401 Unauthorized` (means endpoint exists, just need auth)
- ✅ `403 Forbidden` (means endpoint exists, user lacks ADMIN role)
- ❌ `404 Not Found` (endpoint doesn't exist)
- ❌ Network error (backend not running or CORS issue)

---

### 4. **Check User Has ADMIN Role**

Login and check your user's roles:

```javascript
// In browser console
console.log(JSON.parse(localStorage.getItem('user')))
// Should show: { ..., roles: ["ROLE_USER", "ROLE_ADMIN"] }
```

**If you don't have ADMIN role, add it:**

```sql
-- In database
INSERT INTO user_roles (user_id, role) VALUES (1, 'ROLE_ADMIN');
```

Or use the API (if you have access):
```bash
curl -X PATCH http://localhost:8080/api/v1/users/1/roles/ROLE_ADMIN \
  -H "Authorization: Bearer YOUR_TOKEN"
```

---

### 5. **Check Network Tab**

1. Open browser DevTools (F12)
2. Go to Network tab
3. Visit `/admin` page
4. Look for requests to `http://localhost:8080/api/v1/partnerships/requests`

**Check for:**
- ❌ `(failed) net::ERR_CONNECTION_REFUSED` → Backend not running
- ❌ `CORS error` → CORS not configured
- ❌ `401` → Not logged in or token expired
- ❌ `403` → User lacks ADMIN role
- ✅ `200` → Working!

---

### 6. **Common Issues & Fixes:**

#### **Issue: "Connection Refused"**
```
✗ Backend not running
```
**Fix:**
```bash
cd ../book-my-venue
./mvnw spring-boot:run -pl user-service
```

---

#### **Issue: CORS Error**
```
Access to fetch at 'http://localhost:8080' from origin 
'http://localhost:5173' has been blocked by CORS policy
```
**Fix:** Add to `application.yml`:
```yaml
spring:
  web:
    cors:
      allowed-origins: "http://localhost:5173"
      allowed-methods: "*"
      allowed-headers: "*"
      allow-credentials: true
```

---

#### **Issue: 401 Unauthorized**
```json
{ "success": false, "message": "Unauthorized" }
```
**Fix:** 
1. Make sure you're logged in
2. Check token exists: `localStorage.getItem('accessToken')`
3. Token might be expired - logout and login again

---

#### **Issue: 403 Forbidden**
```json
{ "success": false, "message": "Access Denied" }
```
**Fix:** User needs ADMIN role:
```sql
INSERT INTO user_roles (user_id, role) VALUES (YOUR_USER_ID, 'ROLE_ADMIN');
```

---

#### **Issue: 404 Not Found**
```json
{ "status": 404, "error": "Not Found" }
```
**Fix:** Partnership controller doesn't exist yet. Create:
`user-service/src/main/java/com/bookmyvenue/user/controller/PartnershipRequestController.java`

---

### 7. **Test Complete Flow:**

```bash
# Terminal 1: Start Backend
cd ../book-my-venue
./mvnw spring-boot:run -pl user-service

# Terminal 2: Start Frontend (already running)
# Dev server should be on http://localhost:5173

# Browser:
# 1. Go to http://localhost:5173/login
# 2. Login with admin credentials
# 3. Go to http://localhost:5173/admin
# 4. Open DevTools Console
# 5. Check for errors
```

---

### 8. **Expected Console Output (Success):**

```
[React Query] partnerships list PENDING fetching...
[React Query] partnerships list SUCCESS
[React Query] users all fetching...
[React Query] users all SUCCESS
```

---

### 9. **Expected Console Output (Error):**

```
Partnership requests error: AxiosError {
  message: 'Network Error',
  code: 'ERR_NETWORK',
  config: { url: 'http://localhost:8080/api/v1/partnerships/requests' }
}
```

This tells you the exact issue!

---

## 🎯 **Quick Fix Commands:**

```bash
# 1. Check if backend is running
curl http://localhost:8080/actuator/health

# 2. Check if partnership endpoint exists
curl http://localhost:8080/api/v1/partnerships/requests

# 3. Test with authentication
curl http://localhost:8080/api/v1/partnerships/requests \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"

# 4. Check all endpoints
curl http://localhost:8080/actuator/mappings | grep partnership
```

---

## 📝 **What Frontend is Calling:**

| Endpoint | Method | Purpose |
|----------|--------|---------|
| `/api/v1/partnerships/requests` | GET | List all requests |
| `/api/v1/partnerships/requests?status=PENDING` | GET | List pending |
| `/api/v1/partnerships/requests/{id}` | GET | Get by ID |
| `/api/v1/partnerships/requests/{id}/approve` | PATCH | Approve |
| `/api/v1/partnerships/requests/{id}/reject` | PATCH | Reject |
| `/api/v1/users` | GET | Get all users |

---

## 🚀 **Verification Steps:**

1. ✅ Backend running on port 8080
2. ✅ PartnershipRequestController exists
3. ✅ CORS allows localhost:5173
4. ✅ User has ROLE_ADMIN
5. ✅ User is logged in (has accessToken)
6. ✅ Network requests show 200 OK
7. ✅ Data appears in Admin Dashboard

---

**Run through this checklist and let me know which step fails!**


