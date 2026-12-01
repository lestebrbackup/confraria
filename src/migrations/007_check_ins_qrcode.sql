-- Migration 007: Check-ins com QR Code

ALTER TABLE convites ADD COLUMN IF NOT EXISTS qr_code_hash TEXT;
CREATE INDEX IF NOT EXISTS idx_convites_qr_code_hash ON convites(qr_code_hash);

DROP TABLE IF EXISTS check_ins CASCADE;

CREATE TABLE check_ins (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  convite_id UUID NOT NULL REFERENCES convites(id) ON DELETE CASCADE,
  operador_id UUID NOT NULL REFERENCES profiles(id) ON DELETE SET NULL,
  qr_code_token TEXT NOT NULL,
  usado_em TIMESTAMPTZ DEFAULT NOW(),
  motivo TEXT,
  UNIQUE (convite_id)
);

CREATE INDEX IF NOT EXISTS idx_check_ins_convite_id ON check_ins(convite_id);
CREATE INDEX IF NOT EXISTS idx_check_ins_operador_id ON check_ins(operador_id);
CREATE INDEX IF NOT EXISTS idx_check_ins_usado_em ON check_ins(usado_em);

ALTER TABLE check_ins ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Ver check-ins do clube/evento" ON check_ins
  FOR SELECT USING (
    EXISTS (
      SELECT 1 FROM convites c
      JOIN eventos e ON e.id = c.evento_id
      JOIN profiles p ON p.clube_id = e.clube_id
      WHERE c.id = check_ins.convite_id AND p.id = auth.uid()
    )
    OR is_admin()
  );

CREATE POLICY "Criar check-in (operador autorizado)" ON check_ins
  FOR INSERT WITH CHECK (
    EXISTS (
      SELECT 1 FROM convites c
      JOIN eventos e ON e.id = c.evento_id
      JOIN profiles p ON p.clube_id = e.clube_id
      WHERE c.id = NEW.convite_id AND p.id = auth.uid()
    )
    OR is_admin()
  );

CREATE OR REPLACE FUNCTION registrar_check_in(
  p_convite_id UUID,
  p_operador_id UUID,
  p_qr_code_token TEXT
)
RETURNS TABLE (
  sucesso BOOLEAN,
  mensagem TEXT,
  check_in_id UUID
)
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  v_status TEXT;
  v_existente UUID;
BEGIN
  SELECT c.status INTO v_status
  FROM convites c WHERE c.id = p_convite_id;

  IF v_status IS NULL THEN
    RETURN QUERY SELECT false, 'Convite não encontrado', NULL;
  END IF;

  IF v_status != 'confirmado' THEN
    RETURN QUERY SELECT false, 'Convidado não confirmado', NULL;
  END IF;

  SELECT id INTO v_existente
  FROM check_ins
  WHERE convite_id = p_convite_id
  FOR UPDATE;

  IF v_existente IS NOT NULL THEN
    RETURN QUERY SELECT false, 'Já registrado', v_existente;
  END IF;

  INSERT INTO check_ins (convite_id, operador_id, qr_code_token)
  VALUES (p_convite_id, p_operador_id, p_qr_code_token)
  RETURNING id INTO v_existente;

  RETURN QUERY SELECT true, 'Presença registrada', v_existente;
END;
$$;

GRANT EXECUTE ON FUNCTION registrar_check_in(UUID, UUID, TEXT) TO authenticated;
-- Migration 007: Check-ins com QR Code

-- Adicionar coluna qr_code_hash em convites
ALTER TABLE convites ADD COLUMN IF NOT EXISTS qr_code_hash TEXT;
CREATE INDEX IF NOT EXISTS idx_convites_qr_code_hash ON convites(qr_code_hash);

-- Recriar tabela check_ins com restrição de duplicidade
DROP TABLE IF EXISTS check_ins CASCADE;
CREATE TABLE check_ins (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  convite_id UUID NOT NULL REFERENCES convites(id) ON DELETE CASCADE,
  operador_id UUID NOT NULL REFERENCES profiles(id) ON DELETE SET NULL,
  qr_code_token TEXT NOT NULL,
  usado_em TIMESTAMPTZ DEFAULT NOW(),
  motivo TEXT,
  UNIQUE (convite_id)
);
CREATE INDEX IF NOT EXISTS idx_check_ins_convite_id ON check_ins(convite_id);
CREATE INDEX IF NOT EXISTS idx_check_ins_operador_id ON check_ins(operador_id);
CREATE INDEX IF NOT EXISTS idx_check_ins_usado_em ON check_ins(usado_em);
ALTER TABLE check_ins ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Ver check-ins do clube/evento" ON check_ins
  FOR SELECT USING (
    EXISTS (
      SELECT 1 FROM convites c
      JOIN eventos e ON e.id = c.evento_id
      JOIN profiles p ON p.clube_id = e.clube_id
      WHERE c.id = check_ins.convite_id AND p.id = auth.uid()
    ) OR is_admin()
  );
CREATE POLICY "Criar check-in (operador autorizado)" ON check_ins
  FOR INSERT WITH CHECK (
    EXISTS (
      SELECT 1 FROM convites c
      JOIN eventos e ON e.id = c.evento_id
      JOIN profiles p ON p.clube_id = e.clube_id
      WHERE c.id = NEW.convite_id AND p.id = auth.uid()
    ) OR is_admin()
  );

-- Função de check-in transacional (evita corrida entre dois celulares)
CREATE OR REPLACE FUNCTION registrar_check_in(
  p_convite_id UUID,
  p_operador_id UUID,
  p_qr_code_token TEXT
)
RETURNS TABLE (
  sucesso BOOLEAN,
  mensagem TEXT,
  check_in_id UUID
)
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  v_status TEXT;
  v_existente UUID;
