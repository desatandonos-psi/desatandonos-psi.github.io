# Desatando Nós | Coletivo de Psicologia e Terapia Narrativa

Site institucional do coletivo **Desatando Nós**, dedicado à Psicologia Clínica, Terapia Narrativa e Práticas Colaborativas, com atendimentos presenciais em Brasília/DF e online.

## Estrutura do Projeto

```text
Site Desatando Nós/
├── index.html                           # Página principal
├── README.md                            # Documentação do projeto
├── .gitignore                           # Arquivos ignorados pelo Git
└── assets/
    ├── css/
    │   └── styles.css                   # Estilos artesanais, texturas e componentes
    ├── js/
    │   ├── tailwind-config.js           # Paleta do coletivo e fontes do Tailwind
    │   └── main.js                      # Menu mobile, efeitos de rolagem e modais
    └── img/
        ├── logo.png                     # Logotipo recortado com fundo transparente
        ├── hero-unb.jpg                 # Fotografia dos jardins e arquitetura da UnB
        └── equipe/                      # Fotos otimizadas dos profissionais
            ├── pedro-rian.jpg
            ├── yasmin-nunes.jpg
            └── raissa.jpg
```

## Identidade Visual e Tecnologias

- **HTML5** semântico e acessível (`role="dialog"`, acordeão nativo, foco por teclado e suporte a `prefers-reduced-motion`)
- **Tailwind CSS** configurado com a paleta original do coletivo (`parchment`, `pistachio`, `amber`, `ochre`, `clay`, `olive`, `ink`)
- **Google Fonts**: *Lora* (títulos e epígrafes), *Plus Jakarta Sans* (leitura clínica) e *Pompiere* (detalhes autorais de caderno)
- **JavaScript Vanilla** para interatividade leve sem dependências pesadas
