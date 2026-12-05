# Event Check-in QR

> **Aplicação online:** [https://mvneves-dev.github.io/event-checkin-qr/](https://mvneves-dev.github.io/event-checkin-qr/)

Credenciamento local com leitura real de QR Code, gestão de participantes e impressão de crachás em A4.

![React](https://img.shields.io/badge/React-18-61DAFB?logo=react&logoColor=111) ![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=fff) ![Vite](https://img.shields.io/badge/Vite-8-5A5A5A?logo=vite&logoColor=fff) ![Tailwind_CSS](https://img.shields.io/badge/Tailwind_CSS-3-06B6D4?logo=tailwindcss&logoColor=fff) ![qrcode](https://img.shields.io/badge/qrcode-PNG-0D0E11) ![jsqr](https://img.shields.io/badge/jsqr-camera-15803D) ![License](https://img.shields.io/badge/license-MIT-green)

## Problema e solução

Credenciamento em planilhas dificulta localizar ingressos, abre espaço para duplicidades e não oferece visibilidade sobre filas e presença. O Event Check-in QR gera códigos escaneáveis, valida a entrada, registra o guichê e atualiza o painel e as outras abas por `StorageEvent`. A operação fica disponível localmente, sem exigir conexão com um servidor durante o evento.

## Arquitetura e decisões técnicas

- Persistência Local-First em `localStorage`, sincronizada entre abas pelo evento `storage`.
- QR determinístico no formato `NVXEVT|eventoId|codigoIngresso`, gerado como PNG pela biblioteca `qrcode`.
- Leitura por câmera no navegador com `getUserMedia` e `jsqr`, além de leitor óptico USB ou digitação pelo teclado.
- Motor de check-in com estados de ingresso, bloqueio de duplicidade, horário e guichê originais, e trilha de auditoria para liberação, bloqueio, cancelamento e reversão.
- Parser CSV próprio, com detecção de vírgula ou ponto e vírgula, campos entre aspas, validação de e-mail e duplicidades.
- Impressão de crachás em lote em grade de 2 por 2, preparada em `@media print`.
- Adaptador opcional de LLM que envia métricas agregadas do evento, sem nome, e-mail ou outros dados pessoais.

## Diagrama de arquitetura

```mermaid
flowchart LR
  Gate[Portaria e câmera] --> Core[Motor de credenciamento e QR]
  Core --> Store[Persistência localStorage]
  Store --> Sync[StorageEvent entre abas]
  Sync --> Panel[Painel ao Vivo]
  Panel --> AI[Adaptador de IA opcional]
  AI --> Panel
```

## Funcionalidades principais

| Módulo | Capacidades | Regras de negócio |
| --- | --- | --- |
| Painel ao Vivo | Presença, lotação, categorias, horários e auditoria | Métricas derivadas dos registros locais |
| Portaria | Câmera, leitor USB, busca por nome, check-in e desfazer | Duplicados são bloqueados e mostram o primeiro horário e guichê |
| Participantes | Cadastro, edição, status, CSV e QR | E-mails duplicados na importação são ignorados |
| Ingressos e Crachás | QR em PNG, prévia e impressão unitária ou em lote | QR contém evento e código único do ingresso |
| Backup e IA | Exportação/importação JSON e resumo operacional | Resumo usa métricas agregadas sem dados pessoais |

## Stack tecnológica

| Tecnologia | Papel | Justificativa |
| --- | --- | --- |
| React 18 | Interface | Telas operacionais compostas por módulos |
| TypeScript 5 | Tipagem | Contratos estritos para eventos, ingressos e logs |
| Vite | Desenvolvimento e build | Servidor rápido e saída estática |
| Tailwind CSS 3 | Estilo utilitário | Ritmo visual e responsividade consistentes |
| lucide-react | Ícones | Ícones SVG leves |
| qrcode | QR Code | Geração de imagem PNG de alto contraste |
| jsqr | Leitura de QR | Decodificação de quadros da câmera local |
| localStorage | Persistência | Operação sem servidor e sincronização entre abas |

## Estrutura do projeto

```text
src/
├── components/
│   ├── CrachaImpressao.tsx  # Crachá unitário ou de impressão em lote
│   ├── ModalApi.tsx         # Configuração e teste de IA
│   ├── Sidebar.tsx          # Evento ativo, navegação e backup
│   └── Ui.tsx               # Componentes visuais reutilizáveis
├── lib/
│   ├── csv.ts               # Leitura, validação e exportação CSV
│   ├── exemplos.ts          # Eventos e participantes de demonstração
│   ├── ia.ts                # Adaptador de resumo sem PII
│   ├── nucleo.ts            # Persistência, check-in e formatadores
│   ├── qrcode.ts            # Payload, imagem e download PNG
│   └── tipos.ts             # Tipos do domínio
├── telas/
│   ├── IngressosQR.tsx
│   ├── PainelEvento.tsx
│   ├── Participantes.tsx
│   └── PortariaCheckin.tsx
├── App.tsx                  # Estado global, navegação e modais
├── index.css
└── main.tsx
```

## Como executar localmente

1. Clone: `git clone https://github.com/mvneves-dev/event-checkin-qr.git`
2. Acesse a pasta: `cd event-checkin-qr`
3. Instale dependências: `npm install`
4. Opcionalmente copie `.env.example` para `.env.local` e configure a conexão de IA.
5. Inicie: `npm run dev`
6. Gere a versão de produção: `npm run build`

Para leitura por câmera, abra o site em `localhost` ou em contexto seguro HTTPS e permita o uso da câmera no navegador. O leitor USB e a digitação seguem disponíveis como alternativa.

## Roadmap técnico

- Sincronização entre dispositivos por Supabase Realtime ou WebSockets.
- Modo PWA com cache e operação offline completa.
- Envio de ingressos por e-mail ou WhatsApp via integração externa.
- Controle de acesso para múltiplas sessões e salas no mesmo evento.

## Autor

Marcus V. Neves • NVX — [github.com/mvneves-dev](https://github.com/mvneves-dev)