BEGIN
  -- Verificar se o convite existe e está confirmado
  SELECT c.status INTO v_status
  FROM convites c WHERE c.id = p_convite_id;

  IF v_status IS NULL THEN
    RETURN QUERY SELECT false, 'Convite não encontrado', NULL;
  END IF;

  IF v_status != 'confirmado' THEN
    RETURN QUERY SELECT false, 'Convidado não confirmado', NULL;
  END IF;

  -- Verificar se já existe check-in para este convite (travamento com SELECT FOR UPDATE)
  SELECT id INTO v_existente
  FROM check_ins
  WHERE convite_id = p_convite_id
  FOR UPDATE;

  IF v_existente IS NOT NULL THEN
    RETURN QUERY SELECT false, 'Já registrado', v_existente;
  END IF;

  -- Inserir o check-in
  INSERT INTO check_ins (convite_id, operador_id, qr_code_token)
  VALUES (p_convite_id, p_operador_id, p_qr_code_token)
  RETURNING id INTO v_existente;

  RETURN QUERY SELECT true, 'Presença registrada', v_existente;
END;
$$;

GRANT EXECUTE ON FUNCTION registrar_check_in(UUID, UUID, TEXT) TO authenticated;
-- Migration 007: Check-ins com QR Code

-- Adicionar coluna qr_code_hash em convites (hash do identificador aleatório)
ALTER TABLE convites ADD COLUMN IF NOT EXISTS qr_code_hash TEXT;

-- Índice para busca rápida por hash
CREATE INDEX IF NOT EXISTS idx_convites_qr_code_hash ON convites(qr_code_hash);

-- Recriar tabela check_ins com restrição de duplicidade
DROP TABLE IF EXISTS check_ins;

CREATE TABLE check_ins (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  convite_id UUID NOT NULL REFERENCES convites(id) ON DELETE CASCADE,
  operador_id UUID NOT NULL REFERENCES profiles(id) ON DELETE SET NULL,
  qr_code_token TEXT NOT NULL, -- hash armazenado para auditoria
  usado_em TIMESTAMPTZ DEFAULT NOW(),
  motivo TEXT,
  UNIQUE (convite_id) -- impede mais de uma presença ativa por convite
);

-- Índices
CREATE INDEX IF NOT EXISTS idx_check_ins_convite_id ON check_ins(convite_id);
CREATE INDEX IF NOT EXISTS idx_check_ins_operador_id ON check_ins(operador_id);
CREATE INDEX IF NOT EXISTS idx_check_ins_usado_em ON check_ins(usado_em);

-- Habilitar RLS
ALTER TABLE check_ins ENABLE ROW LEVEL SECURITY;

-- Políticas RLS
CREATE POLICY "Ver check-ins do clube/evento" ON check_ins
  FOR SELECT USING (
    EXISTS (
      SELECT 1 FROM convites c
      JOIN eventos e ON e.id = c.evento_id
      JOIN profiles p ON p.clube_id = e.clube_id
      WHERE c.id = check_ins.convite_id AND p.id = auth.uid()
    )
    OR is_admin()
  );

CREATE POLICY "Criar check-in (operador autorizado)" ON check_ins
  FOR INSERT WITH CHECK (
    EXISTS (
      SELECT 1 FROM convites c
      JOIN eventos e ON e.id = c.evento_id
      JOIN profiles p ON p.clube_id = e.clube_id
      WHERE c.id = NEW.convite_id AND p.id = auth.uid()
    )
    OR is_admin()
  );

CREATE POLICY "Reverter check-in (apenas admin)" ON check_ins
  FOR UPDATE USING (is_admin());

CREATE POLICY "Reverter check-in (apenas admin)" ON check_ins
  FOR DELETE USING (is_admin());

-- Função de check-in transacional (evita corrida entre dois celulares)
CREATE OR REPLACE FUNCTION registrar_check_in(
  p_convite_id UUID,
  p_operador_id UUID,
  p_qr_code_token TEXT
)
RETURNS TABLE (
  sucesso BOOLEAN,
  mensagem TEXT,
  check_in_id UUID
)
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  v_status TEXT;
  v_evento_id UUID;
  v_existente UUID;
BEGIN
  -- Verificar se o convite existe e está confirmado
  SELECT c.status, c.evento_id INTO v_status, v_evento_id
  FROM convites c WHERE c.id = p_convite_id;

  IF v_status IS NULL THEN
    RETURN QUERY SELECT false, 'Convite não encontrado', NULL;
  END IF;

  IF v_status != 'confirmado' THEN
    RETURN QUERY SELECT false, 'Convidado não confirmado', NULL;
  END IF;

  -- Verificar se já existe check-in para este convite (travamento com SELECT FOR UPDATE)
  SELECT id INTO v_existente
  FROM check_ins
  WHERE convite_id = p_convite_id
  FOR UPDATE;

  IF v_existente IS NOT NULL THEN
    RETURN QUERY SELECT false, 'Já registrado', v_existente;
  END IF;

  -- Inserir o check-in
  INSERT INTO check_ins (convite_id, operador_id, qr_code_token)
  VALUES (p_convite_id, p_operador_id, p_qr_code_token)
  RETURNING id INTO v_existente;

  RETURN QUERY SELECT true, 'Presença registrada', v_existente;
END;
$$;

-- Permitir execução da função por operadores autenticados
GRANT EXECUTE ON FUNCTION registrar_check_in(UUID, UUID, TEXT) TO authenticated;