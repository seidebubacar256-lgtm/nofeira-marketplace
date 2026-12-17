# Project memory

## Product intent & audience

- **NoFeira** — "A feira digital da Guiné-Bissau 🇬🇼", marketplace mobile-first estilo AliExpress, todo em português.
- Compra e venda local por regiões: Bissau (58 anúncios), Bandim, Bafatá, Gabú, Cacheu, Oio, Biombo, Bolama, Quinara. Preços sempre em CFA.
- Protótipo funcional 100% frontend, dados falsos, sem backend. Todas as 26 funcionalidades pedidas já implementadas.
- Público: utilizadores de telemóvel na Guiné-Bissau; fundador/persona principal é Bubacar Seide (@bubacar, Bissau).

## Brand personality & voice

- Tom informal e direto ("O que procuras?", "Tira boas fotos", "Fecha com Orange Money").
- Próximo, local e prático; orienta passo a passo. Confiança via elementos locais (região/bairro, @vendedor, Orange Money, selo "Verificado").
- Identidade nacional: bandeira 🇬🇼 ao lado do logo, no banner e no rodapé.

## Visual design & UX direction

- Paleta: verde (topo), amarelo, vermelho (badges, contadores, CTAs "+ Anunciar"), azul (banner "EM DESTAQUE", preços), laranja grande no texto "Sobre Nós".
- Home: logo + bandeira, pesquisa, coração/carrinho/sino com contadores vermelhos; banner azul; bolinhas de categorias (Comida, Pano, Telemóveis, Casa, Bebé, Crianças, Móveis, Desporto); grelha 2 colunas de cartões (foto, nome, preço azul, local "Bissau, Bandim • 6/12", @vendedor, "⭐ Novo"); NOVIDADES com abas (Moda e beleza / Eletrónicos) e "Carregar mais"; POR REGIÃO; COMO FUNCIONA (4 passos) + botão vermelho "+ Anunciar grátis".
- Menu inferior fixo: Início, Lojas, botão vermelho central "+ Anunciar", Mensagens, Conta. Sem selo "Made in Bolt".
- Mobile-first, fotos reais via placeholder service, navegação completa por cliques.
- Rodapé: descrição + links Privacidade/Termos/Devoluções + botão PWA "BAIXAR APP - Instalar no Telemóvel".

## Decisions, constraints & rationale

- Stack: Vite + React + Tailwind, lucide-react, alias `@/` (ver `.bolt/prompt` para instruções globais).
- Sem backend: estado em React; chat simulado com texto, foto e áudio (auto-respostas do vendedor).
- Fluxos implementados: produto (fotos múltiplas, stock, tamanho P/M/G/XL, cor, WhatsApp/Conversar/Comprar, partilhar, denunciar, avaliações 1-5 estrelas com foto — vendedores 5 estrelas aparecem primeiro, selo azul Verificado), carrinho em 4 passos (agrupado por loja, quantidade, "Guardar para depois", "Sem stock"), cupões funcionais (VERAO10 = 10%, NATAL500 = 500 CFA), pagamento Orange Money ou dinheiro na entrega, encomendas com tracking (Pagou → Preparou → Saiu de Bandim → A caminho → Entregue), proteção do dinheiro ("Recebi" liberta; reembolso em 7 dias), devolução com motivos, painel da loja (vendas hoje, ganhos do mês, mais vendido, stock, mensagens) e painel do Dono (cupões, aprovar comprovativos, taxa de publicação, números Orange Money/MTN MoMo — só Bubacar Seide), notificações, regras proibitivas com caixa "Eu concordo" antes de publicar, publicação grátis depois paga com comprovativo, Sobre Nós, Segurança (denunciar, bloquear, apagar conta/dados, esconder morada e data de nascimento).
- Autenticação simulada: criar conta (Nome, Telefone, palavra-passe encriptada, Foto; Conta Pessoal ou Loja com Nome/Logo). Sem credenciais reais armazenadas no projeto.
- Build e typecheck passam sem erros; nada do que já existia pode ser apagado (só expandir).

## Open questions & assumptions

- Pagamentos (Orange Money, MTN MoMo, taxa de publicação) apenas simulados; integração real por definir.
- Chat e notificações sem backend real; solução de mensagens por decidir.
- Cupões definidos em código (VERAO10, NATAL500); gestão real de cupões é simulada no painel do Dono.
- PWA é apenas botão/link; falta implementar service worker/manifest real.
- Dados falsos temporários; a substituir por API/BD futura.
- Idioma apenas português; sem suporte para crioulo por agora.