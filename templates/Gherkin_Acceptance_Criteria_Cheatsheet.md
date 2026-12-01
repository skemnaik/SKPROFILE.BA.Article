# Gherkin Acceptance Criteria Cheatsheet for Business Analysts

**Author:** Suresh Kemnaik | Business Analysis & Agile Delivery  
**Standard:** Given-When-Then (GWT) Specification by Example  

---

## 1. The Gherkin Syntax Hierarchy
- **Feature:** High-level business capability being tested.
- **Scenario:** Specific business situation or test condition.
- **Given:** The initial context, state, or precondition.
- **When:** The specific event, action, or user behavior triggered.
- **Then:** The expected observable outcome or system reaction.
- **And / But:** Continuation of conditions or assertions.

---

## 2. Multi-Scenario Template for Enterprise Stories

### Scenario 1: Happy Path (Standard Success)
```gherkin
Scenario: Customer successfully submits claim with single document
  Given a policyholder is authenticated on the Customer Portal
  And the policyholder holds an active policy "POL-AUTO-8841"
  When the policyholder attaches a valid PDF receipt under 5MB
  And submits the claim with all mandatory incident fields populated
  Then the system should generate a unique claim ID matching format "CLM-[0-9]{8}"
  And the claim status should be set to "SUBMITTED"
  And a confirmation email should be dispatched within 10 seconds
```

### Scenario 2: Negative Path (Validation Rule Breach)
```gherkin
Scenario: System rejects submission when mandatory incident date is omitted
  Given a policyholder is on the Claim Submission form
  When the policyholder leaves "Incident Date" empty
  And clicks "Submit Claim"
  Then the system should not persist the claim
  And an inline error banner should appear stating "Incident Date is required"
  And focus should be shifted to the "Incident Date" input field
```

### Scenario 3: Boundary & Edge Case (Payload Limits)
```gherkin
Scenario: File upload rejected when exceeding maximum size threshold
  Given a policyholder is selecting supporting attachments
  When the user selects an attachment "crash_video.mp4" of size 12.4MB
  Then the upload modal should block file transfer immediately
  And a notification should state "File size exceeds 10MB limit. Please compress file."
  And no network request should be sent to the backend storage endpoint
```

### Scenario 4: Security & Authorization Boundary
```gherkin
Scenario: Unauthenticated user redirected to SSO challenge
  Given an unauthenticated visitor attempts to navigate directly to "/claims/submit"
  When the request is evaluated by the API Gateway
  Then the visitor should be redirected to "/login?redirect_uri=/claims/submit"
  And no claim submission data or cached tokens should be exposed
```

---

## 3. Top 5 Rules for Writing Clean Gherkin
1. **Focus on Business Intent, Not UI Implementation:** Say `When the customer confirms payment`, not `When the customer clicks the blue button with class .btn-submit-payment`.
2. **One State Change per Scenario:** Avoid cramming five separate actions into a single `When` clause.
3. **Ensure Determinism:** Every `Then` statement must be objectively verifiable (avoid words like "quickly", "accurately", or "user-friendly").
4. **Cover Negative Paths Early:** Write at least one negative and one boundary scenario for every happy path.
5. **Align with QA & Developers Before Sprint Kickoff:** Walk through the Gherkin scenarios during the Definition of Ready (DoR) session.

