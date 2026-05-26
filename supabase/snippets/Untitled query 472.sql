-- -- 1. Crear la tabla cursos (si no existe)
-- CREATE TABLE IF NOT EXISTS cursos (
--     id SERIAL PRIMARY KEY,
--     nombre VARCHAR(255) NOT NULL,
--     modalidad VARCHAR(20) CHECK (modalidad IN ('online', 'presencial')),
--     horas INTEGER CHECK (horas > 0),
--     created_at TIMESTAMP DEFAULT NOW(),
--     updated_at TIMESTAMP DEFAULT NOW()
-- );

-- -- 2. Función para actualizar updated_at
-- CREATE OR REPLACE FUNCTION set_updated_at()
-- RETURNS TRIGGER AS $$
-- BEGIN
--     NEW.updated_at = NOW();
--     RETURN NEW;
-- END;
-- $$ LANGUAGE plpgsql;

-- -- 3. Trigger que ejecuta la función antes de UPDATE
-- DROP TRIGGER IF EXISTS trigger_set_updated_at ON cursos;
-- CREATE TRIGGER trigger_set_updated_at
--     BEFORE UPDATE ON cursos
--     FOR EACH ROW
--     EXECUTE FUNCTION set_updated_at();

-- 4. Crear políticas de seguridad (Row Level Security) para desarrollo
-- ALTER TABLE cursos ENABLE ROW LEVEL SECURITY;

-- Permitir todas las operaciones (solo para desarrollo)
-- CREATE POLICY "Permitir todo" ON cursos
--     USING (true)
--     WITH CHECK (true);