-- Migration 006: Cadastro inicial dos 13 clubes de Niterói
-- O criador (criado_por) será o admin_global existente

DO $$
DECLARE
  admin_id UUID;
BEGIN
  SELECT id INTO admin_id FROM profiles WHERE role = 'admin_global' LIMIT 1;
  IF admin_id IS NULL THEN
    SELECT id INTO admin_id FROM profiles WHERE role = 'admin' LIMIT 1;
  END IF;

  -- 1. Country Club de Niterói
  INSERT INTO clubes (nome, endereco, contato, criado_por)
  VALUES ('Country Club de Niterói', 'Rua Chile, 135 - Pendotiba, Niterói - RJ', 'country@countryniteroi.com.br', admin_id)
  ON CONFLICT DO NOTHING;

  -- 2. Club Español de Niterói
  INSERT INTO clubes (nome, endereco, contato, criado_por)
  VALUES ('Club Español de Niterói', 'Praça de Espanha, 13 - Itaipu, Niterói - RJ, CEP 24355-050', 'secretaria@clubespanol.com.br', admin_id)
  ON CONFLICT DO NOTHING;

  -- 3. AABB Niterói
  INSERT INTO clubes (nome, endereco, contato, criado_por)
  VALUES ('AABB Niterói', 'Rua Hélio da Silva Carneiro, 78 - São Francisco, Niterói - RJ, CEP 24360-540', 'aabbnit@aabbnit.com.br', admin_id)
  ON CONFLICT DO NOTHING;

  -- 4. Clube Central de Icaraí
  INSERT INTO clubes (nome, endereco, contato, criado_por)
  VALUES ('Clube Central de Icaraí', 'Praia de Icaraí, 335 - Icaraí, Niterói - RJ', 'gerencia@clubecentral.com.br', admin_id)
  ON CONFLICT DO NOTHING;

  -- 5. Humaitá Atlético Clube
  INSERT INTO clubes (nome, endereco, contato, criado_por)
  VALUES ('Humaitá Atlético Clube', 'Rua Guimarães Júnior, 20 - Barreto, Niterói - RJ, CEP 24110-305', 'humaita.ac.fm@gmail.com', admin_id)
  ON CONFLICT DO NOTHING;

  -- 6. Fonseca Atlético Clube
  INSERT INTO clubes (nome, endereco, contato, criado_por)
  VALUES ('Fonseca Atlético Clube', 'Alameda São Boaventura, 1042 - Fonseca, Niterói - RJ', NULL, admin_id)
  ON CONFLICT DO NOTHING;

  -- 7. Iate Clube Brasileiro
  INSERT INTO clubes (nome, endereco, contato, criado_por)
  VALUES ('Iate Clube Brasileiro', 'Estrada Leopoldo Fróes, 400 - São Francisco, Niterói - RJ', 'secretaria@icb.org.br', admin_id)
  ON CONFLICT DO NOTHING;

  -- 8. Clube Naval Charitas
  INSERT INTO clubes (nome, endereco, contato, criado_por)
  VALUES ('Clube Naval Charitas', 'Av. Carlos Ermelindo Marins, 3100 - Jurujuba, Niterói - RJ, CEP 24370-195', 'cas@cncharitas.org.br', admin_id)
  ON CONFLICT DO NOTHING;

  -- 9. Rio Cricket Associação Atlética
  INSERT INTO clubes (nome, endereco, contato, criado_por)
  VALUES ('Rio Cricket Associação Atlética', 'Rua Fagundes Varela, 637 - Ingá, Niterói - RJ, CEP 24210-520', 'riocricket@riocricket.com.br', admin_id)
  ON CONFLICT DO NOTHING;

  -- 10. Rio Yacht Club – Sailing
  INSERT INTO clubes (nome, endereco, contato, criado_por)
  VALUES ('Rio Yacht Club – Sailing', 'Estrada Leopoldo Fróes, 418 - São Francisco, Niterói - RJ, CEP 24360-005', 'rycsailing418@gmail.com', admin_id)
  ON CONFLICT DO NOTHING;

  -- 11. Grupo de Regatas Gragoatá
  INSERT INTO clubes (nome, endereco, contato, criado_por)
  VALUES ('Grupo de Regatas Gragoatá', 'Rua Coronel Tamarindo, 69 - Gragoatá, Niterói - RJ', NULL, admin_id)
  ON CONFLICT DO NOTHING;

  -- 12. Canto do Rio Foot-Ball Club
  INSERT INTO clubes (nome, endereco, contato, criado_por)
  VALUES ('Canto do Rio Foot-Ball Club', 'Rua Visconde do Rio Branco, 701 - Centro, Niterói - RJ, CEP 24020-005', 'secretaria@cantodoriofc.com.br', admin_id)
  ON CONFLICT DO NOTHING;

  -- 13. Jurujuba Iate Clube
  INSERT INTO clubes (nome, endereco, contato, criado_por)
  VALUES ('Jurujuba Iate Clube', 'Rua Lauro Sodré, s/n - Jurujuba, Niterói - RJ, CEP 24370-195', 'jicclube@gmail.com', admin_id)
  ON CONFLICT DO NOTHING;

END $$;