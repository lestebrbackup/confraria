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

-- Profiles: usuários veem próprio perfil, admins veem todos
CREATE POLICY "Usuários veem próprio perfil" ON profiles
  FOR SELECT USING (auth.uid() = id);

CREATE POLICY "Admins veem todos os perfis" ON profiles
  FOR SELECT USING (
    EXISTS (SELECT 1 FROM profiles WHERE id = auth.uid() AND role IN ('admin_global', 'admin'))
  );

CREATE POLICY "Usuários editam próprio perfil" ON profiles
  FOR UPDATE USING (auth.uid() = id);

-- Clubes: todos veem, apenas admins/editores modificam
CREATE POLICY "Todos veem clubes" ON clubes FOR SELECT USING (true);

CREATE POLICY "Admins gerenciam clubes" ON clubes
  FOR ALL USING (
    EXISTS (SELECT 1 FROM profiles WHERE id = auth.uid() AND role IN ('admin_global', 'admin'))
  );

-- Eventos: todos veem eventos ativos, admins gerenciam
CREATE POLICY "Todos veem eventos ativos" ON eventos
  FOR SELECT USING (status = 'ativo');

CREATE POLICY "Admins gerenciam eventos" ON eventos
  FOR ALL USING (
    EXISTS (SELECT 1 FROM profiles WHERE id = auth.uid() AND role IN ('admin_global', 'admin'))
  );

-- Convidados: todos veem, admins/colaboradores gerenciam
CREATE POLICY "Todos veem convidados" ON convidados FOR SELECT USING (true);

CREATE POLICY "Admins e colaboradores gerenciam convidados" ON convidados
  FOR ALL USING (
    EXISTS (SELECT 1 FROM profiles WHERE id = auth.uid() AND role IN ('admin_global', 'admin', 'colaborador'))
  );

-- Convites: ver convites próprios ou eventos do próprio clube
CREATE POLICY "Ver convites vinculados ao próprio evento" ON convites
  FOR SELECT USING (
    EXISTS (
      SELECT 1 FROM eventos
      WHERE eventos.id = convites.evento_id
      AND (
        eventos.tipo = 'geral'
        OR EXISTS (
          SELECT 1 FROM profiles
          WHERE profiles.id = auth.uid()
          AND profiles.clube_id = eventos.clube_id
          AND profiles.role IN ('admin_global', 'admin')
        )
      )
    )
  );

CREATE POLICY "Gerenciar convites" ON convites
  FOR ALL USING (
    EXISTS (SELECT 1 FROM profiles WHERE id = auth.uid() AND role IN ('admin_global', 'admin'))
  );

-- Check-ins: apenas admins
CREATE POLICY "Admins gerenciam check-ins" ON check_ins
  FOR ALL USING (
    EXISTS (SELECT 1 FROM profiles WHERE id = auth.uid() AND role IN ('admin_global', 'admin'))
  );

-- Sugestões: todos veem sugestões aprovadas, apenas autor vê pendentes
CREATE POLICY "Ver sugestões aprovadas" ON sugestoes_convidados
  FOR SELECT USING (status = 'aprovada');

CREATE POLICY "Autor vê próprias sugestões" ON sugestoes_convidados
  FOR SELECT USING (sugerido_por = auth.uid());

CREATE POLICY "Criar sugestões" ON sugestoes_convidados
  FOR INSERT WITH CHECK (sugerido_por = auth.uid());

-- Notificações: usuário vê próprias
CREATE POLICY "Usuário vê próprias notificações" ON notificacoes
  FOR SELECT USING (usuario_id = auth.uid());

CREATE POLICY "Usuário marca notificação como lida" ON notificacoes
  FOR UPDATE USING (usuario_id = auth.uid());

-- Auditoria: apenas leitura para admins
CREATE POLICY "Admins veem auditoria" ON auditoria
  FOR SELECT USING (
    EXISTS (SELECT 1 FROM profiles WHERE id = auth.uid() AND role IN ('admin_global', 'admin'))
  );