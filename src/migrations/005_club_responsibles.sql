-- Migration 005: Responsáveis por clube (1 ou mais por clube)

-- Tabela de responsáveis por clube
CREATE TABLE IF NOT EXISTS club_responsibles (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  clube_id UUID NOT NULL REFERENCES clubes(id) ON DELETE CASCADE,
  profile_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE (clube_id, profile_id)
);

-- Índices
CREATE INDEX IF NOT EXISTS idx_club_responsibles_clube_id ON club_responsibles(clube_id);
CREATE INDEX IF NOT EXISTS idx_club_responsibles_profile_id ON club_responsibles(profile_id);

-- Habilitar RLS
ALTER TABLE club_responsibles ENABLE ROW LEVEL SECURITY;

-- Políticas RLS
CREATE POLICY "Ver responsáveis do clube" ON club_responsibles
  FOR SELECT USING (
    EXISTS (SELECT 1 FROM profiles WHERE id = auth.uid() AND clube_id = club_responsibles.clube_id)
    OR is_admin()
  );

CREATE POLICY "Admins gerenciam responsáveis" ON club_responsibles
  FOR ALL USING (is_admin());

CREATE POLICY "Responsável pode ver próprio registro" ON club_responsibles
  FOR SELECT USING (profile_id = auth.uid());

-- Trigger: ao criar um clube, o criador vira responsável automaticamente
CREATE OR REPLACE FUNCTION add_creator_as_responsible()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  INSERT INTO club_responsibles (clube_id, profile_id)
  VALUES (NEW.id, NEW.criado_por)
  ON CONFLICT (clube_id, profile_id) DO NOTHING;
  RETURN NEW;
END;
$$;

CREATE TRIGGER on_club_created
  AFTER INSERT ON clubes
  FOR EACH ROW
  EXECUTE FUNCTION add_creator_as_responsible();