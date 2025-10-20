-- Tabela de usuários
CREATE TABLE usuarios (
    id SERIAL PRIMARY KEY,
    nome VARCHAR(100) NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    telefone VARCHAR(20)
);

-- Tabela de tecnologias
CREATE TABLE tecnologias (
    id SERIAL PRIMARY KEY,
    nome VARCHAR(100) NOT NULL,
    usuario_id INT,
    FOREIGN KEY (usuario_id) REFERENCES usuarios(id)
);


INSERT INTO usuarios (nome, email, telefone) VALUES
('Lucas', 'lucas@email.com', '+55 11 91234-5678'),
('Ana', 'ana@email.com', '+55 21 98765-4321'),
('Jose', 'jose@email.com', '+55 21 99876-5432'),
('Paula', 'paula@email.com', '+55 21 98765-4321');

INSERT INTO tecnologias (nome, usuario_id) VALUES
('React', 1),
('Node.js', 1),
('Vue.js', 2),
('Angular', 3),
('Python', 4);


