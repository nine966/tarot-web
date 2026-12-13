const TAROT_CARDS = [
    // ================= 大阿卡纳 (22张) =================
    { name: "愚者 · The Fool", upright: "新的开始，自由，冒险，理想主义，天真无邪，未来的无限可能。", reversed: "天真，愚蠢，鲁莽，被利用，考虑不周，注意力分散。" },
    { name: "魔术师 · The Magician", upright: "意志力，强大的能力，技巧，资源充沛，精神集中，无限可能。", reversed: "欺骗，狡诈，诡计，浪费的天赋，幻象。" },
    { name: "女祭司 · The High Priestess", upright: "无意识，直觉，灵性，高层次的力量，遵循内心的声音。", reversed: "被压抑的直觉，隐藏的动机，肤浅，迷惑，认知失调。" },
    { name: "女皇 · The Empress", upright: "神圣的女性，官能，丰饶，呵护，抚育，创造力，美丽，自然，富足。", reversed: "不安，忽视，强势，令人窒息的关心，缺少成长，缺少进步，沉闷。" },
    { name: "皇帝 · The Emperor", upright: "稳定，有结构，保护，权威，统治，掌控，实践，精神集中，纪律。", reversed: "暴君，专横，死板，固执，缺少纪律，鲁莽，不稳定的权力关系，缺乏控制力，官僚主义。" },
    { name: "教皇 · The Hierophant", upright: "传统，社会团体，保守主义，从众，教育，知识，信仰。", reversed: "叛逆，反抗，反传统，独树一帜，忽视，失控，新的方案。" },
    { name: "恋人 · The Lovers", upright: "爱，联合，伙伴，情感关系，选择，浪漫，平衡，协同，和谐。", reversed: "不和谐，失衡，冲突，分离，冷淡，不好的选择，犹豫不定，缺乏或无效沟通，逃避责任。" },
    { name: "战车 · The Chariot", upright: "成功，野心，决心，意志力，控制力，自律，精神集中，克服困难。", reversed: "强行，漫无方向，失控，无力，侵略性，障碍，意志不坚，执迷不悟，缺乏动机。" },
    { name: "力量 · Strength", upright: "勇气，自信，同情心，决心，坚韧，冷静，自控。", reversed: "自我怀疑，弱点，低自信，不足，懦弱，愤怒，恐惧，抑郁，嫉妒，不安。" },
    { name: "隐者 · The Hermit", upright: "自省，沉思，独处，远离尘世，探寻自我，导师。", reversed: "寂寞，孤立，离群索居，社交恐惧，冷淡，回归社会。" },
    { name: "命运之轮 · Wheel of Fortune", upright: "变化，轮回，命运，重要时刻，好运，意外事件，机遇。", reversed: "厄运，失控，不好的变化，延迟，不适应。" },
    { name: "正义 · Justice", upright: "正义，报应，后果，责任，法律，真相，诚实，正直，因果。", reversed: "不正义，惩罚，谎言，腐败，不公，逃避责任。" },
    { name: "倒吊人 · The Hanged Man", upright: "牺牲，等待，悬而未定，缺少方向，转换视角，沉思，智慧。", reversed: "拖延，不感兴趣，停滞，拒绝牺牲，僵局，冷漠，无谓的牺牲。" },
    { name: "死亡 · Death", upright: "终局，改变，放手，断舍离，轮回，新生。", reversed: "惧怕改变，重蹈覆辙，抗拒改变，停滞，腐败。" },
    { name: "节制 · Temperance", upright: "平衡，耐心，中庸，冷静，和谐，安宁，克己。", reversed: "失衡，冗余，极端，不和谐，鲁莽，匆忙，焦虑。" },
    { name: "恶魔 · The Devil", upright: "对立，成瘾，偏执，依赖，过度，无力，困境，空虚，纵欲，享乐主义，失控，自毁。", reversed: "独立，自由，启示，释放，重寻力量，重获控制，克服困难。" },
    { name: "塔 · The Tower", upright: "灾难，毁灭，倾覆，创伤，巨变，混沌。", reversed: "避免灾难，苟延残喘，抗拒改变，近在眼前的灾难，生还。" },
    { name: "星星 · The Stars", upright: "希望，灵感，乐观，信念，重生，治愈，精神焕发。", reversed: "绝望，失落，悲观，缺乏信念，沮丧，不自信，缺乏动力，缺乏热情。" },
    { name: "月亮 · The Moon", upright: "幻象，直觉，不确定，迷惑，复杂，秘密，潜意识，神秘，隐藏的真相。", reversed: "恐惧，欺骗，焦虑，误会，曲解，识破幻觉，清晰。" },
    { name: "太阳 · The Sun", upright: "幸福，成功，乐观，生命力，快乐，自信，真相，富饶，光明，热情。", reversed: "被阻碍的幸福，过度热情，悲观，不切实际，自负，过度乐观，无趣。" },
    { name: "审判 · Judgement", upright: "自省，觉醒，新生，目的，思索，承认。", reversed: "自我怀疑，对自我认知不明，不长进，自我厌恶。" },
    { name: "世界 · The World", upright: "完整，完美，归属感，和谐，成就，满足，涅槃。", reversed: "未完成，无果，缺失感，空虚。" },

    // ================= 小阿卡纳：权杖 (14张) =================
    { name: "权杖1 · Ace of Wands", upright: "灵感，创造力，新的动力，热情，能量。", reversed: "拖延，瓶颈，缺乏热情，缺乏能量，迟疑，灵感枯竭。" },
    { name: "权杖2 · Two of Wands", upright: "计划，做决定，脱离舒适圈，冒险，进步，探索，发现。", reversed: "恶劣的计划，过度思考，不采取行动，保守，避免风险。" },
    { name: "权杖3 · Three of Wands", upright: "动力，自信，扩张，成长，远见，前程，机会。", reversed: "限制，缺少进步，障碍，滞后，烦闷，挑战。" },
    { name: "权杖4 · Four of Wands", upright: "家庭，团聚，社区，关系良好，休憩。", reversed: "缺乏沟通，不稳定，亲友间的冲突。" },
    { name: "权杖5 · Five of Wands", upright: "竞争，冲突，敌对，示威。", reversed: "避免冲突，求同存异。" },
    { name: "权杖6 · Six of Wands", upright: "胜利，受尊重，认可，公开赞誉，成就。", reversed: "自我怀疑，缺少认可，惩罚。" },
    { name: "权杖7 · Seven of Wands", upright: "坚持立场，防御，维持控制。", reversed: "放弃，自信破碎，精疲力竭。" },
    { name: "权杖8 · Eight of Wands", upright: "迅速的行动，进展，速战速决，快速决策，一往无前。", reversed: "障碍，等候，减缓。" },
    { name: "权杖9 · Nine of Wands", upright: "坚韧，最后一搏，竭尽全力。", reversed: "枯竭，疲惫，油尽灯枯。" },
    { name: "权杖10 · Ten of Wands", upright: "成就，责任，负担。", reversed: "缺乏优先度，无谓的负担，无法把责任分配给他人。" },
    { name: "权杖侍从 · Page of Wands", upright: "探索，激动，自由，灵感。", reversed: "缺少方向，负能量，受限制，无计划。" },
    { name: "权杖骑士 · Knight of Wands", upright: "行动，冒险，无畏，将灵感化为现实，不切实际。", reversed: "愤怒，冲动，鲁莽，不顾后果。" },
    { name: "权杖皇后 · Queen of Wands", upright: "勇气，魅力，领导力，坚定，内在的力量。", reversed: "自私，嫉妒，专横，愤怒，仇恨。" },
    { name: "权杖国王 · King of Wands", upright: "大局观，领导，克服困难，远见。", reversed: "冲动，激进的目标，暴戾，强横，鲁莽，不切实际。" },

    // ================= 小阿卡纳：圣杯 (14张) =================
    { name: "圣杯1 · Ace of Cups", upright: "情感充沛，创造力，新鲜的情感。", reversed: "浪费的情感，被阻碍的创造力，空虚。" },
    { name: "圣杯2 · Two of Cups", upright: "联合，伙伴，合二为一，平衡的情感，能量，激情，性爱。", reversed: "不平衡，沟通破裂，紧张的关系。" },
    { name: "圣杯3 · Three of Cups", upright: "友谊，社交，快乐。", reversed: "盲从，从众，独处。" },
    { name: "圣杯4 · Four of Cups", upright: "冷漠，自省，解离。", reversed: "无聊，理所当然，冷漠无情。" },
    { name: "圣杯5 · Five of Cups", upright: "失去，悲恸，失望，失落，残存的希望。", reversed: "接受，继续生活，找到内心的宁静，疗愈。" },
    { name: "圣杯6 · Six of Cups", upright: "怀念，重逢，美好的回忆，过去与现在的交会。", reversed: "抗拒改变，执着于过去，不切实际。" },
    { name: "圣杯7 · Seven of Cups", upright: "众多的选择，幻想，幻象，潜藏的危机。", reversed: "诱惑，多样性，迷惑，无法理性思考。" },
    { name: "圣杯8 · Eight of Cups", upright: "远离，幻灭，不满足，失落，抛弃，止损。", reversed: "迷惑，畏惧未知，畏惧失去，犹豫不决。" },
    { name: "圣杯9 · Nine of Cups", upright: "舒适，情绪稳定，奢侈，自满，洋洋得意。", reversed: "贪婪，骄傲自大，不满足。" },
    { name: "圣杯10 · Ten of Cups", upright: "平静，满足，归属感，幸福。", reversed: "破碎的梦，家庭不谐，恶劣的关系，冲突。" },
    { name: "圣杯侍从 · Page of Cups", upright: "惊喜，内在孩童，想象，潜意识。", reversed: "不成熟，逃避现实，缺乏创造力。" },
    { name: "圣杯骑士 · Knight of Cups", upright: "调解，化情绪为行动，浪漫，魅力，追寻完美和善的梦想。", reversed: "虚荣，回避冲突，阿谀奉承，迷失，情绪失控。" },
    { name: "圣杯皇后 · Queen of Cups", upright: "友善，冷静，平和，同情心。", reversed: "冷漠，不安，依赖，情绪不稳定。" },
    { name: "圣杯国王 · King of Cups", upright: "同情心，自控力，智慧，慷慨。", reversed: "操控人心，喜怒无常，欺骗，失控。" },

    // ================= 小阿卡纳：宝剑 (14张) =================
    { name: "宝剑1 · Ace of Swords", upright: "突破，力量，思维敏锐。", reversed: "迷惑，残忍，混乱。" },
    { name: "宝剑2 · Two of Swords", upright: "艰难的决定，犹豫不决，僵局。", reversed: "双输，更小的损失，没有正确答案，困惑。" },
    { name: "宝剑3 · Three of Swords", upright: "心碎，折磨，绝望，背叛，孤独，牺牲。", reversed: "康复，原谅，继续前行。" },
    { name: "宝剑4 · Four of Swords", upright: "休息，疗愈，康复。", reversed: "不安，疲倦，压力。" },
    { name: "宝剑5 · Five of Swords", upright: "肆无忌惮的野心，不计代价的胜利，狡诈，对手的仇恨。", reversed: "长存的仇恨，希望和解，希望原谅。" },
    { name: "宝剑6 · Six of Swords", upright: "过渡，抛下过往，继续前行。", reversed: "情感包袱，未解决的问题，抗拒改变。" },
    { name: "宝剑7 · Seven of Swords", upright: "欺瞒，狡诈，视而不见。", reversed: "改过自新，希望改变，浪子回头。" },
    { name: "宝剑8 · Eight of Swords", upright: "囚禁，无力，自我放逐，自认是受害者。", reversed: "悦纳自我，新的视角，自由，自省。" },
    { name: "宝剑9 · Nine of Swords", upright: "焦虑，绝望，梦魇。", reversed: "恐惧，缺乏客观视角，绝望。" },
    { name: "宝剑10 · Ten of Swords", upright: "遭受背叛，失败。", reversed: "复苏，重拾活力，不可避免的终局。" },
    { name: "宝剑侍从 · Page of Swords", upright: "好奇心，不息，精神力，热情。", reversed: "匆忙，放空话。" },
    { name: "宝剑骑士 · Knight of Swords", upright: "目标，速度，野心，决心。", reversed: "漫无目的，不顾后果，不可预测。" },
    { name: "宝剑皇后 · Queen of Swords", upright: "独特视角，冷静，独立，敏锐，有条理，城府。", reversed: "冷血，残忍，辛辣。" },
    { name: "宝剑国王 · King of Swords", upright: "智慧，权力，荣誉，真相，冷静。", reversed: "操控人心，残酷，批评家，冷酷无情，自私，利用他人。" },

    // ================= 小阿卡纳：星币 (14张) =================
    { name: "星币1 · Ace of Pentacles", upright: "机会，繁荣，创业。", reversed: "失去的机会。" },
    { name: "星币2 · Two of Pentacles", upright: "平衡，计划，适应改变。", reversed: "失衡，杂乱无章，不知所措。" },
    { name: "星币3 · Three of Pentacles", upright: "团队合作，建设，卓有成效。", reversed: "缺少合作，杂乱无章，人际矛盾，竞争。" },
    { name: "星币4 · Four of Pentacles", upright: "保守，安全，节俭。", reversed: "贪婪，吝啬，占有欲。" },
    { name: "星币5 · Five of Pentacles", upright: "需求，贫困，不安，艰难的时节，潜在的帮助。", reversed: "恢复，重新繁荣，孤立。" },
    { name: "星币6 · Six of Pentacles", upright: "慈善，慷慨，分享，理解，同情。", reversed: "自私，吝啬，负债，拒绝分享。" },
    { name: "星币7 · Seven of Pentacles", upright: "认真负责，毅力，勤勉，专注。", reversed: "徒劳无功，注意力分散，浪费的努力，烦闷。" },
    { name: "星币8 · Eight of Pentacles", upright: "教育，学徒，成就，努力。", reversed: "注意力分散，没有目标，没有动力。" },
    { name: "星币9 · Nine of Pentacles", upright: "劳动果实，独立，努力后的收获，富庶。", reversed: "失误，工作狂，挫折，徒劳无功。" },
    { name: "星币10 · Ten of Pentacles", upright: "遗产，传承，巅峰，成就感，满足。", reversed: "失败，不稳定，缺乏资源，一无所获。" },
    { name: "星币侍从 · Page of Pentacles", upright: "梦想，热情，新的机会，创业。", reversed: "白日梦，不切实际，懒惰。" },
    { name: "星币骑士 · Knight of Pentacles", upright: "努力，奉献，日复一日的劳作，效率，勤劳。", reversed: "懒惰，偏执，徒劳无功，短视。" },
    { name: "星币皇后 · Queen of Pentacles", upright: "实干，物质享受，经济稳定，家庭平和。", reversed: "生活和工作的不平衡，强横，徒劳无功。" },
    { name: "星币国王 · King of Pentacles", upright: "富饶，有效率，责任心，稳定，安全。", reversed: "贪婪，物质享受，感官诱惑。" }
];

