-- -- Crear tabla cursos
-- CREATE TABLE IF NOT EXISTS cursos (
--     id SERIAL PRIMARY KEY,
--     nombre VARCHAR(255) NOT NULL,
--     modalidad VARCHAR(20) CHECK (modalidad IN ('online', 'presencial')),
--     horas INTEGER CHECK (horas > 0),
--     created_at TIMESTAMP DEFAULT NOW(),
--     updated_at TIMESTAMP DEFAULT NOW()
-- );

-- -- Función para actualizar updated_at automáticamente
-- CREATE OR REPLACE FUNCTION update_updated_at_column()
-- RETURNS TRIGGER AS $$
-- BEGIN
--     NEW.updated_at = NOW();
--     RETURN NEW;
-- END;
-- $$ LANGUAGE plpgsql;

-- -- Trigger que se ejecuta ANTES de cada UPDATE
-- CREATE TRIGGER update_cursos_updated_at
--     BEFORE UPDATE ON cursos
--     FOR EACH ROW
--     EXECUTE FUNCTION update_updated_at_column();

-- -- Insertar datos de ejemplo
-- INSERT INTO cursos (nombre, modalidad, horas) VALUES
-- ('React Básico', 'online', 20),
-- ('JavaScript Avanzado', 'online', 30),
-- ('Diseño UX/UI', 'presencial', 25);