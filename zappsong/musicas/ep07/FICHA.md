# Ficha Suno · ep07 · "Aqui é o vô"

A história está em `../../episodios/ep07/IDEIAS.md`. É o primeiro episódio no **modo D, o dueto**: cada mensagem é cantada pela voz de quem a manda. O passo a passo para copiar e colar está no `1_LEIA_PRIMEIRO.txt`, e os nomes dos controles estão no `../../referencias/suno/SUNO.md`.

## As configurações

As mesmas dos outros episódios: v6 Pro, Avançado, Auto, Modo máximo e Personalizar desligados, Estranheza e Influência de estilo no meio, Variedade Normal. As diferenças:
- **Gênero Vocal sem nada marcado.** Ele escolhe uma voz só para a música inteira, e o dueto precisa das duas.
- **O título é Aqui é o vô.**

## Por que cada escolha

**O dueto (como fazer o Suno separar as vozes):**
- **Turnos de no máximo 2 linhas.** Com 4 linhas seguidas, a voz costuma trocar no meio. A troca a cada 2 linhas é o que mais funcionou para quem testou o v6 ([Jokun Studio](https://jokun-studio.com/suno-duet/)).
- **Cada parte diz quem canta:** papel, gênero e nome (`[Verse 1: Male Vocal, Grandpa]`). A 1ª linha da letra avisa que é um dueto entre o avô e a neta, e o Estilos começa com "duet".
- **As vozes são bem diferentes** (um senhor rouco e uma moça clara). Quando as duas vozes se parecem, o Suno mistura ([Jack Righteous, novembro de 2026](https://jackrighteous.com/blogs/guides-using-suno-ai-music-creation/duet-harmony-theme-meta-tags-suno)).
- **O jeito de falar também separa os dois:** ele diz "neta", "aparelho", "desmandar"; ela diz "vô", "o senhor", "tô rindo".
- **O limite:** essas marcações orientam o Suno, mas não garantem. Por isso a 1ª coisa a conferir é se cada linha saiu na voz certa.

**Letra:**
- **Cada linha cantada é uma mensagem.** Na tela, ele escreve tudo em MAIÚSCULA e sem acento ("AQUI E O VO TA CHEGANDO AI"); ela escreve "vc", "kkkk" e emoji.
- **A graça vem da tecnologia, com carinho:** a letra grande ("parece bronca"), os óculos na testa, a carinha de bravo que ele acha que é de vergonha, o "só não sei desmandar". O riso nunca é do avô: é dos dois juntos.
- **O coração está no refrão:** "a casa ficou grande depois que você foi / o café sobra na garrafa, eu ainda passo pra dois". Ele levou uma semana aprendendo porque sente falta dela.
- **A virada do final é pequena e se vê na tela:** "Tô com saudade, neta, olha, saiu pequeno / sem gritar e com acento". É a primeira mensagem dele em letra minúscula e com acento. Ele aprendeu para ela.
- **O "domingo é longe" vira "hoje é perto":** ela promete ligar hoje, e não no domingo.
- **Nada repete os outros episódios:** sem ex, sem meia-noite, sem segredo revelado no fim, sem "eu sei.", sem ninguém indo até a casa do outro.

**Estilos:**
- **Samba alegre com cavaquinho, pandeiro e violão de 7 cordas.** É o primeiro samba do canal e soa diferente dos seis anteriores (piano, nylon, violão de aço, pop animado, MPB com sanfona e pop rock).
- **96 BPM:** animado, mas com espaço para a letra ser entendida. O andamento é medido de novo quando a música chegar.
- **Intro curta de cavaquinho:** é quando ele fica online pela primeira vez e passa um tempão digitando.
- **Um pedaço instrumental antes do último refrão:** é quando ele avisa "me espera um pouquinho, que eu escrevo devagar", e na tela fica o "digitando…".
- **Excluir estilos:** sertanejo e balada triste (puxariam para o drama), sanfona (era do ep05), rock e guitarra distorcida (eram do ep06). Desta vez **"female vocals" não entra**, porque a neta precisa da voz de moça.

## O que conferir antes de escolher a versão

1. **Cada linha na voz certa** (a lista está no `1_LEIA_PRIMEIRO.txt`).
2. O avô soa como um senhor, e a neta, como uma moça.
3. É samba alegre, e não sertanejo nem balada.
4. As palavras claras, principalmente as que viram mensagem.
5. Tem o pedaço instrumental depois de "que eu escrevo devagar".
6. **Entre 2:40 e 3:30.**

## Registro

| Campo | Valor |
|---|---|
| data da geração | 29/11/2026, 18:49 UTC (gravado no WAV) |
| versão escolhida | id `0ed53073-6239-4f72-850c-77d750233090`, 2:44 |
| download | WAV, em duas partes cortadas em 1:28,9 (`captura_corte_losslesscut.png`); o corte repetiu 291 amostras (6,1 ms), tiradas pelo `testes/juntar_partes.py` |
| duração, BPM e seções medidos | 2:44,40 · 96,5 BPM (pedido 96; conferido contra 48,25 e 193) · introdução de cavaquinho de 5,5 s · voz até 2:36,5 · instrumental de 10 s entre "escrevo devagar" (2:06,7) e "Tô com saudade" (2:16,9) · 8 s de saída, que acaba ainda soando (−37 dBFS) |
| letra cantada | igual à ficha. 291 de 291 palavras com tempo (264 na 1ª passada, 27 na 2ª, só nos trechos; o Whisper ouve "vô" como "vou") |
| quem canta cada linha | medido pela altura da voz (`testes/quem_canta.py ep07`): 29 de 35 linhas saem claramente na voz pedida (ele de 145 a 186 Hz, ela de 208 a 327 Hz). Em 6 linhas dele a medição fica no meio (195 a 211 Hz, com trechos graves e agudos), provavelmente a voz dela junto no refrão: "É que a casa ficou grande" (as duas vezes), "Domingo é longe, neta" (1ª vez), "Mandei uma carinha", "Eu aprendo o que for preciso" e "Hoje é perto, neta". A medição não decide; o dono confere ouvindo |

**O que saiu diferente da ficha:** a música tem 2:44, dentro dos 2:40–3:30 pedidos, e o andamento ficou em 96,5 BPM (pedido 96). O vídeo ficou com 3:07.
