# Missing Backend Features for BookMyVenue Frontend

## 🔴 **Critical Missing Endpoints**

### 1. **Partnership Requests API** (HIGH PRIORITY)
**Status:** ❌ Does NOT exist
**Frontend Usage:** `src/pages/PartnerWithUs.tsx`

The frontend has a comprehensive partnership form, but no backend endpoint to receive it.

#### **Required Endpoint:**
```
POST /api/v1/partnerships/requests
```

#### **Request Body:**
```json
{
  "businessName": "ABC Convention Center",
  "ownerName": "John Doe",
  "email": "john@example.com",
  "phoneNumber": "+919876543210",
  "city": "Mumbai",
  "state": "Maharashtra",
  "venueTypes": "Marriage Hall, Banquet",
  "numberOfVenues": "3",
  "message": "We have 3 premium venues..."
}
```

#### **Response:**
```json
{
  "success": true,
  "message": "Partnership request submitted successfully",
  "data": {
    "id": 1,
    "status": "PENDING",
    "submittedAt": "2025-11-23T12:00:00",
    ...
  }
}
```

#### **What Needs to be Built:**
1. **PartnershipRequest Entity:**
   ```java
   @Entity
   @Table(name = "partnership_requests")
   public class PartnershipRequest {
       @Id @GeneratedValue
       private Long id;
       private String businessName;
       private String ownerName;
       private String email;
       private String phoneNumber;
       private String city;
       private String state;
       private String venueTypes;
       private String numberOfVenues;
       private String message;
       
       @Enumerated(EnumType.STRING)
       private RequestStatus status; // PENDING, APPROVED, REJECTED
       
       private Long reviewedBy; // Admin user ID
       private LocalDateTime reviewedAt;
       private String reviewNotes;
       
       private LocalDateTime createdAt;
       private LocalDateTime updatedAt;
   }
   ```

2. **PartnershipRequestController:**
   ```java
   @RestController
   @RequestMapping("/api/v1/partnerships")
   public class PartnershipRequestController {
       
       // Public endpoint - anyone can submit
       @PostMapping("/requests")
       public ResponseEntity<ApiResponse<PartnershipRequestDTO>> submitRequest(
           @Valid @RequestBody PartnershipRequestDTO request
       );
       
       // Admin endpoints
       @GetMapping("/requests") // List all requests
       @PreAuthorize("hasRole('ADMIN')")
       public ResponseEntity<ApiResponse<PageResponse<PartnershipRequestDTO>>> getAllRequests(
           @RequestParam String status, // PENDING, APPROVED, REJECTED, ALL
           Pageable pageable
       );
       
       @GetMapping("/requests/{id}")
       @PreAuthorize("hasRole('ADMIN')")
       public ResponseEntity<ApiResponse<PartnershipRequestDTO>> getRequestById(@PathVariable Long id);
       
       @PatchMapping("/requests/{id}/approve")
       @PreAuthorize("hasRole('ADMIN')")
       public ResponseEntity<ApiResponse<PartnershipRequestDTO>> approveRequest(
           @PathVariable Long id,
           @RequestBody ApprovalRequest request // userId, notes
       );
       
       @PatchMapping("/requests/{id}/reject")
       @PreAuthorize("hasRole('ADMIN')")
       public ResponseEntity<ApiResponse<PartnershipRequestDTO>> rejectRequest(
           @PathVariable Long id,
           @RequestBody RejectionRequest request // reason
       );
   }
   ```

3. **Service Layer:**
   - Auto-send email notification when request is submitted
   - Auto-send email when approved/rejected
   - When approved: automatically assign ROLE_VENUE_OWNER to user (if email matches)

---

### 2. **Admin Dashboard Statistics API** (MEDIUM PRIORITY)
**Status:** ❌ Does NOT exist
**Frontend Usage:** Admin Dashboard (to be built)

#### **Required Endpoints:**
```
GET /api/v1/admin/statistics
```

#### **Response:**
```json
{
  "success": true,
  "data": {
    "totalUsers": 1250,
    "totalVenues": 500,
    "totalBookings": 10000,
    "totalRevenue": 5000000,
    "pendingPartnershipRequests": 15,
    "activeVenueOwners": 120,
    "monthlyGrowth": {
      "users": 8.5,
      "bookings": 12.3,
      "revenue": 15.8
    }
  }
}
```

