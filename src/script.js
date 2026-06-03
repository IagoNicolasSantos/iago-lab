// --- 1. SINALIZAÇÃO DO GRÁFICO DINÂMICO DE REDE (CANVAS) ---
const canvas = document.getElementById('networkChart');
const ctx = canvas.getContext('2d');
 
// Ajustar largura interna do canvas de forma responsiva
function resizeCanvas() {
    if (canvas && canvas.parentElement) {
        canvas.width = canvas.parentElement.clientWidth;
        canvas.height = 64;
    }
}
window.addEventListener('resize', resizeCanvas);
resizeCanvas();

let pulseArray = Array(50).fill(30);

function drawNetworkPulse() {
    if (!canvas || !ctx) return;
    
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    // Adicionar valor aleatório simulando tráfego real no array
    pulseArray.shift();
    const lastVal = pulseArray[pulseArray.length - 1];
    const change = (Math.random() - 0.5) * 8;
    let newVal = Math.max(10, Math.min(50, lastVal + change));
    pulseArray.push(newVal);

    // Desenhar linha de pulso neon
    ctx.beginPath();
    ctx.strokeStyle = '#06b6d4';
    ctx.lineWidth = 2;
    ctx.shadowBlur = 8;
    ctx.shadowColor = '#06b6d4';
    
    const stepWidth = canvas.width / (pulseArray.length - 1);
    ctx.moveTo(0, pulseArray[0]);
    
    for (let i = 1; i < pulseArray.length; i++) {
        ctx.lineTo(i * stepWidth, pulseArray[i]);
    }
    ctx.stroke();
    
    // Resetar propriedades de sombra para não impactar outras renderizações
    ctx.shadowBlur = 0;

    // Atualizar percentual na tela
    const efficiency = (95 + Math.random() * 4.5).toFixed(2);
    const healthValueEl = document.getElementById('healthValue');
    if (healthValueEl) {
        healthValueEl.textContent = `${efficiency}% System Efficiency`;
    }

    requestAnimationFrame(() => {
        setTimeout(drawNetworkPulse, 100);
    });
}
// Inicializa o gráfico de tráfego
drawNetworkPulse();


// --- 2. MOTOR DE QUERY SQL DE MOCKUP ---
function runQuery() {
    const output = document.getElementById('queryOutput');
    if (!output) return;
    
    output.innerHTML = '<span class="text-teal-400 animate-pulse">&gt; Executando query na base relacional...</span>';
    
    setTimeout(() => {
        output.innerHTML = `
            <table class="w-full text-left border-collapse mt-1 text-[10px] text-slate-300">
                <thead>
                    <tr class="border-b border-slate-800 text-teal-400 font-bold">
                        <th class="pb-1">ds_titulo</th>
                        <th class="pb-1">nm_autor</th>
                        <th class="pb-1">nm_titulo (Periódico)</th>
                    </tr>
                </thead>
                <tbody>
                    <tr class="border-b border-slate-900">
                        <td class="py-1 text-slate-300">Análise de Riscos Operacionais em Redes</td>
                        <td class="text-slate-300">Iago Schwarz</td>
                        <td class="text-slate-300">Revista Tecnologia IFRO</td>
                    </tr>
                    <tr>
                        <td class="py-1 text-slate-300">Modelos de Segurança Defensiva</td>
                        <td class="text-slate-300">Iago Schwarz</td>
                        <td class="text-slate-300">Simpósio Cibersegurança Brasil</td>
                    </tr>
                </tbody>
            </table>
            <div class="mt-2 text-emerald-400 text-[9px]">✔ Query executada com sucesso. [2 registros afetados em 0.04ms]</div>
        `;
    }, 800);
}


// --- 3. BATERIA DO SHREK (SÍNTESE DE ÁUDIO WEB) ---
let audioCtx;
function initAudio() {
    if (!audioCtx) {
        audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    }
    if (audioCtx.state === 'suspended') {
        audioCtx.resume();
    }
}

