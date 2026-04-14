-- 005_seed.sql

-- Insert Roles
INSERT INTO roles (name) VALUES ('ADMIN'), ('MANAGER'), ('ANALYST');

-- Insert Users
-- password123 -> $2a$10$wYMDM5w/Y9mF4yA08x9z4O8T4tS8c9L7J/k9yXqWq.y8yS.d.i9o2 (A mock bcrypt hash, we should generate one later)
-- Note: It's important to have valid bcrypt hashes if Spring Security expects it. 
INSERT INTO users (first_name, last_name, email, password_hash, role_id)
VALUES 
('Admin', 'User', 'admin@claimlens.com', '$2a$10$xyz', 1),
('Analyst', 'User', 'analyst@claimlens.com', '$2a$10$xyz', 3);

-- Insert Denial Reasons
INSERT INTO denial_reasons (denial_code, denial_description, category)
VALUES 
('D01', 'Not Covered By Plan', 'Coverage'),
('D02', 'Provider Out of Network', 'Network'),
('D03', 'Duplicate Claim', 'Validation');

-- Insert Plans
INSERT INTO plans (plan_code, plan_name, plan_type, coverage_start_date, coverage_end_date)
VALUES 
('P01', 'Gold Plan', 'PPO', '2023-01-01', '2025-12-31'),
('P02', 'Silver Plan', 'HMO', '2023-01-01', '2025-12-31');

-- Insert Members
INSERT INTO members (member_code, first_name, last_name, dob, gender, plan_id, city, state)
VALUES 
('M001', 'John', 'Doe', '1980-05-15', 'Male', 1, 'Chicago', 'IL'),
('M002', 'Jane', 'Smith', '1992-08-22', 'Female', 2, 'Springfield', 'IL');

-- Insert Providers
INSERT INTO providers (provider_code, provider_name, specialty, city, state)
VALUES 
('PR001', 'Dr. Adams', 'Cardiology', 'Chicago', 'IL'),
('PR002', 'City Hospital', 'General', 'Chicago', 'IL');

-- Insert Claims
INSERT INTO claims (claim_number, member_id, provider_id, claim_date, received_date, total_billed_amount, status, risk_score)
VALUES 
('CLM1001', 1, 1, '2024-03-01', '2024-03-05', 1500.00, 'APPROVED', 5.0),
('CLM1002', 2, 2, '2024-03-02', '2024-03-06', 450.00, 'DENIED', 95.0);

-- Insert Claim Lines
INSERT INTO claim_lines (claim_id, line_number, service_code, service_date, billed_amount, line_status)
VALUES 
(1, 1, '99214', '2024-03-01', 1500.00, 'APPROVED'),
(2, 1, '99215', '2024-03-02', 450.00, 'DENIED');

-- Insert Claim Status History
INSERT INTO claim_status_history (claim_id, old_status, new_status, change_reason)
VALUES 
(1, 'RECEIVED', 'APPROVED', 'Auto-approved by system'),
(2, 'RECEIVED', 'DENIED', 'Invalid service code combinaton');

-- Refresh materialized view
REFRESH MATERIALIZED VIEW monthly_claim_kpis;
