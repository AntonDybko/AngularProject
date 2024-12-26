-- changeset David.Rabko:1
CREATE INDEX refresh_tokens_users__fk ON refresh_tokens (user_id);
-- rollback DROP INDEX refresh_tokens_users__fk;

-- changeset Anton.Dybko:2
CREATE INDEX persons_full_name__fk ON persons USING gin ((name || ' ' || surname) gin_trgm_ops);
-- rollback DROP INDEX doctors_full_name__fk;
