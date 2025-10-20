
# Prompt Detalhado para Criação do Aplicativo "Confeitaria Club"

## Visão Geral

Crie uma aplicação web completa de área de membros chamada "Confeitaria Club". A plataforma deve ser exclusiva para membros, com sistema de login, e oferecer acesso a e-books de receitas, cursos em vídeo, uma loja de produtos afiliados ("Achadinhos") e ofertas especiais. A aplicação também precisa de um painel administrativo robusto para gerenciar todo o conteúdo.

O design deve ser limpo, moderno e convidativo, usando uma paleta de cores quentes e fontes específicas (Poppins e Lilita One), conforme o tema definido em `src/app/globals.css`.

---

### Parte 1: Estrutura Inicial e Autenticação

1.  **Configuração do Firebase:**
    *   Prepare o projeto para usar Firebase Authentication com provedor de e-mail/senha.
    *   Crie a estrutura de arquivos do Firebase (`provider.tsx`, `client-provider.tsx`, `index.ts`, `config.ts`, etc.) para gerenciar a inicialização e o acesso aos serviços (Auth e Firestore).
    *   Implemente o hook `useUser` para monitorar o estado de autenticação do usuário.

2.  **Layouts de Rota:**
    *   Crie um layout para rotas de autenticação (`/login`, `/register`, `/recover-password`) que redireciona usuários já logados para o `/dashboard`. Este layout deve ter um visual centralizado com o logo da aplicação.
    *   Crie um layout para rotas da aplicação (`/dashboard`, etc.) que protege as páginas, redirecionando usuários não autenticados para `/login`.

3.  **Páginas de Autenticação:**
    *   **Login (`/login`):** Formulário com campos para e-mail e senha. Deve incluir links para "Cadastre-se" e "Esqueceu a senha?".
    *   **Cadastro (`/register`):** Formulário com campos para nome, e-mail e senha. Após o sucesso, o usuário deve ser logado e redirecionado.
    *   **Recuperação de Senha (`/recover-password`):** Formulário com campo de e-mail para enviar o link de redefinição.

---

### Parte 2: Navegação e Área de Membros Principal

1.  **Componentes de Layout:**
    *   **Header:** Um cabeçalho fixo no topo da página. Deve exibir o logo e um menu de usuário (Dropdown) com o nome/email, um link para o painel de Admin (se o usuário for `adminpremio@email.com`), a opção de "Sair" (logout) e "Excluir Conta".
    *   **Footer (Navegação Mobile):** Um rodapé fixo na parte inferior, visível em todas as páginas da área logada, que serve como menu de navegação principal. Deve conter ícones e links para "Livros", "Cursos", "Loja" e "Ofertas".

2.  **Página Principal (Dashboard - `/dashboard`):**
    *   Esta página será a seção de "Livros".
    *   Exiba uma lista de e-books de receitas em formato de cards. Cada card deve mostrar uma imagem, título, descrição e um botão "Ver Conteúdo".
    *   Implemente um visualizador de PDF modal (`PdfViewer`) que abre quando o usuário clica no card de um e-book, exibindo o conteúdo do Google Drive.
    *   Adicione um banner de alerta convidando o usuário a participar de uma comunidade no WhatsApp.

---

### Parte 3: Seções de Conteúdo e Loja

1.  **Página de Cursos (`/courses`):**
    *   Exiba uma lista de todos os cursos disponíveis em formato de cards, similar à página de livros. Cada card leva à página de detalhes do respectivo curso.

2.  **Página de Detalhes do Curso (`/courses/[id]`):**
    *   Deve ter um layout de duas colunas em telas maiores:
        *   **Barra Lateral (Esquerda):** Lista de módulos e aulas do curso, organizados em seções colapsáveis (`Collapsible`). Deve exibir o progresso do usuário (aulas concluídas) e permitir a navegação entre as aulas. O progresso deve ser salvo no `localStorage`.
        *   **Conteúdo Principal (Direita):** Área para exibir o vídeo da aula selecionada (usando um `iframe` do YouTube) ou um texto de boas-vindas. Deve incluir botões para "Marcar como concluída" e para navegar para a aula "Anterior" e "Próxima".

3.  **Página da Loja (`/store` - "Achadinhos"):**
    *   Use um componente de carrossel (`Carousel`) para exibir uma lista de produtos selecionados.
    *   Cada item no carrossel deve ser um card com imagem, título, descrição e um botão "Ver produto" que leva a um link externo (link de afiliado).

4.  **Página de Ofertas (`/offers`):**
    *   Similar à página da loja, use um carrossel para exibir ofertas especiais.
    *   Cada card de oferta deve mostrar imagem, título, descrição, preço original (riscado), preço com desconto e um botão "Aproveitar oferta".

---

### Parte 4: Painel Administrativo

1.  **Acesso e Dashboard do Admin (`/admin`):**
    *   Esta página deve ser acessível apenas pelo usuário com o e-mail `adminpremio@email.com`. Outros usuários devem ser redirecionados.
    *   Crie um painel com abas (`Tabs`) para gerenciar "Métricas", "Livros", "Cursos", "Loja" e "Ofertas".
    *   Na aba "Métricas", adicione um card para exibir o total de usuários e um componente (`DownloadUsersCsv`) para baixar um arquivo CSV com os dados dos usuários do Firestore.

2.  **Gerenciamento de Conteúdo (CRUD):**
    *   Para cada aba ("Livros", "Cursos", "Loja", "Ofertas"), crie um componente de gerenciamento (ex: `ManageEbooks`).
    *   Este componente deve permitir:
        *   **Listar** todos os itens existentes.
        *   **Adicionar** um novo item através de um formulário.
        *   **Editar** um item existente, preenchendo o formulário com seus dados.
        *   **Remover** um item.
    *   *Observação: Os dados devem ser manipulados a partir do arquivo `src/lib/data.ts`, que servirá como um banco de dados mock.*

3.  **Gerenciamento de Módulos e Aulas (`/admin/courses/[id]/modules`):**
    *   Esta página dinâmica permite gerenciar o conteúdo de um curso específico.
    *   Liste todos os módulos do curso em cards colapsáveis.
    *   Dentro de cada módulo, liste todas as aulas.
    *   Implemente funcionalidades (com modais/diálogos) para adicionar, editar e remover tanto módulos quanto aulas.

---

### Parte 5: Configuração para Deploy Estático (Netlify)

1.  **Ajuste do `next.config.ts`:**
    *   Configure o `next.config.ts` para exportação estática, garantindo que o output seja uma pasta `dist`:
        ```javascript
        const nextConfig = {
          output: 'export',
          distDir: 'dist',
          images: {
            unoptimized: true
          }
        }
        ```

2.  **Ajuste do `package.json`:**
    *   Adicione o script `export` para complementar o processo de build estático:
        ```json
        "scripts": {
          "dev": "next dev",
          "build": "next build",
          "start": "next start",
          "export": "next export"
        }
        ```
    * Com esta configuração, os comandos `npm run build` e `npm run export` gerarão a pasta `dist` pronta para deploy na Netlify.
