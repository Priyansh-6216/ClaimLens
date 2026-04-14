-- 003_views.sql

CREATE VIEW claim_summary_view AS
SELECT
    c.id,
    c.claim_number,
    m.member_code,
    CONCAT(m.first_name, ' ', m.last_name) AS member_name,
    p.provider_name,
    c.claim_date,
    c.status,
    c.total_billed_amount,
    c.total_paid_amount,
    c.risk_score
FROM claims c
JOIN members m ON c.member_id = m.id
JOIN providers p ON c.provider_id = p.id;

CREATE MATERIALIZED VIEW monthly_claim_kpis AS
SELECT
    DATE_TRUNC('month', claim_date) AS month,
    COUNT(*) AS total_claims,
    SUM(total_billed_amount) AS total_billed,
    SUM(COALESCE(total_paid_amount, 0)) AS total_paid,
    AVG(risk_score) AS avg_risk_score
FROM claims
GROUP BY DATE_TRUNC('month', claim_date);

-- We would need a way to refresh this in production periodically.
-- REFRESH MATERIALIZED VIEW monthly_claim_kpis;
