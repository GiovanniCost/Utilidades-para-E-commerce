# Utilidades-para-E-commerce

🔐 Backend E-commerce Utils - Gerador de QR Code, Senhas e Links

Backend em Node.js que simula utilitários essenciais de um e-commerce: geração de QR Codes,senhas de acesso e link.

Projeto criado para praticar APIs REST, organização de código em módulos e bibliotecas do ecossistema Node.

🚀 O que este projeto resolve?
Todo e-commerce precisa de ferramentas rápidas e seguras. Esta API entrega 3 funções comuns do dia a dia:

Funcionalidade	Endpoint	O que faz:
Gerar QR Code	POST /api/qrcode	Cria um QR Code a partir de um texto, Pix ou link de pagamento.
Gerar Senha Segura	POST /api/password	Gera senhas aleatórias com tamanho e complexidade configuráveis.
Encurtar Link	POST /api/link	Cria um link curto para rastreio, cupom ou checkout.

🛠️ Stack utilizada
Node.js - Ambiente de execução.
Express.js - Criação da API REST.
gerador de qrcode - Biblioteca para gerar QR Codes.
gerador de link - Biblioteca para gerar links.
Dotenv - Gerenciar variáveis de ambiente.