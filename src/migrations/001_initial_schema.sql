-- Migration 001: Schema inicial da Confraria ACN
-- Habilitar extensões
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Tabela de perfis de usuários
CREATE TABLE profiles (
  id UUID REFERENCES auth.users(id) PRIMARY KEY,
  email TEXT NOT NULL,
  nome TEXT NOT NULL,
  role TEXT NOT NULL DEFAULT 'colaborador' CHECK (role IN ('admin_global', 'admin', 'colaborador')),
  clube_id UUID,
  avatar_url TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Tabela de clubes
CREATE TABLE clubes (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  nome TEXT NOT NULL,
  logo_url TEXT,
  endereco TEXT,
  contato TEXT,
  criado_por UUID REFERENCES profiles(id),
  criado_em TIMESTAMPTZ DEFAULT NOW(),
  atualizado_em TIMESTAMPTZ DEFAULT NOW()
);

-- Tabela de eventos
CREATE TABLE eventos (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  nome TEXT NOT NULL,
  descricao TEXT,
  data DATE NOT NULL,
  horario TIME NOT NULL,
  fuso_horario TEXT DEFAULT 'America/Sao_Paulo',
  endereco TEXT,
  capacidade_maxima INTEGER DEFAULT 100,
  banner_url TEXT,
  clube_id UUID REFERENCES clubes(id),
  tipo TEXT NOT NULL DEFAULT 'geral' CHECK (tipo IN ('geral', 'privado')),
  status TEXT NOT NULL DEFAULT 'ativo' CHECK (status IN ('ativo', 'encerrado', 'cancelado')),
  criado_por UUID REFERENCES profiles(id),
  criado_em TIMESTAMPTZ DEFAULT NOW(),
  atualizado_em TIMESTAMPTZ DEFAULT NOW()
);

-- Tabela de convidados
CREATE TABLE convidados (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  nome TEXT NOT NULL,
  telefone TEXT,
  email TEXT,
  clube_id UUID REFERENCES clubes(id),
  criado_por UUID REFERENCES profiles(id),
  criado_em TIMESTAMPTZ DEFAULT NOW(),
  atualizado_em TIMESTAMPTZ DEFAULT NOW()
);

-- Tabela de convites
CREATE TABLE convites (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  evento_id UUID REFERENCES eventos(id) ON DELETE CASCADE,
  convidado_id UUID REFERENCES convidados(id) ON DELETE CASCADE,
  token TEXT UNIQUE NOT NULL,
  status TEXT NOT NULL DEFAULT 'pendente' CHECK (status IN ('pendente', 'confirmado', 'recusado', 'expirado')),
  resposta_em TIMESTAMPTZ,
  enviado_por UUID REFERENCES profiles(id),
  enviado_em TIMESTAMPTZ DEFAULT NOW(),
  expira_em TIMESTAMPTZ NOT NULL
);

-- Tabela de check-ins
CREATE TABLE check_ins (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  convite_id UUID REFERENCES convites(id) ON DELETE CASCADE,
  qr_code_token TEXT UNIQUE NOT NULL,
  usado_em TIMESTAMPTZ,
  operador_id UUID REFERENCES profiles(id),
  criado_em TIMESTAMPTZ DEFAULT NOW()
);

-- Tabela de sugestões de convidados
CREATE TABLE sugestoes_convidados (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  evento_id UUID REFERENCES eventos(id) ON DELETE CASCADE,
  nome_sugerido TEXT NOT NULL,
  celular TEXT,
  email TEXT,
  grau_relacionamento TEXT,
  status TEXT NOT NULL DEFAULT 'pendente' CHECK (status IN ('pendente', 'aprovada', 'rejeitada')),
  sugerido_por UUID REFERENCES profiles(id),
  analisado_por UUID REFERENCES profiles(id),
  analisado_em TIMESTAMPTZ,
  criado_em TIMESTAMPTZ DEFAULT NOW()
);

-- Tabela de notificações
CREATE TABLE notificacoes (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  usuario_id UUID REFERENCES profiles(id) ON DELETE CASCADE,
  tipo TEXT NOT NULL,
  titulo TEXT NOT NULL,
  mensagem TEXT NOT NULL,
  lida BOOLEAN DEFAULT FALSE,
  criado_em TIMESTAMPTZ DEFAULT NOW()
);

-- Tabela de auditoria
CREATE TABLE auditoria (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  entidade TEXT NOT NULL,
  entidade_id UUID NOT NULL,
  acao TEXT NOT NULL,
  antes JSONB,
  depois JSONB,
  usuario_id UUID REFERENCES profiles(id),
  criado_em TIMESTAMPTZ DEFAULT NOW()
);

-- Chaves estrangeiras
ALTER TABLE profiles ADD CONSTRAINT fk_profiles_clube FOREIGN KEY (clube_id) REFERENCES clubes(id);
ALTER TABLE eventos ADD CONSTRAINT fk_eventos_clube FOREIGN KEY (clube_id) REFERENCES clubes(id);
ALTER TABLE convidados ADD CONSTRAINT fk_convidados_clube FOREIGN KEY (clube_id) REFERENCES clubes(id);
ALTER TABLE convites ADD CONSTRAINT fk_convites_enviado_por FOREIGN KEY (enviado_por) REFERENCES profiles(id);
ALTER TABLE check_ins ADD CONSTRAINT fk_checkins_operador FOREIGN KEY (operador_id) REFERENCES profiles(id);
ALTER TABLE sugestoes_convidados ADD CONSTRAINT fk_sugestoes_evento FOREIGN KEY (evento_id) REFERENCES eventos(id);
ALTER TABLE sugestoes_convidados ADD CONSTRAINT fk_sugestoes_sugerido_por FOREIGN KEY (sugerido_por) REFERENCES profiles(id);
ALTER TABLE sugestoes_convidados ADD CONSTRAINT fk_sugestoes_analisado_por FOREIGN KEY (analisado_por) REFERENCES profiles(id);
ALTER TABLE notificacoes ADD CONSTRAINT fk_notificacoes_usuario FOREIGN KEY (usuario_id) REFERENCES profiles(id);
ALTER TABLE auditoria ADD CONSTRAINT fk_auditoria_usuario FOREIGN KEY (usuario_id) REFERENCES profiles(id);

-- Índices para performance
CREATE INDEX idx_eventos_clube_id ON eventos(clube_id);
CREATE INDEX idx_eventos_tipo ON eventos(tipo);
CREATE INDEX idx_convites_evento_id ON convites(evento_id);
CREATE INDEX idx_convites_token ON convites(token);
CREATE INDEX idx_convites_status ON convites(status);
CREATE INDEX idx_checkins_convite_id ON check_ins(convite_id);
CREATE INDEX idx_notificacoes_usuario_id ON notificacoes(usuario_id);
CREATE INDEX idx_notificacoes_lida ON notificacoes(lida);
CREATE INDEX idx_auditoria_entidade ON auditoria(entidade, entidade_id);