# Links da Bio — Catálogo de Templates

Catálogo interativo de páginas de **Link na Bio** organizadas por setor (barbearia, restaurante, clínica, e-commerce, serviços técnicos, etc.).
Os visitantes podem pesquisar por área, visualizar cada modelo ao vivo e clicar em **"Quero este"** para encomendar diretamente via WhatsApp com mensagem pré-preenchida.

## Funcionalidades

- **Busca em tempo real** por setor, nome do modelo ou estilo visual (`niche`, `name`, `styleTag`).
- **Pré-visualização ao vivo** de cada template através de rotas dinâmicas (`/modelo/:slug`).
- **Integração direta com WhatsApp** (`wa.me`) — cada cartão gera automaticamente um link com mensagem personalizada contendo o nome do modelo, o setor e o URL de demonstração.
- **Interface responsiva** e otimizada para telemóvel e desktop.
- **Tipografia moderna** com `Plus Jakarta Sans` (títulos) e `Inter` (textos e botões).

## Tecnologias Utilizadas

- [React](https://react.dev/)
- [TypeScript](https://www.typescriptlang.org/)
- [React Router DOM](https://reactrouter.com/)
- [Lucide React](https://lucide.dev/) (ícones)
- CSS personalizado (`Catalog.css`)

## Estrutura Principal

```text
src/
├── pages/
│   ├── Catalog.tsx        # Página principal do catálogo com busca e botões de WhatsApp
│   └── Catalog.css        # Estilos e tipografia do catálogo
└── templates/
    └── registry.ts        # Lista (BIO_TEMPLATES) com todos os modelos disponíveis
