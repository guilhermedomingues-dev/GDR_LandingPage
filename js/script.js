{
const mods=[
 {t:'Rebanho por brinco',d:'Peso e GMD de cada animal, sem conta na mão.',i:'<path d="M8.5 3h7l3.5 5v11a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V8z"/><circle cx="12" cy="7.5" r="1.4"/><path d="M9 13h6M9 16.5h4"/>'},
 {t:'Dinheiro',d:'O que entra e o que sai.',i:'<rect x="2.5" y="6" width="19" height="12" rx="2.5"/><circle cx="12" cy="12" r="2.6"/><path d="M6 10v4M18 10v4"/>'},
 {t:'Estoque',d:'Avisa antes de acabar.',i:'<path d="M8.5 3.5h7L14 7c3 1.6 4.5 4.6 4.5 8.2A4.8 4.8 0 0 1 13.7 20h-3.4a4.8 4.8 0 0 1-4.8-4.8C5.5 11.6 7 8.6 10 7z"/><path d="M10 7h4"/>'},
 {t:'Tarefas',d:'Você manda, o peão marca feito.',i:'<rect x="4" y="3" width="16" height="18" rx="3"/><path d="M7.5 9l1.5 1.5 2.5-2.5M14 9.5h2.5M7.5 15l1.5 1.5 2.5-2.5M14 15.5h2.5"/>'},
 {t:'Pastos',d:'A hora certa de mudar o lote.',i:'<path d="M5 7v13M12 7v13M19 7v13M4 8l1-2.5L6 8M11 8l1-2.5L13 8M18 8l1-2.5L20 8M5 11h14M5 16h14M2.5 20h19"/>'},
 {t:'Acesso por pessoa',d:'Cada um vê só o que precisa.',i:'<circle cx="9" cy="8" r="3.2"/><path d="M3 20c0-3.4 2.7-5.6 6-5.6s6 2.2 6 5.6"/><circle cx="17" cy="9" r="2.4"/><path d="M17 14.4c2.4 0 4 1.9 4 4.6"/>'}
];
document.getElementById('mods').innerHTML=mods.map(m=>`<div class="tile"><svg viewBox="0 0 24 24" aria-hidden="true">${m.i}</svg><h3>${m.t}</h3><p>${m.d}</p></div>`).join('');

const areas=[
 {k:'corte',n:'Gado de corte',p:'GDR Gado de Corte',st:'Primeiro a chegar',on:1,f:[['Rebanho por brinco','Peso e GMD de cada animal.'],['Pastos','Rodízio na hora certa.'],['Estoque','Alerta antes de acabar.'],['Dinheiro','O que entra e o que sai.']]},
 {k:'lavoura',n:'Lavoura',p:'GDR Lavoura',st:'Em breve',f:[['Talhões','Cada área no mapa.'],['Safra','Do plantio à colheita.'],['Insumos','Estoque e aplicação.'],['Custo por hectare','Saber onde ganha.']]},
 {k:'leite',n:'Leite',p:'GDR Leite',st:'Em breve',f:[['Produção por vaca','Litros todo dia.'],['Reprodução','Cio, cobertura e parto.'],['Saúde','Vacinas e tratamentos.'],['Dinheiro','Custo por litro.']]},
 {k:'cavalos',n:'Cavalos',p:'GDR Cavalos',st:'Em breve',f:[['Ficha do animal','Genealogia e histórico.'],['Treinos e provas','Agenda e resultados.'],['Saúde','Vacinas e ferrageamento.'],['Dinheiro','Custo de cada animal.']]}
];
const seg=document.getElementById('seg'),pr=document.getElementById('prod');
seg.innerHTML=areas.map((a,i)=>`<button role="tab" id="t-${a.k}" aria-selected="${i?'false':'true'}" data-i="${i}">${a.n}</button>`).join('');
const show=i=>{const a=areas[i];
 seg.querySelectorAll('button').forEach((b,j)=>b.setAttribute('aria-selected',j===i?'true':'false'));
 pr.innerHTML=`<div class="ph"><h3>${a.p}</h3><span class="tag${a.on?' on':''}">${a.st}</span></div><div class="feats">${a.f.map(x=>`<div class="feat"><b>${x[0]}</b><span>${x[1]}</span></div>`).join('')}</div>`;
 pr.classList.remove('show');void pr.offsetWidth;pr.classList.add('show');};
seg.addEventListener('click',e=>{const b=e.target.closest('button');if(b)show(+b.dataset.i)});
seg.addEventListener('keydown',e=>{if(e.key!=='ArrowRight'&&e.key!=='ArrowLeft')return;const cur=areas.findIndex((a,j)=>seg.children[j].getAttribute('aria-selected')==='true');const n=(cur+(e.key==='ArrowRight'?1:areas.length-1))%areas.length;show(n);seg.children[n].focus()});
show(0);

/* Endereço do Apps Script (App da Web) ligado à planilha do GDR. Cole aqui a URL que termina em /exec. */
const PLANILHA_URL='';
const f=document.getElementById('f'),btn=document.getElementById('send'),err=document.getElementById('err');
f.addEventListener('submit',async e=>{e.preventDefault();err.classList.remove('on');
 const n=document.getElementById('nome'),z=document.getElementById('zap');
 if(!n.value.trim()){n.focus();return}
 if(z.value.replace(/\D/g,'').length<10){z.focus();return}
 const prod=[...f.querySelectorAll('.chk input:checked')].map(c=>c.value).join(',');
 if(!prod){err.textContent='Marque pelo menos uma atividade.';err.classList.add('on');return}
 if(PLANILHA_URL){
  btn.disabled=true;btn.textContent='Enviando...';
  try{await fetch(PLANILHA_URL,{method:'POST',mode:'no-cors',body:new URLSearchParams({nome:n.value.trim(),zap:z.value,prod,origem:'landing',site:document.getElementById('site').value})})}
  catch(x){btn.disabled=false;btn.textContent='Quero acesso primeiro';err.textContent='Não deu para enviar agora. Tente de novo.';err.classList.add('on');return}
 }
 f.classList.add('sent')});
}
