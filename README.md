# Modelo demonstrativo de site para hamburgueria

Site estático, responsivo e sem dependências de framework. O conteúdo de cada negócio fica concentrado em `site.config.js`, para personalizar sem alterar o layout ou a lógica de `app.js`.

## Personalização

Duplique a pasta para cada cliente e edite `site.config.js`:

- **Marca e conteúdo:** `name`, `monogram`, `tagline`, `heroTitle`, `heroCopy`, `story`, `footerText`, `highlights`, `accentColor` e `demo`.
- **Busca local e contato:** `city`, `address`, `mapsUrl`, `phone`, `whatsapp` e `instagram`.
- **Entrega e funcionamento:** `delivery` e `hours`. Para calcular o status “aberto agora”, mantenha os dias da semana em `weekdays` (domingo é `0`) e horários `opens`/`closes` no formato 24h.
- **Vendas:** `promotions` e `menu`, incluindo preços, categorias, fotos, selos e adicionais.
- **Prova social e privacidade:** `reviews` e `privacyText`. Use apenas avaliações reais autorizadas e ajuste o aviso às práticas do negócio.
- **Métricas opcionais:** `analyticsMeasurementId` aceita um ID de medição GA4. A ferramenta só é carregada após consentimento; os eventos incluem adição ao carrinho e clique para continuar no WhatsApp. Isso não confirma vendas concluídas: para medir conversões/vendas, conecte o sistema de pedidos ou o ponto de venda.

Preços são valores numéricos em reais (por exemplo, `32.90`). O telefone do WhatsApp precisa conter código do país, DDD e número, somente dígitos, como `5511999999999`. Sem esse número, os botões levam ao cardápio e o carrinho avisa que pedidos pelo WhatsApp ainda não estão ativos. O carrinho monta itens, adicionais, endereço e observações; a confirmação e o pagamento são tratados pela equipe no WhatsApp, não pelo site.

O arquivo vem com conteúdo ilustrativo. `demo: true` mantém o aviso de demonstração visível; mude para `false` somente quando o conteúdo estiver aprovado. Fotos de exemplo vêm do Unsplash: antes de publicar para um cliente, substitua por fotos próprias ou confirme a licença comercial. Confirme preços, ingredientes, alergênicos, taxas, horários, áreas atendidas e autorizações de marca e imagem.

## Visualizar e publicar

Abra `index.html` no navegador ou publique os arquivos em uma hospedagem estática, como GitHub Pages. Não precisa instalar dependências. Teste os links, o WhatsApp e as informações no celular antes de compartilhar o endereço público.
