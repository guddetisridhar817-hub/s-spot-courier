# Firestore Security Specification — Direct Technician Ratings (No Login Required)

## 1. Data Invariants
1. **Direct Public Create with Strict Schema Gate**: Visitors can create a new rating in `/ratings/{ratingId}` without logging in, strictly gated by `isValidId(ratingId)` and `isValidTechnicianRating(incoming())`.
2. **Strict Key Allowlist**: Documents in `/ratings/{ratingId}` must contain ONLY `['customerName', 'technician', 'rating', 'review', 'isPublic', 'timestamp']` — any extra or ghost fields are rejected.
3. **Strict Bounds & Types**:
   - `customerName`: string, 1..80 chars
   - `technician`: string, 2..80 chars
   - `rating`: integer, 1..5
   - `review`: string, 0..500 chars
   - `isPublic`: boolean, strictly `true`
4. **Server Timestamp Integrity**: `timestamp` must equal `request.time` (`serverTimestamp()`).
5. **Immutable After Creation (Admin-Only Moderation)**: Public visitors cannot update or delete existing ratings; only verified admins (`isAdmin()`) may update or delete reviews.
6. **Zero PII Exposure**: Ratings store only a display name (`customerName`), technician category, star rating, review text, and timestamp — never phone numbers, emails, or addresses.
7. **Admin Isolation**: `/admins/{adminId}` is never client-writable.

## 2. The "Dirty Dozen" Payloads (Expected: PERMISSION_DENIED)
1. **Empty Customer Name**: `customerName: ""` (violates `size() >= 1`).
2. **Oversized Customer Name**: `customerName` > 80 chars.
3. **Shadow / Ghost Field Injection**: Adding `isVerified: true` or `admin: true` to `/ratings/{ratingId}`.
4. **Out-of-Range Rating (High)**: `rating: 10` (violates `rating <= 5`).
5. **Out-of-Range Rating (Zero / Float)**: `rating: 0` or `rating: 4.5` (violates `int` & `1..5`).
6. **Oversized Review Payload (DoW)**: `review` > 500 chars (`"x".repeat(501)`).
7. **Empty Technician Name**: `technician: ""` (violates `size() >= 2`).
8. **Client-Forged Timestamp**: Passing a client timestamp instead of `request.time`.
9. **Document ID Poisoning**: Document ID > 128 chars or containing invalid characters.
10. **Non-Admin Update Attempt**: Unauthenticated or non-admin user trying to edit an existing rating.
11. **Non-Admin Delete Attempt**: Unauthenticated or non-admin user trying to delete an existing rating.
12. **Client Admin Escalation**: Attempting to write `/admins/{uid}` from the client SDK.