const drawBtn = document.getElementById("drawBtn");
const questionInput = document.getElementById("questionInput");
const resultQuestion = document.getElementById("resultQuestion");
const spreadReading = document.getElementById("spreadReading");
const hint = document.getElementById("hint");

let isDrawing = false;

// 随机抽取一张不重复的牌
function drawUniqueCard(excludeIndices) {
    let randomIndex;
    let card;
    do {
        randomIndex = Math.floor(Math.random() * TAROT_CARDS.length);
        card = TAROT_CARDS[randomIndex];
    } while (excludeIndices.includes(randomIndex));
    return { card, index: randomIndex, isReversed: Math.random() < 0.5 };
}

async function drawThreeCardSpread() {
    if (isDrawing) return;
    isDrawing = true;
    drawBtn.disabled = true;
    spreadReading.style.display = "none";
    spreadReading.innerHTML = "";

    const userQuestion = questionInput.value.trim();
    if (userQuestion) {
        resultQuestion.textContent = `🔮 针对你的问题：“${userQuestion}”`;
    } else {
        resultQuestion.textContent = `🔮 你未填写具体问题，这是一次命运指引。`;
    }

    // 重置三张牌的显示状态
    const innerIds = ['cardInnerPast', 'cardInnerPresent', 'cardInnerFuture'];
    innerIds.forEach(id => {
        const el = document.getElementById(id);
        el.classList.remove("is-flipped");
        el.querySelector(".card-name").textContent = "";
        el.querySelector(".card-position").textContent = "";
        el.querySelector(".card-front").classList.remove("is-reversed");
    });

    const drawnCards = [];
    const usedIndices = [];

    // 依次抽牌、翻转
    for (let i = 0; i < 3; i++) {
        const { card, index, isReversed } = drawUniqueCard(usedIndices);
        usedIndices.push(index);
        drawnCards.push({ card, isReversed });

        setTimeout(() => {
            const innerEl = document.getElementById(innerIds[i]);
            const frontEl = innerEl.querySelector(".card-front");
            
            innerEl.querySelector(".card-name").textContent = card.name;
            innerEl.querySelector(".card-position").textContent = isReversed ? "逆位" : "正位";
            
            if (isReversed) frontEl.classList.add("is-reversed");
            
            innerEl.classList.add("is-flipped");
        }, i * 800); // 错开时间依次翻开
    }

    // 等待所有牌翻开后，请求 AI
    setTimeout(async () => {
        hint.textContent = "正在召唤 AI 结合三张牌为你解析...";
        spreadReading.style.display = "block";
        spreadReading.innerHTML = "✨ <strong>星象连接中，请稍候...</strong>";

        const positions = ['过去', '现在', '未来'];
        const cardDetails = drawnCards.map((d, i) => 
            `【${positions[i]}】牌名：${d.card.name}，状态：${d.isReversed ? '逆位' : '正位'}。牌意：${d.isReversed ? d.card.reversed : d.card.upright}`
        ).join('\n');

        // 请求本地后端
        try {
            const response = await fetch('http://localhost:3000/api/reading', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ question: userQuestion, cardDetails: cardDetails })
            });
            const data = await response.json();
            
            if (data.success) {
                // 将 AI 返回的换行符转成 HTML 换行
                spreadReading.innerHTML = `<strong>🤖 AI 占卜师综合解读：</strong><br><br>${data.reading.replace(/\n/g, '<br>')}`;
            } else {
                spreadReading.innerHTML = "⚠️ AI 解析失败，请检查后端配置。";
            }
        } catch (error) {
            console.error('请求后端失败:', error);
            spreadReading.innerHTML = "⚠️ 无法连接本地后端，请确保黑窗口（node server.js）正在运行！";
        }

        hint.textContent = "解读完毕，可再次抽牌";
        isDrawing = false;
        drawBtn.disabled = false;
        drawBtn.textContent = "再抽一次";
    }, 2500); // 等 2.5 秒让牌翻完
}

drawBtn.addEventListener("click", drawThreeCardSpread);