---

### 3. **Venue Owner Management API** (MEDIUM PRIORITY)
**Status:** ❌ Partially exists
**Frontend Usage:** My Venues page (to be built)

The venue controller exists, but we need owner-specific endpoints:

#### **Required Endpoints:**
```
GET /api/v1/venues/my-venues
GET /api/v1/venues/{id}/bookings
GET /api/v1/venues/{id}/statistics
```

#### **What's Missing:**
1. Filter venues by current logged-in user (venue owner)
2. Get booking statistics for a specific venue
3. Get revenue analytics for venue owner's venues

---

## ✅ **Existing Backend Features**

### **User Service** ✅
- Registration
- Login
- Logout
- Token refresh
- Get current user
- Update profile
- Role management (add/remove roles)
- User search (admin)

### **Venue Service** ✅
- Create venue
- Get venue by ID
- Update venue
- Delete venue
- Get all venues (paginated)
- Get venues by city
- Filter venues

### **Booking Service** ✅
- Create booking
- Get booking by ID
- Get user bookings
- Cancel booking
- Check availability
- Confirm booking

### **Payment Service** ✅
- Process payment
- Get payment status

---

## 📋 **Backend Implementation Priority**

### **Phase 1: Critical (Build Now)**
1. ✅ Partnership Request endpoints
2. ✅ Partnership Request entity & repository
3. ✅ Email notifications for partnership workflow
4. ✅ Admin role validation

### **Phase 2: Important (Build Soon)**
5. ✅ Admin statistics endpoint
6. ✅ My Venues endpoint (filter by owner)
7. ✅ Venue booking statistics
8. ✅ Revenue analytics

### **Phase 3: Nice to Have**
9. ⚪ Email verification system
10. ⚪ Phone verification system
11. ⚪ File upload for venue images
12. ⚪ Review & Rating system
13. ⚪ Notification system

---

## 🎯 **Frontend is Ready For:**

✅ User registration & authentication  
✅ Profile management  
✅ Venue browsing & booking  
✅ Booking management  
✅ Partnership request submission  
✅ Role-based navigation  
✅ Admin dashboard UI (needs backend stats API)  
✅ Venue management UI (needs owner-specific endpoints)  

---

## 🔧 **Quick Implementation Guide**

### **1. Create Partnership Request Entity**
Location: `user-service/src/main/java/com/bookmyvenue/user/domain/PartnershipRequest.java`

### **2. Create Repository**
Location: `user-service/src/main/java/com/bookmyvenue/user/repository/PartnershipRequestRepository.java`

### **3. Create DTOs**
Location: `user-service/src/main/java/com/bookmyvenue/user/dto/`
- `PartnershipRequestDTO.java`
- `ApprovalRequest.java`
- `RejectionRequest.java`

### **4. Create Service**
Location: `user-service/src/main/java/com/bookmyvenue/user/service/PartnershipRequestService.java`

### **5. Create Controller**
Location: `user-service/src/main/java/com/bookmyvenue/user/controller/PartnershipRequestController.java`

### **6. Add to User Service Application.yml**
```yaml
spring:
  mail:
    host: smtp.gmail.com
    port: 587
    username: ${MAIL_USERNAME}
    password: ${MAIL_PASSWORD}
```

---

## 📧 **Email Templates Needed**

1. **Partnership Request Received** (to applicant)
2. **Partnership Request Approved** (to applicant + admin notification)
3. **Partnership Request Rejected** (to applicant with reason)
4. **New Partnership Request** (to admin team)

---

## 🎨 **Frontend Pages Waiting for Backend**

1. **Admin Dashboard** - Needs statistics API
2. **My Venues (Venue Owner)** - Needs owner-specific venue list
3. **Partnership Request Management (Admin)** - Needs partnership API

---

## 💡 **Recommendation**

**Start with Partnership Request API** - It's the most critical missing piece. The frontend form is complete and beautifully designed, but currently just logs to console.

**Implementation Time Estimate:**
- Partnership Request API: 4-6 hours
- Admin Statistics API: 2-3 hours
- Venue Owner Endpoints: 2-3 hours

**Total: ~8-12 hours of backend work**


