-- 002_indexes.sql

CREATE INDEX idx_claims_member_id ON claims(member_id);
CREATE INDEX idx_claims_provider_id ON claims(provider_id);
CREATE INDEX idx_claims_status ON claims(status);
CREATE INDEX idx_claims_claim_date ON claims(claim_date);
CREATE INDEX idx_claims_received_date ON claims(received_date);
CREATE INDEX idx_claims_processed_date ON claims(processed_date);
CREATE INDEX idx_claims_denial_reason_id ON claims(denial_reason_id);
CREATE INDEX idx_claims_risk_score ON claims(risk_score);

CREATE INDEX idx_claims_status_claim_date ON claims(status, claim_date);
CREATE INDEX idx_claims_provider_status ON claims(provider_id, status);

CREATE INDEX idx_payments_claim_id ON payments(claim_id);

CREATE INDEX idx_claim_status_history_claim_id ON claim_status_history(claim_id);

CREATE INDEX idx_audit_logs_entity ON audit_logs(entity_name, entity_id);
