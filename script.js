const products=[
 {name:'FishCare AI',url:'https://www.fishcareai.com',cat:'guides',tag:'AI & Care',icon:'🐠',tint:'#dff2ee',desc:'Freshwater fish care guides, aquarium tools and practical advice.'},
 {name:'AnySites',url:'https://www.anysites.app',cat:'tools',tag:'Web tools',icon:'✦',tint:'#e8e1fa',desc:'A focused web product for making everyday online tasks simpler.'},
 {name:'Disclaimer Snippets',url:'https://www.disclaimersnippets.com',cat:'tools',tag:'Legal tools',icon:'§',tint:'#e9edff',desc:'Free disclaimer generator, practical templates and clear examples.'},
 {name:'Cursive Text Generator',url:'https://www.cursive-text-generator.net',cat:'tools',tag:'Creative tools',icon:'𝒜',tint:'#f5e3ed',desc:'Turn plain text into copy-ready cursive and decorative lettering.'},
 {name:'Online King’s Cup',url:'https://www.onlinekingscup.com',cat:'play',tag:'Play',icon:'♛',tint:'#ffe8cc',desc:'A quick, social way to play the classic King’s Cup card game online.'},
 {name:'HoodScan',url:'https://www.hood-chain.com',cat:'web3',tag:'Web3',icon:'⬡',tint:'#dceaf4',desc:'Live Robinhood Chain explorer for blocks, transactions, wallets and tokens.'},
 {name:'Paychecks Calculator',url:'https://www.paycheckscalculator.org',cat:'tools',tag:'Finance tools',icon:'$',tint:'#ddf0d9',desc:'Take-home pay and payroll calculators built for practical decisions.'},
 {name:'Gravel Calculate',url:'https://www.gravelcalculate.com',cat:'tools',tag:'Home tools',icon:'▦',tint:'#ebe4d8',desc:'Estimate gravel volume and material needs for landscaping projects.'},
 {name:'Peptide Calculator',url:'https://www.peptide-calculator.uk',cat:'tools',tag:'Health tools',icon:'µ',tint:'#dcefeb',desc:'A careful calculation utility for peptide reconstitution planning.'},
 {name:'Chronological Age Calculator',url:'https://www.chronologicalagercalculator.com',cat:'tools',tag:'Date tools',icon:'◷',tint:'#e3e9f5',desc:'Calculate exact chronological age between any two dates.'},
 {name:'Recommendation Letters',url:'https://www.recommendation-letters.com',cat:'guides',tag:'Writing guides',icon:'✎',tint:'#f2e2d8',desc:'Examples and guidance for stronger academic and professional letters.'},
 {name:'Attract Birds',url:'https://www.attractbirds.app',cat:'guides',tag:'Nature guides',icon:'♧',tint:'#e3efcf',desc:'Practical ways to welcome and care for wild birds in your garden.'},
 {name:'Mystfall Hunter Guides',url:'https://mystfallhunterguides.com',cat:'guides',tag:'Game guides',icon:'⚔',tint:'#e5e1ec',desc:'Focused guides and resources for Mystfall Hunter players.'}
];
const grid=document.querySelector('#product-grid');
function render(filter='all'){grid.innerHTML=products.filter(p=>filter==='all'||p.cat===filter).map(p=>`<article class="card" style="--tint:${p.tint}"><div class="card-icon">${p.icon}</div><span class="tag">${p.tag}</span><h3>${p.name}</h3><p>${p.desc}</p><a href="${p.url}" target="_blank" rel="noopener" aria-label="Visit ${p.name}">↗</a></article>`).join('')}
document.querySelectorAll('.filters button').forEach(b=>b.addEventListener('click',()=>{document.querySelector('.filters .active').classList.remove('active');b.classList.add('active');render(b.dataset.filter)}));
document.querySelector('#year').textContent=new Date().getFullYear();render();
