
# Prompt Detalhado para Criação do Aplicativo "Confeitaria Club"

## Visão Geral

Crie uma aplicação web completa de área de membros chamada "Confeitaria Club". A plataforma deve ser exclusiva para membros, com sistema de login, e oferecer acesso a e-books de receitas, cursos em vídeo, uma loja de produtos afiliados ("Achadinhos") e ofertas especiais. A aplicação também precisa de um painel administrativo robusto para gerenciar todo o conteúdo.

O design deve ser limpo, moderno e convidativo, usando as especificações de tema e estilo abaixo.

---

## Parte 1: Tema, Estilo e Estrutura Inicial

1.  **Configuração do Tema (`globals.css`):**
    *   **Fontes:** Use as fontes do Google Fonts: `Poppins` para o corpo e `Lilita One` para logos e títulos de destaque.
    *   **Cores (HSL):**
        *   `--background`: `30 75% 96%`
        *   `--foreground`: `25 25% 25%`
        *   `--card`: `30 50% 92%`
        *   `--primary`: `18 70% 55%`
        *   `--accent`: `18 70% 55%`
        *   `--border`: `30 40% 80%`
        *   `--input`: `30 40% 88%`
    *   **Raio da Borda:** `--radius`: `0.75rem`

2.  **Configuração do Firebase:**
    *   Prepare o projeto para usar Firebase Authentication com provedor de e-mail/senha.
    *   Crie a estrutura de arquivos do Firebase (`provider.tsx`, `client-provider.tsx`, `index.ts`, `config.ts`) para gerenciar a inicialização e o acesso aos serviços (Auth e Firestore).
    *   Implemente o hook `useUser` para monitorar o estado de autenticação.
    *   Adicione o `FirebaseErrorListener` para capturar erros de permissão.

3.  **Layouts de Rota:**
    *   Crie um layout para rotas de autenticação (`/login`, `/register`, `/recover-password`) que redireciona usuários já logados para o `/dashboard`. O layout deve ter um visual centralizado com o logo da aplicação sobre um fundo `bg-background`. O formulário deve estar dentro de um card com fundo `bg-card/80` e efeito `backdrop-blur-lg`.
    *   Crie um layout para rotas da aplicação (`/dashboard`, etc.) que protege as páginas, redirecionando usuários não autenticados para `/login`.

4.  **Páginas de Autenticação:**
    *   **Login (`/login`):** Formulário com campos para e-mail e senha. Incluir links para "Cadastre-se" e "Esqueceu a senha?".
    *   **Cadastro (`/register`):** Formulário com campos para nome, e-mail e senha. Após o sucesso, o usuário deve ser logado e redirecionado.
    *   **Recuperação de Senha (`/recover-password`):** Formulário com campo de e-mail para enviar o link de redefinição.

---

## Parte 2: Navegação e Área de Membros Principal

1.  **Componentes de Layout:**
    *   **Header (`Header.tsx`):** Um cabeçalho fixo no topo da página (`h-16`) com fundo `bg-background/80` e efeito `backdrop-blur-lg`. Deve exibir o logo e um menu de usuário (Dropdown) com o nome/email, um link para o painel de Admin (se o usuário for `adminpremio@email.com`), a opção de "Sair" e "Excluir Conta".
    *   **Footer (`Footer.tsx`):** Um rodapé fixo na parte inferior (`h-16`), visível em todas as páginas da área logada, com fundo `bg-background/95` e efeito `backdrop-blur-sm`. Deve conter ícones e links para "Livros" (`BookOpen`), "Cursos" (`GraduationCap`), "Loja" (`ShoppingBag`) e "Ofertas" (`Gift`). O link ativo deve ter a cor primária.

2.  **Página Principal (Dashboard - `/dashboard`):**
    *   Título: "Área de Membros". Subtítulo: "Explore nossos livros de receitas."
    *   **Banner de Comunidade:** Adicione um `Alert` com um ícone `Users` convidando o usuário para um grupo de WhatsApp com o link: `https://chat.whatsapp.com/LcjhFegAOr44Fa20j7Euc9`.
    *   **Lista de E-books:** Exiba os e-books em um grid de cards (`ContentCard`).
        *   **Estilo do Card:** Proporção de imagem `aspect-[3/2]`. Efeito de `hover:scale-105`.
        *   **Dados (exemplo de `ebooksData`):**
            *   `id: '1'`, `title: 'E-book de Geladinho Gourmet'`, `imageUrl: 'https://i.imgur.com/yadEvkt.jpg'`, `driveUrl: 'https://drive.google.com/file/d/1GaNlA32gV8Lb8r2YbpIzehtjBCde7o-A/preview'`
    *   **Visualizador de PDF (`PdfViewer.tsx`):** Ao clicar no card de um e-book, um `Dialog` deve abrir em tela cheia, exibindo o conteúdo do `driveUrl` em um `iframe`. Links que não são de preview do Google Drive devem abrir em nova aba.

