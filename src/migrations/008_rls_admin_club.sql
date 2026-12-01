-- Migration 008: Corrigir políticas RLS para admin por clube

-- Reescrever políticas de eventos: admin só gerencia eventos do próprio clube
DROP POLICY IF EXISTS "Admins gerenciam eventos" ON eventos;
CREATE POLICY "Admins gerenciam eventos do próprio clube" ON eventos
  FOR ALL USING (
    is_admin() AND EXISTS (
      SELECT 1 FROM profiles WHERE id = auth.uid() AND clube_id = eventos.clube_id
    )
  );

-- Reescrever políticas de convidados: admin só gerencia convidados do próprio clube
DROP POLICY IF EXISTS "Admins gerenciam convidados" ON convidados;
CREATE POLICY "Admins gerenciam convidados do próprio clube" ON convidados
  FOR ALL USING (
    is_admin() AND EXISTS (
      SELECT 1 FROM profiles WHERE id = auth.uid() AND clube_id = convidados.clube_id
    )
  );

-- Reescrever políticas de convites: admin só gerencia convites do próprio clube
DROP POLICY IF EXISTS "Admins gerenciam convites" ON convites;
CREATE POLICY "Admins gerenciam convites do próprio clube" ON convites
  FOR ALL USING (
    is_admin() AND EXISTS (
      SELECT 1 FROM eventos e JOIN profiles p ON p.clube_id = e.clube_id
      WHERE e.id = convites.evento_id AND p.id = auth.uid()
    )
  );

-- Reescrever políticas de clubes: admin pode editar clubes onde é responsável
DROP POLICY IF EXISTS "Admins gerenciam clubes" ON clubes;
CREATE POLICY "Admins gerenciam clubes onde é responsável" ON clubes
  FOR ALL USING (
    is_admin() OR EXISTS (
      SELECT 1 FROM club_responsibles cr
      WHERE cr.clube_id = clubes.id AND cr.profile_id = auth.uid()
    )
  );

-- Reescrever políticas de check_ins: admin só vê check-ins do próprio clube
DROP POLICY IF EXISTS "Ver check-ins do clube/evento" ON check_ins;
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

-- Reescrever políticas de notificações: admin só vê notificações do próprio clube
DROP POLICY IF EXISTS "Admins veem notificações" ON notificacoes;
CREATE POLICY "Admins veem notificações do próprio clube" ON notificacoes
  FOR SELECT USING (
    is_admin() AND EXISTS (
      SELECT 1 FROM profiles p WHERE p.id = auth.uid() AND p.clube_id = (
        SELECT clube_id FROM profiles WHERE id = notificacoes.usuario_id
      )
    )
  );

-- Reescrever políticas de auditoria: admin só vê auditoria do próprio clube
DROP POLICY IF EXISTS "Admins veem auditoria" ON auditoria;
CREATE POLICY "Admins veem auditoria do próprio clube" ON auditoria
  FOR SELECT USING (
    is_admin() AND EXISTS (
      SELECT 1 FROM profiles WHERE id = auth.uid() AND clube_id = (
        SELECT clube_id FROM profiles WHERE id = auditoria.usuario_id
      )
    )
  );