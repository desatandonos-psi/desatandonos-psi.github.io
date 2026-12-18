# Desatando Nós | Coletivo de Psicologia e Terapia Narrativa

Site institucional oficial do coletivo **Desatando Nós**, dedicado à Psicologia Clínica, Terapia Narrativa e Práticas Colaborativas, com atendimentos presenciais em Brasília/DF e na modalidade online para todo o Brasil e exterior.

- **Site no ar**: [https://desatandonos-psi.github.io/](https://desatandonos-psi.github.io/)
- **Instagram**: [@desatandonos.psi](https://instagram.com/desatandonos.psi)

---

## Sobre a Página

A página apresenta a proposta clínica e ética do coletivo em uma navegação única, responsiva e acessível:

1. **Abertura (Hero)**: pergunta norteadora (*"Quem narra a sua história?"*) sobre fotografia autoral dos jardins e da arquitetura da Universidade de Brasília (UnB).
2. **A Terapia Narrativa (`#abordagem`)**: apresentação horizontal da abordagem para crianças, adolescentes, adultos e idosos, acompanhada do quadro reflexivo em papel quadriculado oliva e citação de referência.
3. **O Desatando Nós (`#coletivo`)**: história de origem do coletivo na universidade e compromisso com uma psicologia democratizada, interseccional e contextualizada.
4. **Nossos Profissionais (`#quem-somos`)**: perfis e modais com biografia completa de **Pedro Rian** (CRP 01/29682), **Yasmin Nunes** (CRP 01/29702) e **Raíssa Almeida** (CRP 01/29228).
5. **Publicações (`publicacoes.html`)**: acervo de capítulos de livros, artigos e pesquisas produzidas por integrantes do coletivo com acesso direto aos textos completos.
6. **Dúvidas Frequentes (`#faq`)**: acordeão interativo sobre público atendido, funcionamento da primeira sessão, honorários, recibos para reembolso e vagas sociais.
7. **Vamos Conversar? (`#contato`)**: endereços presenciais em Brasília com mapas integrados e atalhos diretos para agendamento via WhatsApp.

---

## Estrutura do Projeto

```text
Site Desatando Nós/
├── index.html                           # Página principal com metadados de SEO e Open Graph
├── publicacoes.html                     # Página de artigos, capítulos de livros e produções do coletivo
├── sitemap.xml                          # Mapa do site para mecanismos de busca
├── robots.txt                           # Diretrizes de indexação para buscadores
├── README.md                            # Documentação do projeto
├── .gitignore                           # Arquivos locais ignorados pelo controle de versão
└── assets/
    ├── css/
    │   └── styles.css                   # Texturas de papel, tarjas, molduras e estilos visuais
    ├── js/
    │   ├── tailwind-config.js           # Tokens de cores e tipografia do coletivo no Tailwind
    │   └── main.js                      # Menu mobile, efeitos suaves de rolagem e modais
    └── img/
        ├── logo.png                     # Logotipo recortado em alta definição com fundo transparente
        ├── hero-unb.jpg                 # Fotografia otimizada dos jardins e arquitetura da UnB
        ├── equipe/                      # Fotos otimizadas dos profissionais
        │   ├── pedro-rian.jpg
        │   ├── yasmin-nunes.jpg
        │   └── raissa.jpg
        └── publicacoes/                 # Capas otimizadas das publicações acadêmicas
            └── interseccionalidades-e-subjetividades.jpg
```

---

## Identidade Visual e Tecnologias

A interface segue a identidade artesanal, solar e botânica do perfil `@desatandonos.psi`:

| Token | Cor (HEX) | Uso Principal |
| :--- | :--- | :--- |
| `parchment-100` | `#F5F4E4` | Fundo principal em tom de papel claro |
| `parchment-300` | `#E4E5C1` | Fundo editorial da seção *O Desatando Nós* |
| `pistachio-300` | `#C9E287` | Destaques botânicos, selos e moldura de retrato |
| `amber-400` | `#F4C44E` | Preenchimento das tarjas de título |
| `clay-500` | `#C86D44` | Sombras sólidas deslocadas, filetes superiores e bordas |
| `olive-700` | `#44632F` | Botões principais e chamadas de contato |
| `ink-900` | `#22211D` | Tipografia principal de alto contraste |

- **Tipografia** (Google Fonts): *Lora* (títulos e citações), *Plus Jakarta Sans* (leitura corrida e interface) e *Pompiere* (detalhes pontuais em estilo caderno).
- **Tecnologias**: HTML5 semântico, Tailwind CSS (Play CDN) e JavaScript Vanilla (com foco visível por teclado e respeito a `prefers-reduced-motion`).

---

## Como Visualizar Localmente

Como todos os caminhos são relativos, não é necessário rodar um processo de build:

- **Direto no navegador**: abra o arquivo `index.html` com duplo clique no Explorador de Arquivos.
- **No editor de código**: utilize a extensão *Live Server* para recarregamento automático durante edições.

---

## Como Publicar Atualizações (GitHub Pages)

O site é publicado automaticamente pelo **GitHub Pages** a partir da branch `main` deste repositório. Após editar qualquer arquivo localmente, envie as mudanças usando uma das opções abaixo:

### Pelo GitHub Desktop (visual)
1. Abra o **GitHub Desktop** e selecione o repositório `desatandonos-psi.github.io`.
2. Confira os arquivos alterados na coluna da esquerda, escreva um resumo curto no campo **Summary** e clique em **Commit to main**.
3. Clique em **Push origin** no topo. Em cerca de 1 minuto a atualização estará disponível no site público.

### Pelo Terminal (PowerShell)
```powershell
cd "c:\Users\pedro\OneDrive\Documentos\Projetos\Site Desatando Nós"
git add .
git commit -m "Descreva brevemente a atualizacao"
git push
```