---

## Parte 3: Seções de Conteúdo e Loja

1.  **Página de Cursos (`/courses`):**
    *   Título: "Nossos Cursos". Subtítulo: "Aprimore suas habilidades e encante seus clientes."
    *   Exiba uma lista de todos os cursos disponíveis em formato de `ContentCard`, similar à página de livros. O link deve levar para a página de detalhes do curso (ex: `/courses/2`).
    *   **Dados (exemplo de `coursesData`):**
        *   `id: '2'`, `title: 'Curso de Recheios que não vão ao fogo'`, `imageUrl: 'https://i.imgur.com/9Y6x2g2.jpg'`, `link: '/courses/2'`

2.  **Página de Detalhes do Curso (`/courses/[id]`):**
    *   **Layout:** Duas colunas em telas maiores.
    *   **Barra Lateral (Esquerda):** Lista de módulos e aulas em `Collapsible`. Deve mostrar o progresso (`Progress`) e marcar aulas concluídas com um ícone de `Check`. O progresso deve ser salvo no `localStorage` (ex: `completedLessons_{id}`).
    *   **Conteúdo Principal (Direita):**
        *   Exiba o vídeo da aula em um `iframe` do YouTube (ex: `https://www.youtube.com/embed/{videoId}`).
        *   Para o vídeo de boas-vindas, use o `videoId: 'eARk67BNF4w'`.
        *   Botões para "Marcar como concluída", "Anterior" e "Próxima" aula.
    *   **Dados (exemplo de `allCourseContent`):**
        *   `courseId: '2'`, `welcomeVideoId: 'eARk67BNF4w'`, `modules: [{ id: 'm2-1', title: 'Módulo 1: Introdução', lessons: [{ id: 'l2-1-1', title: 'Chantininho de Chocolate', videoId: 'eARk67BNF4w' }]}]`

3.  **Página da Loja (`/store` - "Achadinhos"):**
    *   Título: "Achadinhos". Subtítulo: "Produtos e utensílios incríveis selecionados para você."
    *   Use um `Carousel` para exibir produtos. O `CarouselItem` deve ter `md:basis-1/2 lg:basis-1/3`.
    *   **Estilo do Card:** Proporção de imagem `aspect-[3/2]`.
    *   **Dados (exemplo de `productsData`):**
        *   `id: '1'`, `title: 'Batedeira Planetária SuperChef'`, `imageUrl: 'https://i.imgur.com/jOdRmVe.jpg'`, `link: 'https://www.mercadolivre.com.br/p/MLB9299258...'`

4.  **Página de Ofertas (`/offers`):**
    *   Título: "Ofertas Imperdíveis". Subtítulo: "Aproveite descontos exclusivos por tempo limitado!"
    *   Use um `Carousel`. O `CarouselItem` deve ter `md:basis-1/2 lg:basis-1/3`.
    *   **Estilo do Card:** Proporção de imagem `aspect-[3/4]`. Use um `Badge` para mostrar o percentual de desconto.
    *   **Dados (exemplo de `offersData`):**
        *   `id: '2'`, `title: 'Doces Caramelizados'`, `originalPrice: 247.0`, `salePrice: 49.4`, `imageUrl: 'https://imgur.com/EHhc5BO.jpg'`, `link: 'https://pay.kiwify.com.br/C35tc1S'`

---

## Parte 4: Painel Administrativo

1.  **Acesso e Dashboard do Admin (`/admin`):**
    *   Esta página deve ser acessível apenas pelo usuário com o e-mail `adminpremio@email.com`.
    *   Use `Tabs` para gerenciar "Métricas", "Livros", "Cursos", "Loja" e "Ofertas".
    *   **Métricas:** Card para exibir total de usuários e um componente `DownloadUsersCsv` para baixar um CSV dos usuários do Firestore.

2.  **Gerenciamento de Conteúdo (CRUD):**
    *   Para cada aba, crie um componente de gerenciamento (ex: `ManageEbooks`, `ManageCourses`).
    *   O componente deve permitir **Adicionar, Listar, Editar e Remover** itens.
    *   Toda a manipulação de dados deve ser feita no arquivo `src/lib/data.ts`, que servirá como um banco de dados mock mutável (usando `let`).

3.  **Gerenciamento de Módulos e Aulas (`/admin/courses/[id]/modules`):**
    *   Página dinâmica para gerenciar o conteúdo de um curso específico.
    *   Use `Collapsible` para listar os módulos e, dentro deles, as aulas.
    *   Implemente `AlertDialog` para os formulários de adicionar/editar/remover módulos e aulas.

---

## Parte 5: Configuração para Deploy Estático (Netlify)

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

    