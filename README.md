# VIA Soberania Informacional — PWA

Monorepo destinado à evolução do módulo **VIA Soberania Informacional** como uma Progressive Web App (PWA) offline-first.

## Origem

Este repositório deriva do módulo `soberania-informacional` do repositório canônico [`LucasHRAlmeida/via-hub`](https://github.com/LucasHRAlmeida/via-hub).

A proveniência completa deve ser mantida em [`provenance/SOURCE.md`](provenance/SOURCE.md).

## Objetivo

Transformar protocolos, modelos de petição à ANPD, checklists e materiais de autonomia informacional em ferramentas utilizáveis offline, exportáveis e auditáveis.

## Princípios

- Conteúdo e aplicação separados.
- Funcionamento offline após a primeira visita.
- Dados locais por padrão.
- Exportação completa em formatos abertos.
- Sem telemetria, cookies analíticos ou envio automático de dados.
- Proveniência explícita para cada protocolo e modelo.

## Estrutura

```text
app/       Interface PWA e service worker
content/   Protocolos, modelos e documentos-fonte
data/      Esquemas JSON
docs/      Arquitetura, privacidade e decisões
provenance/ Registro de origem e sincronização
```

## Status

- [x] Repositório criado
- [ ] Importação e revisão do conteúdo existente
- [ ] Implementação do service worker
- [ ] Implementação de persistência local
- [ ] Implementação de exportação
- [ ] Revisão por agentes colaboradores
- [ ] Decisão de estratégia de deploy
