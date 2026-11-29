# Configurar o canal @zappsong no YouTube · passo a passo

O canal é o seu antigo, reutilizado (decisão permanente). Os vídeos antigos continuam **privados**: não apague nenhum. Tudo o que você precisa subir está nesta pasta (`zappsong/canal/`), e nenhuma arte precisa ser editada. As artes saem de `node canal/gerar.js`, com o logo do canal (o balão com a nota musical) e as cores dos vídeos.

## 1. Nome e identificador

- **Nome:** ZappSong (já está assim).
- **Identificador:** `@zappsong` (já está assim). Não mude nada.

## 2. Imagens

**YouTube Studio → Personalização → Branding (ou "Perfil").**

| Onde | Arquivo | Medida | Regra do YouTube |
|---|---|---|---|
| Foto do perfil | `perfil_800x800.png` | 800×800, 392 KB | até 15 MB. Aparece com 98 px |
| Banner | `banner_2560x1440.jpg` | 2560×1440, 104 KB | mínimo 2048×1152, até 6 MB. O logo, a frase e uma conversa curta ("vc ainda ouve aquela música?" / "toda vez") ficam dentro da área segura do centro |
| Marca-d'água | `marca_dagua_600x600.png` | 600×600, 90 KB, fundo transparente, com borda branca | quadrada, pelo menos 150×150, menos de 1 MB |

- **Foto do perfil:** substitui a foto antiga. A prévia `previa/perfil_tamanhos_reais.png` mostra o logo a 98, 40 e 24 px, no fundo escuro e no claro. Ele continua legível até no menor.
- **Banner:** o YouTube mostra uma tela de recorte. Não mexa, porque o arquivo já está centralizado. A prévia `previa/banner_recortes.png` mostra o que aparece no computador e no celular.
- **Marca-d'água:** em "Horário de exibição", escolha **Fim do vídeo**. Assim ela não cobre a conversa durante a música. A prévia `previa/marca_dagua_no_video.png` mostra como ela fica no canto do vídeo. Se você já tinha subido a de 300×300, troque por esta.
- **`logo_horizontal.png`** (fundo transparente) serve para redes sociais. Não precisa subir no YouTube.

## 3. Descrição do canal

**Personalização → Informações básicas → Descrição.** Copie:

```text
Toda música vira uma conversa.

No ZappSong, cada música conta uma história por mensagens: o que alguém escreve, apaga, manda e nunca manda, no ritmo da música.

Saudade, amor, ex, o "visto" sem resposta e a mensagem que ficou no rascunho. Uma história nova em cada vídeo, com músicas originais.

Se inscreve e ativa o sininho 🔔 pra não perder a próxima conversa.
```

- As duas primeiras linhas aparecem na página do canal antes do "mais".
- Não aparece "fake", "falso" nem "fictício", para não quebrar a história.
- O aviso de IA que o YouTube exige fica no envio de cada vídeo (Uso de IA = Sim), e não aqui.

## 4. Outras configurações

- **Palavras-chave do canal** (Configurações → Canal → Informações básicas):
  ```text
  música, música triste, música para ex, conversa, mensagens, história em mensagens, saudade, amor, música brasileira, zappsong
  ```
- **País:** Brasil. **Idioma:** Português (Brasil).
- **Público:** "Não, não é conteúdo para crianças".
- **Página do canal** (Personalização → Layout): depois de publicar o ep01, escolha ele como **vídeo em destaque para quem não é inscrito**.

## 5. Prévias (`previa/`, só para conferir, não subir)

- `perfil_tamanhos_reais.png`
- `banner_recortes.png`
- `marca_dagua_no_video.png`
- `ep01_thumbs_feed_celular_escuro.jpg`, `ep01_thumbs_feed_celular_claro.jpg` e `ep01_thumbs_no_feed.jpg`

## 6. Refazer as artes

- `node canal/gerar.js`: perfil, banner, marca-d'água e logo.
- `node canal/thumbs_ep01.js`: as thumbnails do ep01.
