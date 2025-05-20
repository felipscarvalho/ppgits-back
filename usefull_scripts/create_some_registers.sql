-- set search_path to base;

-- INSERT INTO modules (
--   id, name, alias, created_at, updated_at
-- ) VALUES (
--   1, 'Gestão de Funcionários', 'gestao_funcionarios', NOW(), NOW()
-- );

-- INSERT INTO addresses (
--   id, city, street, state, neighborhood, complement, postal_code, number, created_at, updated_at
-- ) VALUES (
--   1, 'São Paulo', 'Av. Paulista', 'SP', 'Bela Vista', 'Apto 101', '01311000', '1000', NOW(), NOW()
-- );

-- INSERT INTO addresses (
--   id, city, street, state, neighborhood, complement, postal_code, number, created_at, updated_at
-- ) VALUES (
--   2, 'Rio de Janeiro', 'Rua das Laranjeiras', 'RJ', 'Laranjeiras', 'Casa 2', '22240003', '250', NOW(), NOW()
-- );

-- INSERT INTO employers (
--   id, address_id, company_name, cnpj, cnes, cnae, created_at, updated_at
-- ) VALUES (
--   1, 2, 'Tech Solutions Ltda', '12.345.678/0001-99', '1234567', '6201501', NOW(), NOW()
-- );

-- insert into roles (module_id, name, cbo) values (1,'contratador','12656');

-- insert into users_roles (user_id, role_id) values (2,1);

-- insert into groups (module_id, name) values (1,'hr-department');

-- insert into groups_roles (group_id,role_id) values (1,1);

-- insert into menus (system_id, parent_menu_id, path, name, alias, icon, is_active, "order", is_hidden) values (1, 1, 'xxx', 'teste1', 'ggg', 'fff', true, 1, true);

-- insert into groups_menus (group_id, menu_id) values (1,1);

-- Testes de menus para um usuario -> Tem 4 tipos de menus (teste1, teste2, teste3, teste4) e o usuario no sistema tem acesso a teste2 e teste3

-- insert into modules (id, name, alias, created_at, updated_at) values (2, 'PCMSO', 'PCMSO', NOW(), NOW());
-- insert into modules (id, name, alias, created_at, updated_at) values (3, 'CAT', 'CAT', NOW(), NOW());
-- insert into modules (id, name, alias, created_at, updated_at) values (4, 'MANUTENCAO', 'MANUTENCAO', NOW(), NOW());
-- insert into modules (id, name, alias, created_at, updated_at) values (5, 'ESPORTES', 'ESPORTES', NOW(), NOW());

-- insert into modules (name, alias, created_at, updated_at) values ('PCMSO', 'PCMSO', NOW(), NOW())

-- insert into groups (module_id, name) values (1,'hr-department');

-- insert into menus (system_id, parent_menu_id, path, name, alias, icon, is_active, "order", is_hidden) values (1, 1, 'xxx', 'teste2', 'ggg', 'fff', true, 1, true);

-- insert into menus (system_id, parent_menu_id, path, name, alias, icon, is_active, "order", is_hidden) values (1, 1, 'xxx', 'teste3', 'ggg', 'fff', true, 1, true);

-- insert into menus (system_id, parent_menu_id, path, name, alias, icon, is_active, "order", is_hidden) values (1, 1, 'xxx', 'teste4', 'ggg', 'fff', true, 1, true);

