-- 004_triggers.sql
-- Audit Trigger

CREATE OR REPLACE FUNCTION log_claim_updates()
RETURNS TRIGGER AS $$
BEGIN
    INSERT INTO audit_logs (
        entity_name,
        entity_id,
        action_type,
        old_value,
        new_value,
        changed_by,
        changed_at
    )
    VALUES (
        'claims',
        OLD.id,
        'UPDATE',
        to_jsonb(OLD),
        to_jsonb(NEW),
        -- Assuming the application populates NEW.created_by with the person executing the action.
        -- Otherwise, this could be null or another standard placeholder depending on the context.
        NEW.created_by, 
        CURRENT_TIMESTAMP
    );

    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER trg_claim_updates
AFTER UPDATE ON claims
FOR EACH ROW
EXECUTE FUNCTION log_claim_updates();
