INSERT INTO modules (
  id, name, alias, created_at, updated_at
) VALUES (
  1, 'Gestão de Funcionários', 'gestao_funcionarios', NOW(), NOW()
);

INSERT INTO addresses (
  id, city, street, state, neighborhood, complement, postal_code, number, created_at, updated_at
) VALUES (
  1, 'São Paulo', 'Av. Paulista', 'SP', 'Bela Vista', 'Apto 101', '01311000', '1000', NOW(), NOW()
);

INSERT INTO addresses (
  id, city, street, state, neighborhood, complement, postal_code, number, created_at, updated_at
) VALUES (
  2, 'Rio de Janeiro', 'Rua das Laranjeiras', 'RJ', 'Laranjeiras', 'Casa 2', '22240003', '250', NOW(), NOW()
);

INSERT INTO employers (
  id, address_id, company_name, cnpj, cnes, cnae, created_at, updated_at
) VALUES (
  1, 2, 'Tech Solutions Ltda', '12.345.678/0001-99', '1234567', '6201501', NOW(), NOW()
);


