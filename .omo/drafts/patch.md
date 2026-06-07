const fs = require('fs');
let html = fs.readFileSync('src/main/resources/static/lobby.html', 'utf8');

// 1. Replace item inventory state
html = html.replace(
  /const \[itemInventory, setItemInventory\] = useState\(\(\) => \{[\s\S]*?\}\);/,
  `const [itemInventory, setItemInventory] = useState(() => {
            try { const stored = localStorage.getItem('rocky_items'); return stored ? { paint:40, revealLength:40, revealPrev:40, lightning:40, timeReduce:40, scribble:40, blankBreak:40, ...JSON.parse(stored) } : { paint:40, revealLength:40, revealPrev:40, lightning:40, timeReduce:40, scribble:40, blankBreak:40 }; }
            catch { return { paint:40, revealLength:40, revealPrev:40, lightning:40, timeReduce:40, scribble:40, blankBreak:40 }; }
        });`
);

// 2. Replace showItemShop with roulette
html = html.replace(
  /const \[showItemShop, setShowItemShop\] = useState\(false\);/,
  `const [showRoulette2, setShowRoulette2] = useState(false);
        const [rouletteSpinning2, setRouletteSpinning2] = useState(false);
        const [rouletteResult2, setRouletteResult2] = useState(null);
        const [wheelDeg, setWheelDeg] = useState(0);
        const rouletteItems = [
            { type: 'paint', icon: '🎨', name: '페인트', rare: false },
            { type: 'lightning', icon: '⚡', name: '번개', rare: false },
            { type: 'timeReduce', icon: '⏱️', name: '시간감소', rare: false },
            { type: 'revealLength', icon: '📏', name: '글자수', rare: false },
            { type: 'revealPrev', icon: '🔍', name: '앞글자', rare: false },
            { type: 'miss', icon: '💀', name: '꽝', rare: false },
            { type: 'scribble', icon: '✏️', name: '낙서', rare: true },
            { type: 'blankBreak', icon: '🔨', name: '빈칸깨기', rare: true }
        ];
        const segAngle = 360 / rouletteItems.length;
        const segColors = ['#2d1f3d','#1a2d3d','#2d3d1f','#3d1a1a','#1a3d3d','#3d2d1a','#2d1a3d','#1a3d2d'];`
);

// 3. Add spinRoulette
html = html.replace(
  'const [rooms, setRooms] = useState(defaultRooms);',
  `const [rooms, setRooms] = useState(defaultRooms);

        const spinRoulette = () => {
            if (gold < 300 || rouletteSpinning2) return;
            setGold(p => { const v = p - 300; localStorage.setItem('rocky_gold', String(v)); return v; });
            setRouletteSpinning2(true); setRouletteResult2(null);
            const targetIdx = Math.floor(Math.random() * rouletteItems.length);
            const correction = 360 - targetIdx * segAngle - segAngle / 2;
            const minTarget = wheelDeg + 360 * 8;
            const base = Math.ceil((minTarget - correction) / 360) * 360;
            const targetDeg = base + correction;
            setWheelDeg(targetDeg);
            setTimeout(() => {
                const sel = rouletteItems[targetIdx];
                if (sel.type === 'miss') { setRouletteResult2('💀 꽝! 아쉽습니다.'); }
                else { setRouletteResult2(sel.icon + ' ' + sel.name + ' 획득!');
                    setItemInventory(p => { const n = {...p, [sel.type]: (p[sel.type]||0)+1}; localStorage.setItem('rocky_items', JSON.stringify(n)); return n; }); }
                setTimeout(() => { setRouletteSpinning2(false); }, 1200);
            }, 3200);
        };`
);

// 4. Remove handleBuyItem and itemPrices
html = html.replace(/\n        const itemPrices =[\s\S]*?localStorage\.setItem\('rocky_items', JSON\.stringify\(nextItems\)\);\s+};\s+/, '\n');

fs.writeFileSync('src/main/resources/static/lobby.html', html);
console.log('DONE:', html.length);
