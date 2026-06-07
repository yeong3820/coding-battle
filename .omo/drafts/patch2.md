const fs = require('fs');
let html = fs.readFileSync('src/main/resources/static/lobby.html', 'utf8');

// 1. Replace old inventory items + shop button with new items + roulette button
const oldInventory = /<div className="item-row">\s+<span className="item-name">💣 수류탄 아이템[\s\S]*?아이템 구매<\/button>/;
const newInventory = `<div className="item-row">
                                <span className="item-name">🎨 페인트</span>
                                <span className="item-count">{itemInventory.paint}개</span>
                            </div>
                            <div className="item-row">
                                <span className="item-name">⚡ 번개</span>
                                <span className="item-count">{itemInventory.lightning}개</span>
                            </div>
                            <div className="item-row">
                                <span className="item-name">⏱️ 시간감소</span>
                                <span className="item-count">{itemInventory.timeReduce}개</span>
                            </div>
                            <div className="item-row">
                                <span className="item-name">📏 글자수</span>
                                <span className="item-count">{itemInventory.revealLength}개</span>
                            </div>
                            <div className="item-row">
                                <span className="item-name">🔍 앞글자</span>
                                <span className="item-count">{itemInventory.revealPrev}개</span>
                            </div>
                            <div className="item-row">
                                <span className="item-name">⭐ ✏️ 낙서</span>
                                <span className="item-count">{itemInventory.scribble}개</span>
                            </div>
                            <div className="item-row">
                                <span className="item-name">⭐ 🔨 빈칸깨기</span>
                                <span className="item-count">{itemInventory.blankBreak}개</span>
                            </div>
                            <div className="item-hint">1회 300G / ⭐레어 낮은 확률</div>
                            <button className="pixel-btn pixel-btn-primary" style={{width:'100%', fontSize:'13px', padding:'2px', marginTop:'2px'}} onClick={() => setShowRoulette2(true)}>🎰 룰렛 (300G)</button>`;
html = html.replace(oldInventory, newInventory);
console.log('1 inventory:', html.includes('룰렛 (300G)') ? 'OK' : 'FAIL');

// 2. Replace old item shop modal with roulette modal
const oldShopModal = /{showItemShop && \([\s\S]*?<\/div>\s+<\/div>\s+\)}/;
const rouletteModal = `{showRoulette2 && (
                <div className="modal-overlay" onClick={() => { if (!rouletteSpinning2) { setShowRoulette2(false); setRouletteResult2(null); } }}>
                    <div className="modal-content" onClick={e => e.stopPropagation()} style={{maxWidth:'540px', padding:'24px'}}>
                        <h3 className="text-center pixel-text-primary" style={{ marginBottom:'8px', fontSize:'22px' }}>🎰 아이템 룰렛</h3>
                        <div style={{ marginBottom:'8px', fontSize:'14px', color:'var(--px-warning)', textAlign:'center' }}>보유 골드: {gold.toLocaleString()} G | 1회: 300 G</div>
                        <div className="roulette-wheel-wrap">
                            <div className="roulette-arrow"></div>
                            <div className="roulette-wheel" style={{ transform: \`rotate(\${wheelDeg}deg)\`, background: \`conic-gradient(\${segColors.map((c,i) => \`\${c} \${i*segAngle}deg \${(i+1)*segAngle}deg\`).join(',')})\` }}>
                                {rouletteItems.map((item, idx) => {
                                    const angle = idx * segAngle + segAngle / 2;
                                    const r = 100;
                                    return (<div key={idx} style={{position:'absolute', top:'50%', left:'50%', transform:\`translate(-50%,-50%) rotate(\${angle}deg) translateY(-\${r}px)\`, fontSize:'22px', textShadow:'1px 1px 0 #000', pointerEvents:'none'}}>{item.icon}</div>);
                                })}
                                <div className="roulette-center">🎰</div>
                            </div>
                        </div>
                        {rouletteResult2 && (<div style={{textAlign:'center', marginBottom:'10px', color:rouletteResult2.includes('꽝')?'var(--px-danger)':'var(--px-success)', fontSize:'18px', textShadow:'2px 2px 0 #000'}}>{rouletteResult2}</div>)}
                        <div style={{display:'flex', gap:'8px', justifyContent:'center'}}>
                            <button className="pixel-btn pixel-btn-success" onClick={spinRoulette} disabled={gold<300||rouletteSpinning2}>{rouletteSpinning2?'돌리는 중...':'🎰 돌리기 (300G)'}</button>
                            <button className="pixel-btn pixel-btn-secondary" onClick={() => { if(!rouletteSpinning2) { setShowRoulette2(false); setRouletteResult2(null); } }}>닫기</button>
                        </div>
                    </div>
                </div>
            )}`;
html = html.replace(oldShopModal, rouletteModal);
console.log('2 roulette modal:', html.includes('roulette-wheel-wrap') ? 'OK' : 'FAIL');

// 3. Add roulette CSS before ::-webkit-scrollbar
html = html.replace(
  '        ::-webkit-scrollbar { width: 14px; }',
  `        .roulette-wheel-wrap { position:relative; width:300px; height:300px; margin:12px auto 16px; padding-top:22px; }
        .roulette-wheel { position:absolute; top:22px; left:0; width:300px; height:300px; border-radius:50%; overflow:hidden; transition: transform 3.0s cubic-bezier(0.17, 0.67, 0.12, 0.99); clip-path:circle(50%); }
        .roulette-arrow { position:absolute; top:4px; left:50%; transform:translateX(-50%); width:0; height:0; border-left:14px solid transparent; border-right:14px solid transparent; border-top:24px solid var(--px-warning); z-index:5; filter:drop-shadow(2px 2px 0 #000); }
        .roulette-center { position:absolute; top:50%; left:50%; transform:translate(-50%,-50%); width:50px; height:50px; border-radius:50%; background:var(--px-surface-light); z-index:3; display:flex; align-items:center; justify-content:center; font-size:22px; box-shadow:0 0 0 3px #000; }

        ::-webkit-scrollbar { width: 14px; }`
);
console.log('3 CSS:', html.includes('roulette-wheel') ? 'OK' : 'FAIL');

fs.writeFileSync('src/main/resources/static/lobby.html', html);
console.log('DONE:', html.length);
