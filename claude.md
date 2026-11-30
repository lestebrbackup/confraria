# Confraria ACN — Instruções para desenvolvimento

## Objetivo
Criar plataforma web responsiva e mobile-first para gestão de confrarias, clubes, eventos e convidados, substituindo listas em papel. Domínio planejado: https://confrariabr.vercel.app/ (deploy ainda não confirmado).

## Stack e ambiente
- Desenvolvimento: VS Code, repositório Git/GitHub existente, Vercel.
- Frontend: React + TypeScript. Preferir Vite se o repositório estiver vazio; verificar estrutura antes de inicializar.
- Backend: Supabase (PostgreSQL, Auth, Storage, RLS e Edge Functions quando necessárias).
- Não sobrescrever arquivos existentes sem inspecionar o repositório e confirmar impacto.
- Não usar dados mockados, autenticação simulada ou registros fictícios. Implementar fluxos reais e estados vazios apropriados.
- Segredos apenas em `.env.local` ignorado pelo Git; fornecer `.env.example` sem valores. Nunca expor service_role no frontend. Produção: variáveis de ambiente na Vercel.
- Criar administrador geral inicial com script seguro executado no servidor, lendo `INITIAL_ADMIN_EMAIL`, `INITIAL_ADMIN_NAME` e `INITIAL_ADMIN_PASSWORD` de ambiente local; não registrar credenciais em logs; retirar variáveis após bootstrap.
- Versionar esquema por migrations SQL, com RLS e testes de permissões.

## Identidade visual
- Marca: Confraria ACN. Preservar o logotipo original fornecido pelo cliente, sem redesenho; centralizar via CSS. Solicitar o arquivo original para inclusão no repositório.
- Paleta de referência: creme, azul-marinho e dourado; extrair valores finais do logotipo original quando disponível.
- Neumorfismo sofisticado, legível, contraste acessível, sombras suaves, cards arredondados, animações discretas.
- Temas claro e escuro selecionáveis e persistidos por usuário.
- Desktop: menu lateral recolhível, pesquisa global (Ctrl+K), topo com avatar e notificações.
- Mobile: experiência de aplicativo, barra de navegação inferior (Início, Eventos, Convidados, Notificações, Mais), alvos de toque confortáveis, ações conforme permissão. Não apenas encolher o menu desktop.
- Foto de perfil de usuários no Supabase Storage; banners dos eventos e logos de clubes.

## Organização e permissões
- Arquitetura multiclubes, com eventos gerais da Confraria e eventos privados de clubes.
- Três perfis: administrador geral (gestão total), administrador (gestão dos clubes/eventos autorizados e colaboradores), colaborador (adicionar convidados somente nos eventos autorizados).
- Permissões por clube e por evento, aplicadas tanto na UI quanto no banco com RLS. Não confiar em verificações somente no frontend.
- Cadastro de clubes: nome, logotipo, endereço, contatos e responsáveis. Convidados podem estar vinculados a clube ou não.
- Usuários autorizados podem criar eventos conforme seu perfil; colaborador não cria eventos por padrão.

## Eventos
- Cadastro: nome, descrição, data, horário, fuso horário, endereço, capacidade máxima, banner, clube anfitrião e tipo (geral/privado).
- Primeira versão apenas eventos gratuitos; deixar estrutura extensível para pagamentos futuros, sem implementar pagamentos agora.
- Eventos gerais usam obrigatoriamente a marca Confraria; eventos privados permitem escolher marca do clube ou Confraria. Sempre mostrar local, anfitrião, data e horário sem ambiguidades.
- Pré-visualização do convite antes do envio.

## Convidados e convites
- Cadastro de convidados: nome, telefone/celular, e-mail e clube opcional. Deduplicação com critérios claros e possibilidade de revisão administrativa.
- Associar convidados a eventos; registrar quem cadastrou, alterou e convidou.
- Enviar convite individual por e-mail com token aleatório seguro e armazenado apenas como hash. O link permite confirmar ou recusar sem login.
- O link de resposta é de uso único: ao confirmar ou recusar, invalidar imediatamente. Se não houver resposta, expira no início do dia seguinte ao evento, no fuso horário configurado para o evento. O histórico permanece para auditoria.
- Após confirmação, disponibilizar QR Code de check-in separado do link de resposta, também individual e de uso único; validar no servidor e registrar horário/operador do check-in. Definir política de expiração do QR Code em conjunto com o horário de encerramento do evento antes de implementar.
- Evitar exposição de dados pessoais em links públicos.

## Sugestões de convidados
- Convidado pode sugerir outra pessoa por formulário: nome, celular, e-mail e grau de amizade/relacionamento.
- A sugestão não equivale a convite enviado. Notificar administradores autorizados, que aprovam ou rejeitam.
- Após aprovação, criar vínculo com o evento e enviar convite apenas se houver vaga; caso contrário, colocar em espera.

## Capacidade e lista de espera
- Capacidade máxima por evento.
- Ao atingir o limite, novas pessoas entram na lista de espera e não recebem e-mail de convite.
- Ordem padrão de cadastro, com reordenação manual por administradores e auditoria da alteração.
- Quando um convidado recusa, liberar a vaga e enviar convite automaticamente ao próximo da fila, com notificação administrativa e trilha de auditoria.
- Implementar movimentações de vagas de forma transacional/atômica, prevenindo convites simultâneos além da capacidade. Antes de codificar, esclarecer regras para convites expirados, cancelamentos, ausências de resposta e reservas pendentes.

## Notificações e auditoria
- Central de notificações com sino e contador de não lidas; notificações para sugestões, aprovações, recusas, liberação de vagas e outras ações relevantes.
- Registrar inclusões, edições, exclusões, mudanças de prioridade, decisões, envios e respostas de convite e check-ins com autor, data/hora, entidade afetada e diferenças antes/depois quando cabíveis.
- Auditoria imutável na aplicação, inclusive para administrador geral. Proteger logs com RLS, minimização de dados sensíveis e retenção definida.
- Preferir exclusão lógica para dados relevantes ao histórico.

## Dashboard e relatórios
- Indicadores por evento e clube: convidados, convites pendentes, confirmados, recusados, espera e presenças efetivas.
- Relatórios filtráveis por clube, evento e período, respeitando escopo de acesso.

## Qualidade, segurança e fluxo de trabalho
- Primeiro inspecionar estrutura existente, scripts, dependências e integrações já configuradas. Propor plano incremental antes de grandes mudanças.
- TypeScript estrito, componentes reutilizáveis, validação de entradas, tratamento de erros, estados de carregamento/vazios e acessibilidade.
- Operações sensíveis (aprovação, convites, check-in, fila) devem ser validadas no servidor.
- Respeitar LGPD: finalidade, consentimento/base legal apropriada, proteção de dados pessoais e mecanismos de atendimento de solicitações.
- Testar políticas RLS, isolamento entre clubes, permissões, token de uso único, expiração e concorrência da fila.
- Antes de cada implementação, explicar arquivos alterados, migrations necessárias, comandos de execução e testes.

## Pontos pendentes de confirmação
- Arquivo definitivo do logotipo e cores exatas.
- Serviço de envio de e-mails e domínio/remetente autenticado.
- Regras de ocupação da capacidade (convite enviado versus presença confirmada), expiração de convites não respondidos e reoferta de vagas.
- Horários de início/fim do check-in, fuso e prazo do QR Code.
- Política de acesso a cadastro global de convidados entre clubes, retenção de dados e consentimentos.