function playDrums(instrument) {
    initAudio();
    
    if (instrument === 'kick') {
        // Síntese de Bumbo (Frequência em decrescimento exponencial rápido)
        let osc = audioCtx.createOscillator();
        let gain = audioCtx.createGain();
        osc.connect(gain);
        gain.connect(audioCtx.destination);
        
        osc.frequency.setValueAtTime(120, audioCtx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + 0.3);
        
        gain.gain.setValueAtTime(1, audioCtx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + 0.3);
        
        osc.start();
        osc.stop(audioCtx.currentTime + 0.3);
    } 
    else if (instrument === 'snare') {
        // Síntese de Caixa (Mistura de oscilador e White Noise de alta frequência)
        let bufferSize = audioCtx.sampleRate * 0.15;
        let buffer = audioCtx.createBuffer(1, bufferSize, audioCtx.sampleRate);
        let data = buffer.getChannelData(0);
        for (let i = 0; i < bufferSize; i++) {
            data[i] = Math.random() * 2 - 1;
        }
        
        let noise = audioCtx.createBufferSource();
        noise.buffer = buffer;
        
        let filter = audioCtx.createBiquadFilter();
        filter.type = 'highpass';
        filter.frequency.value = 1200;
        
        let gain = audioCtx.createGain();
        gain.gain.setValueAtTime(0.6, audioCtx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + 0.15);
        
        noise.connect(filter);
        filter.connect(gain);
        gain.connect(audioCtx.destination);
        noise.start();
    } 
    else if (instrument === 'hihat') {
        // Síntese de Prato (Filtro passa-alta agressivo em ruído ou triângulo agudo)
        let osc = audioCtx.createOscillator();
        let gain = audioCtx.createGain();
        osc.type = 'triangle';
        osc.connect(gain);
        gain.connect(audioCtx.destination);
        
        osc.frequency.setValueAtTime(8000, audioCtx.currentTime);
        
        gain.gain.setValueAtTime(0.2, audioCtx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + 0.05);
        
        osc.start();
        osc.stop(audioCtx.currentTime + 0.06);
    } 
    else if (instrument === 'shrek') {
        // Síntese Dinâmica de Rugido Metálico (LFO acoplado a onda dente-de-serra grave)
        let osc = audioCtx.createOscillator();
        let osc2 = audioCtx.createOscillator();
        let gain = audioCtx.createGain();
        
        osc.type = 'sawtooth';
        osc2.type = 'square';
        
        osc.frequency.setValueAtTime(75, audioCtx.currentTime);
        osc.frequency.linearRampToValueAtTime(45, audioCtx.currentTime + 0.6);
        
        osc2.frequency.setValueAtTime(77, audioCtx.currentTime);
        osc2.frequency.linearRampToValueAtTime(47, audioCtx.currentTime + 0.6);
        
        // LFO para criar o efeito "trêmulo" de rosnado
        let lfo = audioCtx.createOscillator();
        let lfoGain = audioCtx.createGain();
        lfo.frequency.value = 28;
        lfoGain.gain.value = 18;
        
        lfo.connect(lfoGain);
        lfoGain.connect(osc.frequency);
        
        gain.gain.setValueAtTime(0.7, audioCtx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + 0.6);
        
        osc.connect(gain);
        osc2.connect(gain);
        gain.connect(audioCtx.destination);
        
        lfo.start();
        osc.start();
        osc2.start();
        
        lfo.stop(audioCtx.currentTime + 0.6);
        osc.stop(audioCtx.currentTime + 0.6);
        osc2.stop(audioCtx.currentTime + 0.6);
    }
}

// Listener de Teclado para Bateria (As teclas A, S, D, F)
window.addEventListener('keydown', (e) => {
    const key = e.key.toLowerCase();
    if (key === 'a') playDrums('shrek');
    if (key === 's') playDrums('kick');
    if (key === 'd') playDrums('snare');
    if (key === 'f') playDrums('hihat');
});


// --- 4. MOTOR DE ANÁLISE DE SEGURANÇA (PHISHING HEURISTICS) ---
function analyzeUrl() {
    const input = document.getElementById('suspectUrl');
    const report = document.getElementById('scanReport');
    const content = document.getElementById('reportContent');
    const meta = document.getElementById('reportMeta');

    if (!input || !report || !content || !meta) return;

    if (!input.value.trim()) {
        alert('Por favor, digite um link ou domínio para realizar a análise.');
        return;
    }

    // Exibe o painel com loading
    report.classList.remove('hidden');
    meta.textContent = "Scanning active payload...";
    meta.className = "text-yellow-400 animate-pulse";
    content.innerHTML = `
        <div class="flex flex-col gap-1.5">
            <div class="flex justify-between text-[10px] text-slate-500">
                <span>ESTADO</span>
                <span>ANALISANDO REQUISITOS</span>
            </div>
            <div class="w-full bg-slate-900 rounded-full h-1.5 overflow-hidden">
                <div class="bg-yellow-500 h-full animate-pulse" style="width: 60%"></div>
            </div>
            <span class="text-slate-500 text-[10px]">Heurística: Checando domínio contra bases conhecidas e validações de caracteres alternativos...</span>
        </div>
    `;

    const url = input.value.toLowerCase();

    // Resposta baseada na complexidade de caracteres comuns de Phishing
    setTimeout(() => {
        let riskLevel = "BAIXO";
        let riskColor = "text-emerald-400";
        let issues = [];

        if (url.includes('banco') || url.includes('bradesco') || url.includes('itau') || url.includes('caixa') || url.includes('atualiza') || url.includes('verificar')) {
            riskLevel = "CRÍTICO";
            riskColor = "text-rose-500";
            issues.push("• Contém palavras-chave de marcas/instituições financeiras sensíveis.");
        }
        if (url.includes('-') || url.includes('security') || url.includes('login')) {
            riskLevel = riskLevel === "CRÍTICO" ? "CRÍTICO" : "MÉDIO";
            riskColor = riskLevel === "CRÍTICO" ? "text-rose-500" : "text-amber-400";
            issues.push("• Uso de traços alternados ou termos comuns de engenharia social ('login', 'security').");
        }
        if (url.length > 30) {
            issues.push("• Comprimento de URL excessivo (padrão de ofuscação de subdomínio).");
        }

        if (issues.length === 0) {
            content.innerHTML = `
                <div>NÍVEL DE RISCO: <span class="${riskColor} font-bold">${riskLevel}</span></div>
                <p class="mt-1.5 text-slate-400 text-[10px]">O domínio analisado não disparou nenhuma heurística óbvia de phishing em nossa checagem inicial estática.</p>
                <div class="mt-2 text-emerald-400 text-[9px]">✔ Recomendado: Mantenha checagens de certificados SSL e SPF/DKIM atualizadas no servidor.</div>
            `;
        } else {
            content.innerHTML = `
                <div>NÍVEL DE RISCO: <span class="${riskColor} font-bold">${riskLevel}</span></div>
                <div class="mt-2 flex flex-col gap-1 text-[11px] text-slate-300">
                    ${issues.join('<br>')}
                </div>
                <p class="mt-2 text-[10px] text-red-400/80">⚠ Alerta: Este padrão se assemelha fortemente a campanhas ativas de captura de credenciais corporativas.</p>
            `;
        }

        meta.textContent = "Análise concluída";
        meta.className = "text-emerald-400";

    }, 1500);
}