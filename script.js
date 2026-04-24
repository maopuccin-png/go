document.addEventListener('DOMContentLoaded', () => {
    const mainEntry = document.getElementById('main-entry');
    const formContainer = document.getElementById('form-container');
    const resultContainer = document.getElementById('result-container');
    const ritualBg = document.getElementById('ritual-bg');
    const formTitle = document.getElementById('form-title');
    const karmaInput = document.getElementById('karma-input');
    const submitRitual = document.getElementById('submit-ritual');
    const aiMessage = document.getElementById('ai-message');
    const txHash = document.getElementById('tx-hash');
    const overlayfx = document.getElementById('overlay-fx');

    let currentMode = '';
    const timelineData = [
        { id: 1, type: 'purification', text: '昨日、つい子供にきつく当たってしまった。反省してお焚き上げ。', likes: 12 },
        { id: 2, type: 'blessing', text: '駅で困っているお年寄りを案内した。心が温かい。', likes: 45 },
        { id: 3, type: 'purification', text: '締切に追われすぎて、つい周りに毒を吐いてしまった。浄化希望。', likes: 8 },
        { id: 4, type: 'blessing', text: '道に落ちていたゴミを3つ拾った。小さな徳。', likes: 23 }
    ];

    const responses = {
        purification: [
            "あなたの業は灰となり、高天原へと昇っていきました。もう振り返る必要はありません。",
            "おやおや、なかなかの泥っぷりでしたが、今すべて浄化されました。次からはもう少し綺麗に生きてみましょうか（笑）",
            "その苛立ち、宇宙の塵となって消え去りました。あなたは今、生まれたての赤子のようにピュアです。",
            "お焚き上げ完了！ 悪い気は全てブロックチェーンの闇に葬り去りました。"
        ],
        blessing: [
            "素晴らしい！ その善行は黄金のNFTとしてカルマ・チェーンに永久に刻まれました。",
            "徳が100ポイント上がりました（※当寺院基準）。あなたの周りに幸あれ！",
            "良い行いは巡り巡って、いつかあなたに大きな幸運を運んでくるでしょう。お見事です。",
            "あなたの清らかな心が、デジタル世界を少しだけ明るくしました。祝福を！"
        ]
    };

    const userRankingData = [
        { name: "ZenMaster_99", tokens: 1250, rank: 1 },
        { name: "KarmaCleaner", tokens: 980, rank: 2 },
        { name: "Tokonatsu", tokens: 750, rank: 3 },
        { name: "PeaceMaker", tokens: 420, rank: 4 },
        { name: "Goma_Ritual", tokens: 310, rank: 5 }
    ];

    // タイムラインとランキング、タンクの初期表示
    renderTimeline();
    renderRankings();
    renderTankStack();

    function renderTimeline() {
        const timeline = document.getElementById('karma-timeline');
        timeline.innerHTML = '';
        timelineData.sort((a, b) => b.id - a.id).forEach(item => {
            const card = document.createElement('div');
            card.className = 'karma-card';
            card.innerHTML = `
                <span class="card-tag tag-${item.type}">${item.type === 'purification' ? '業 / 浄化' : '徳 / 祝福'}</span>
                <p class="card-text">「${item.text}」</p>
                <div class="card-footer">
                    <button class="btn-like" onclick="handleLike(${item.id})">
                        <span>合掌 (${item.likes})</span>
                    </button>
                    <small>0x${Math.random().toString(16).substr(2, 6)}...</small>
                </div>
            `;
            timeline.appendChild(card);
        });
    }

    function renderRankings() {
        // 投稿ランキング
        const postRanking = document.getElementById('post-ranking');
        postRanking.innerHTML = '';
        [...timelineData].sort((a, b) => b.likes - a.likes).slice(0, 5).forEach((item, index) => {
            const rank = index + 1;
            const el = document.createElement('div');
            el.className = 'ranking-item';
            el.innerHTML = `
                <div class="rank-number ${rank <= 3 ? 'rank-' + rank : 'rank-other'}">${rank}</div>
                <div class="rank-content">
                    <span class="rank-name">${item.text.substring(0, 20)}...</span>
                    <span class="rank-meta">0x${Math.random().toString(16).substr(2, 6)}</span>
                </div>
                <div class="rank-value">${item.likes} 合掌</div>
            `;
            postRanking.appendChild(el);
        });

        // ユーザーランキング
        const userRanking = document.getElementById('user-ranking');
        userRanking.innerHTML = '';
        userRankingData.forEach(user => {
            const el = document.createElement('div');
            el.className = 'ranking-item';
            el.innerHTML = `
                <div class="rank-number ${user.rank <= 3 ? 'rank-' + user.rank : 'rank-other'}">${user.rank}</div>
                <div class="rank-content">
                    <span class="rank-name">${user.name}</span>
                    <span class="rank-meta">Karma Tier: Gold</span>
                </div>
                <div class="rank-value">${user.tokens} $GO</span>
            `;
            userRanking.appendChild(el);
        });
    }

    function renderTankStack() {
        const stack = document.getElementById('tank-stack');
        if (!stack) return;
        stack.innerHTML = '';
        const count = 12; // 表示する袋の数
        for (let i = 0; i < count; i++) {
            const env = document.createElement('div');
            env.className = 'envelope-item';
            const rotate = (Math.random() - 0.5) * 40; // -20 to 20 deg
            const xShift = (Math.random() - 0.5) * 60; 
            const yShift = i * 25; 
            
            env.style.bottom = `${yShift}px`;
            env.style.left = `calc(50% - 60px + ${xShift}px)`;
            env.style.transform = `rotate(${rotate}deg)`;
            env.style.zIndex = i;
            
            stack.appendChild(env);
        }
    }

    window.handleLike = (id) => {
        const item = timelineData.find(i => i.id === id);
        if (item) {
            item.likes++;
            renderTimeline();
            renderRankings();
            renderTankStack();
        }
    };

    // モード選択
    document.querySelectorAll('.btn-action').forEach(btn => {
        btn.addEventListener('click', () => {
            currentMode = btn.dataset.path;
            showForm(currentMode);
        });
    });

    function showForm(mode) {
        document.body.style.overflow = 'hidden'; // 入力中はスクロール禁止
        mainEntry.classList.add('hidden');
        document.getElementById('timeline-section').classList.add('hidden');
        formContainer.classList.remove('hidden');
        
        karmaInput.value = '';
        karmaInput.style.opacity = "1";
        karmaInput.style.transform = "none";

        if (mode === 'purification') {
            formTitle.innerText = "手放したい『業』を記せ";
            submitRitual.innerText = "お焚き上げを実行";
            ritualBg.style.backgroundImage = "url('assets/purification.png')";
            submitRitual.style.background = "#e63946";
            submitRitual.style.color = "white";
        } else {
            formTitle.innerText = "刻み込みたい『徳』を記せ";
            submitRitual.innerText = "祝福の記録を刻む";
            ritualBg.style.backgroundImage = "url('assets/blessing.png')";
            submitRitual.style.background = "#ffb703";
            submitRitual.style.color = "black";
        }
    }

    // 儀式実行
    submitRitual.addEventListener('click', () => {
        const val = karmaInput.value.trim();
        if (!val) return alert("文字を記してください");

        // タイムラインに擬似追加
        timelineData.push({
            id: timelineData.length + 1,
            type: currentMode,
            text: val,
            likes: 0
        });

        // 演出：画面を揺らし、フェードアウト
        overlayfx.classList.add('burning');
        karmaInput.style.transition = "opacity 2s, transform 2s";
        karmaInput.style.opacity = "0";
        karmaInput.style.transform = "scale(0.8) translateY(-20px)";

        setTimeout(() => {
            overlayfx.classList.remove('burning');
            showResult();
        }, 2000);
    });

    function showResult() {
        formContainer.classList.add('hidden');
        resultContainer.classList.remove('hidden');
        
        const randomRes = responses[currentMode][Math.floor(Math.random() * responses[currentMode].length)];
        aiMessage.innerText = randomRes;
        
        // 偽のハッシュ生成
        txHash.innerText = "0x" + Array.from({length: 40}, () => Math.floor(Math.random() * 16).toString(16)).join('');
    }

    // 戻る・再開
    document.querySelector('.btn-close').addEventListener('click', () => {
        location.reload();
    });

    document.getElementById('restart-btn').addEventListener('click', () => {
        location.reload();
    });

    // シェア
    document.getElementById('share-btn').addEventListener('click', () => {
        const text = `『業 - GO』でお焚き上げしました。\n「${aiMessage.innerText}」\n#業GO #Web3浄化`;
        const url = `https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}`;
        window.open(url, '_blank');
    });
});
