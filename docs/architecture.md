# Arquitetura

## Decisão central

O módulo é separado do `via-hub` para permitir evolução técnica independente sem fragmentar a fonte editorial canônica.

## Camadas

| Camada | Responsabilidade |
|---|---|
| `content/` | Texto, protocolos, modelos e metadados editoriais |
| `data/` | Contratos estruturados para checklists e petições |
| `app/` | Interface, estado local, service worker e exportação |
| `provenance/` | Vínculo explícito com o repositório de origem |

## Persistência

A persistência inicial usa IndexedDB, com stores `drafts` e `checklists`. Nenhum dado sai do dispositivo por padrão.

## Offline

O service worker realiza cache dos recursos estáticos e utiliza estratégia stale-while-revalidate para conteúdo.

## Exportação

A exportação deve gerar artefatos legíveis e portáveis, preferencialmente Markdown e JSON.
