-- Migration 002: Políticas RLS (Row Level Security)

-- Habilitar RLS em todas as tabelas
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE clubes ENABLE ROW LEVEL SECURITY;
ALTER TABLE eventos ENABLE ROW LEVEL SECURITY;
ALTER TABLE convidados ENABLE ROW LEVEL SECURITY;
ALTER TABLE convites ENABLE ROW LEVEL SECURITY;
ALTER TABLE check_ins ENABLE ROW LEVEL SECURITY;
ALTER TABLE sugestoes_convidados ENABLE ROW LEVEL SECURITY;
ALTER TABLE notificacoes ENABLE ROW LEVEL SECURITY;
ALTER TABLE auditoria ENABLE ROW LEVEL SECURITY;

-- Função segura para verificar admin (sem recursão)
CREATE OR REPLACE FUNCTION is_admin()
RETURNS boolean
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  v_role text;
BEGIN
  SELECT role INTO v_role FROM profiles WHERE id = auth.uid();
  RETURN v_role IN ('admin_global', 'admin');
EXCEPTION
  WHEN OTHERS THEN RETURN false;
END;
$$;

-- ============================================
-- profiles: leitura
-- ============================================
CREATE POLICY "Próprio perfil" ON profiles
  FOR SELECT USING (id = auth.uid());

CREATE POLICY "Admins veem todos os perfis" ON profiles
  FOR SELECT USING (is_admin());

-- ============================================
-- profiles: escrita (apenas admins)
-- ============================================
CREATE POLICY "Admins gerenciam perfis" ON profiles
  FOR ALL USING (is_admin());

CREATE POLICY "Próprio perfil pode atualizar campos seguros" ON profiles
  FOR UPDATE USING (id = auth.uid())
  WITH CHECK (
    id = auth.uid()
    AND (role IS NOT DISTINCT FROM (SELECT role FROM profiles WHERE id = auth.uid()))
    AND (clube_id IS NOT DISTINCT FROM (SELECT clube_id FROM profiles WHERE id = auth.uid()))
  );

-- ============================================
-- clubes
-- ============================================
CREATE POLICY "Todos veem clubes" ON clubes
  FOR SELECT USING (true);

CREATE POLICY "Admins gerenciam clubes" ON clubes
  FOR ALL USING (is_admin());

CREATE POLICY "Colaboradores veem clubes próprios" ON clubes
  FOR SELECT USING (
    EXISTS (SELECT 1 FROM profiles WHERE id = auth.uid() AND clube_id = clubes.id)
  );

-- ============================================
-- eventos: leitura pública apenas eventos gerais ativos
-- ============================================
CREATE POLICY "Todos veem eventos gerais ativos" ON eventos
  FOR SELECT USING (tipo = 'geral' AND status = 'ativo');

CREATE POLICY "Colaboradores veem eventos do clube" ON eventos
  FOR SELECT USING (
    EXISTS (SELECT 1 FROM profiles WHERE id = auth.uid() AND clube_id = eventos.clube_id)
  );

CREATE POLICY "Admins gerenciam eventos" ON eventos
  FOR ALL USING (is_admin());

-- ============================================
-- convidados: isolamento por clube
-- ============================================
CREATE POLICY "Colaboradores veem convidados do clube" ON convidados
  FOR SELECT USING (
    EXISTS (SELECT 1 FROM profiles WHERE id = auth.uid() AND clube_id = convidados.clube_id)
  );

CREATE POLICY "Admins gerenciam convidados" ON convidados
  FOR ALL USING (is_admin());

-- ============================================
-- convites
-- ============================================
CREATE POLICY "Ver convites do próprio evento/clube" ON convites
  FOR SELECT USING (
    EXISTS (
      SELECT 1 FROM eventos e
      JOIN profiles p ON p.clube_id = e.clube_id
      WHERE e.id = convites.evento_id AND p.id = auth.uid()
    )
  );

CREATE POLICY "Admins gerenciam convites" ON convites
  FOR ALL USING (is_admin());

-- ============================================
-- check_ins, sugestoes, notificacoes, auditoria
-- ============================================
CREATE POLICY "Admins veem check_ins" ON check_ins
  FOR SELECT USING (is_admin());

CREATE POLICY "Ver sugestões aprovadas" ON sugestoes_convidados
  FOR SELECT USING (status = 'aprovada');

CREATE POLICY "Autor vê próprias sugestões" ON sugestoes_convidados
  FOR SELECT USING (sugerido_por = auth.uid());

CREATE POLICY "Criar sugestões" ON sugestoes_convidados
  FOR INSERT WITH CHECK (sugerido_por = auth.uid());

CREATE POLICY "Usuário vê próprias notificações" ON notificacoes
  FOR SELECT USING (usuario_id = auth.uid());

CREATE POLICY "Usuário marca notificação como lida" ON notificacoes
  FOR UPDATE USING (usuario_id = auth.uid());

CREATE POLICY "Admins veem auditoria" ON auditoria
  FOR SELECT USING (is_admin());