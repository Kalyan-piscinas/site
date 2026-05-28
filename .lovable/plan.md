# Kalyan Piscinas — Site Vitrine Futurista 3D

Site de página única, imersivo, com Three.js (React Three Fiber) para os elementos 3D e GSAP/Framer Motion para o scroll cinematográfico.

## Estrutura da experiência

### 1. Intro — Portal Cachoeira
- Tela cheia com vídeo/cena de cachoeira (paisagem com água caindo, partículas e som ambiente opcional)
- No centro, uma linha vertical fina luminosa pulsando suavemente (respiração + leve oscilação)
- Texto discreto: "toque para entrar"
- Ao clicar: a paisagem inteira gira em espiral (efeito tornado de água via shader/rotação + distorção radial), faz zoom e dissolve no site

### 2. Hero — Piscina 3D
- Modelo 3D de piscina (fibra, formato semelhante à foto enviada) com água animada (shader de ondas + reflexos)
- Headline: **"Está na hora de mudar a paisagem da sua piscina"**
- Subtítulo: Kalyan Piscinas • Bauru-SP
- Indicador de scroll discreto

### 3. Seção Produtos — Scroll Cinematográfico (o coração do site)
- Cena fixa (`position: sticky`) — o fundo NÃO desce, só os produtos se movem
- Conforme o usuário rola, cada produto 3D entra por baixo girando, se posiciona no centro, mostra descrição à direita em tipografia pequena/futurista, depois sai por cima girando — dando lugar ao próximo
- Produtos modelados em 3D (Three.js, formas low-poly estilizadas + labels):
  1. **Cloro** — galão branco/azul. "Desinfecção e eliminação de algas e bactérias"
  2. **Sulfato de Alumínio** — saco/balde. "Decantação — clareia águas turvas"
  3. **Bicarbonato de Sódio** — embalagem. "Estabiliza o pH e a alcalinidade"
  4. **Aspirador de Piscina** — equipamento. "Remove sujeira do fundo"
  5. **Raquete de Limpeza** — peneira. "Recolhe folhas e insetos da superfície"
  6. **Escova de Piscina** — escova. "Remove algas das paredes e piso"

### 4. Galeria Antes / Depois
- Slider 3D com as fotos enviadas (verde → cristalina) mostrando o resultado real
- Cards flutuantes com leve parallax

### 5. Sobre / Serviços
- "Especialista em piscinas • Água limpa, segura e sem preocupação"
- Atendimento: segunda a sábado
- Região: Bauru-SP e região
- Orçamentos sob medida via mensagem

### 6. Contato (CTA final)
- Card destacado: **Kalyan • (14) 99835-4936**
- Botões: WhatsApp direto + Instagram @kalyanpiscinas
- Localização Bauru-SP

## Direção visual

- Paleta: azul profundo / ciano / branco translúcido / vidro
- Tipografia: sans futurista (Space Grotesk + Inter)
- Glassmorphism, brilhos suaves, partículas de água, reflexos
- Fundo escuro entre seções com gradientes aquáticos

## Detalhes técnicos

- **3D**: `three`, `@react-three/fiber`, `@react-three/drei` para piscina, produtos e tornado
- **Animação scroll**: GSAP ScrollTrigger (pin da cena + timeline dos produtos)
- **Intro**: shader de distorção radial em WebGL para o efeito tornado
- **Modelos 3D**: criados proceduralmente (geometrias básicas + materiais) — não dependem de arquivos GLB externos, garantindo carregamento rápido
- **Imagens reais**: as fotos de piscinas enviadas vão na galeria antes/depois
- **Responsivo**: mobile mantém o mesmo conceito; scroll por toque dispara as mesmas timelines
- **Performance**: fallback para dispositivos sem WebGL (cena estática com mesma identidade)
- **SEO**: title/meta para "Limpeza de piscinas Bauru", H1 único, alt em todas as imagens

## Sugestões extras que vou incluir

- Som ambiente opcional (ícone mute/unmute) — água correndo na intro
- Cursor customizado tipo gota d'água no desktop
- Selo flutuante de WhatsApp sempre visível
- Microanimação no número de telefone (copia ao clicar)

Posso seguir e construir essa experiência completa?
