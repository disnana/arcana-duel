// 144 original cards: eight combo families, eighteen cards per family.
// Registration order is stable; this block occupies IDs 112–255.
const AM = (theme, rarity, role, tags = []) => ({theme, rarity, role, tags});

// 毒: 持ち続ける・移す・解毒する、三つの出口を持つ資源。
N('微量投与','🧪',0,U,'自分に毒3。盾5を得る。',a=>{gain(a,'poison',3);gain(a,'shield',5)},AM('poison','normal','setup',['shield']));
N('毒液採取','🧫',1,S,'自分に毒4。1枚引く。',a=>{gain(a,'poison',4);draw(a,1)},AM('poison','normal','setup',['draw']));
N('解毒収入','🪙',1,S,'自分の毒を最大6消費。消費値÷2（切り上げ）の魔力を得る。',a=>mana(a,Math.ceil(spend(a,'poison',6)/2)),AM('poison','normal','payoff',['energy']));
N('腐食の針','🪡',1,A,'3ダメージ。敵に毒2。',(a,b)=>{hit(a,b,3);gain(b,'poison',2)},AM('poison','normal','setup',['attack']));
N('毒見の杯','🍷',1,D,'自分に毒2。HP8回復。',a=>{gain(a,'poison',2);heal(a,8)},AM('poison','normal','support',['heal']));
N('汚染の共有','☣️',1,S,'自分の毒の半分（切り捨て）を敵へ移す。',(a,b)=>gain(b,'poison',spend(a,'poison',Math.floor(a.poison/2))),AM('poison','normal','payoff',['transfer']));
N('菌糸の保管庫','🍄',1,D,'自分の毒×2の盾を得る（最大24）。毒は消費しない。',a=>gain(a,'shield',Math.min(24,a.poison*2)),AM('poison','normal','support',['shield']));
N('病原の複利','🦠',2,R,'以後、自分のターン終了時に自分の毒+2。',a=>rule(a,'end','poison',2),AM('poison','rare','setup',['rule']));
N('蛇の抜け殻','🐍',1,S,'自分の毒を全消費。同量のHP回復と盾を得る。',a=>{let n=spend(a,'poison',a.poison);heal(a,n);gain(a,'shield',n)},AM('poison','rare','payoff',['heal','shield']));
N('感染証明','🧾',1,S,'敵の毒が5以上なら3枚、それ以外は1枚引く。',(a,b)=>draw(a,b.poison>=5?3:1),AM('poison','rare','support',['draw']));
N('腐蝕融解','🫠',2,S,'敵の毒を最大6消費。消費値×3の敵盾を削り、消費値×2の通常攻撃。',(a,b)=>{let n=spend(b,'poison',6);spend(b,'shield',n*3);hit(a,b,n*2)},AM('poison','rare','payoff',['shield','attack']));
N('毒針仕込み','📌',2,R,'以後、自分が通常攻撃するたび敵に毒1。',a=>rule(a,'attack','poison',1,'enemy'),AM('poison','rare','setup',['chain','rule']));
N('無菌室','🧼',1,S,'双方の毒を全て消す。合計値の半分（切り捨て）だけHP回復。',(a,b)=>{let n=spend(a,'poison',a.poison)+spend(b,'poison',b.poison);heal(a,Math.floor(n/2))},AM('poison','rare','support',['heal']));
N('解毒拒否','💊',2,R,'以後、自分のHPが実際に回復するたび敵に毒2。',a=>rule(a,'heal','poison',2,'enemy'),AM('poison','epic','setup',['heal','rule']));
N('毒の等分','⚖️',1,U,'双方の毒を合計して再配分。自分に半分切り捨て、敵に残り。',(a,b)=>{let n=a.poison+b.poison;a.poison=Math.floor(n/2);b.poison=n-a.poison},AM('poison','epic','support',['transfer']));
N('毒牙の再利用','🦷',2,X,'自分に毒4。捨て札の最後の2枚を手札へ。',a=>{gain(a,'poison',4);recover(a,2)},AM('poison','epic','setup',['grave']));
N('流行の連鎖','🧬',2,S,'自分の毒を最大4消費。敵に消費値×2の毒、眷属を消費値÷2体（切り捨て）。',(a,b)=>{let n=spend(a,'poison',4);gain(b,'poison',n*2);gain(a,'minions',Math.floor(n/2))},AM('poison','epic','payoff',['summon']));
N('万毒帰一','🌌',3,X,'双方の毒を全消費。合計×2を敵へ強制ダメージ。その後、自分に毒5。',(a,b)=>{let n=spend(a,'poison',a.poison)+spend(b,'poison',b.poison);force(b,n*2);gain(a,'poison',5)},AM('poison','legend','payoff',['force']));

// 借金: 次のターンの請求を、盾・攻撃・召喚へ組み替える。
N('貸付窓口','🏧',0,U,'魔力3を得る。自分に借金12。',a=>{mana(a,3);gain(a,'debt',12)},AM('debt','normal','setup',['energy']));
N('延滞の盾','🛡️',1,D,'自分の借金×2の盾を得る（最大30）。借金は消費しない。',a=>gain(a,'shield',Math.min(30,a.debt*2)),AM('debt','normal','support',['shield']));
N('返済準備','🧮',1,S,'自分の借金を8減らす。1枚引く。',a=>{spend(a,'debt',8);draw(a,1)},AM('debt','normal','support',['draw']));
N('割賦変換','🔋',1,S,'自分の借金を最大6消費。同量の蓄電を得る。',a=>gain(a,'charge',spend(a,'debt',6)),AM('debt','normal','payoff',['charge']));
N('取り立ての針','📍',1,A,'4＋敵の借金÷3（切り捨て）のダメージ。',(a,b)=>hit(a,b,4+Math.floor(b.debt/3)),AM('debt','normal','payoff',['attack']));
N('赤字帳簿','📕',0,U,'自分に借金6。1枚引く。',a=>{gain(a,'debt',6);draw(a,1)},AM('debt','normal','setup',['draw']));
N('債務の入替','🔁',1,S,'自分と敵の借金を交換する。',(a,b)=>{[a.debt,b.debt]=[b.debt,a.debt]},AM('debt','normal','payoff',['transfer']));
N('利息だけ払う','💳',1,S,'自分の借金を最大6消費。消費値÷2の強制自傷と魔力獲得（端数切り上げ）。',a=>{let n=Math.ceil(spend(a,'debt',6)/2);force(a,n);mana(a,n)},AM('debt','rare','payoff',['blood','energy']));
N('担保預金','🏦',1,D,'自分の盾を最大12消費。その2倍だけ自分の借金を減らす。',a=>spend(a,'debt',spend(a,'shield',12)*2),AM('debt','rare','support',['shield']));
N('連帯保証','🤝',1,U,'双方に借金10。自分に盾10。',(a,b)=>{gain(a,'debt',10);gain(b,'debt',10);gain(a,'shield',10)},AM('debt','rare','setup',['shield']));
N('信用創造','📝',2,R,'自分に借金8。以後、自分が1枚捨てるたび魔力1。',a=>{gain(a,'debt',8);rule(a,'discard','mana',1)},AM('debt','rare','setup',['grave','energy','rule']));
N('債務の毒物化','🧪',2,S,'自分の借金を全消費。消費値÷4（切り上げ）の毒を自分に付ける。',a=>gain(a,'poison',Math.ceil(spend(a,'debt',a.debt)/4)),AM('debt','rare','support',['poison']));
N('現物決済','⚡',1,S,'自分の蓄電を全消費。消費値×3の借金を減らし、1枚引く。',a=>{spend(a,'debt',spend(a,'charge',a.charge)*3);draw(a,1)},AM('debt','rare','support',['charge','draw']));
N('取り立て委託','📮',2,R,'自分に借金12。以後、自分のターン終了時に敵へ強制4ダメージ。',a=>{gain(a,'debt',12);rule(a,'end','force',4,'enemy')},AM('debt','epic','setup',['force','rule']));
N('債権担保召喚','📜',2,S,'自分の借金を最大24消費。消費値÷6体（切り捨て）の眷属を得る。',a=>gain(a,'minions',Math.floor(spend(a,'debt',24)/6)),AM('debt','epic','payoff',['summon']));
N('連鎖倒産','🏚️',3,X,'双方の借金を全消費。合計値を敵へ、合計値÷3（切り捨て）を自分へ強制ダメージ。',(a,b)=>{let n=spend(a,'debt',a.debt)+spend(b,'debt',b.debt);force(b,n);force(a,Math.floor(n/3))},AM('debt','epic','payoff',['blood','force']));
N('債務粉砕','🔨',2,A,'6＋自分の借金÷2（切り捨て）のダメージ。その後、自分に借金5。',(a,b)=>{hit(a,b,6+Math.floor(a.debt/2));gain(a,'debt',5)},AM('debt','epic','payoff',['attack']));
N('免責特約','🕊️',3,X,'自分の借金を全消費し同量HP回復。消費20以上なら強制致死を一度耐える。',a=>{let n=spend(a,'debt',a.debt);heal(a,n);if(n>=20)a.forceGuard=1},AM('debt','legend','payoff',['heal','guard']));

// 自傷: 支払ったHPは戻せても、受けた痛みの価値は失われない。
N('採血契約','💉',0,U,'自分に強制4ダメージ。1枚引く。',a=>{force(a,4);draw(a,1)},AM('blood','normal','setup',['draw']));
N('痛みの研磨','💎',1,B,'自分に強制5ダメージ。集中8を得る。',a=>{force(a,5);gain(a,'focus',8)},AM('blood','normal','setup',['attack']));
N('傷口の防壁','🩹',1,D,'自分に強制4ダメージ。盾14を得る。',a=>{force(a,4);gain(a,'shield',14)},AM('blood','normal','support',['shield']));
N('赤い糸','🧵',1,A,'自分に強制3ダメージ。生存していれば敵へ8ダメージ。',(a,b)=>{force(a,3);if(a.hp>0)hit(a,b,8)},AM('blood','normal','setup',['attack']));
N('瀕死の着想','💡',0,S,'HPが最大の3分の1以下なら2枚引く。それ以外は強制4自傷し1枚引く。',a=>{if(a.hp<=a.max/3)draw(a,2);else{force(a,4);draw(a,1)}},AM('blood','normal','support',['draw']));
N('傷の勲章','🎖️',1,B,'このターンのHP損失÷4（切り捨て）の攻撃力を得る（最大6）。',a=>gain(a,'power',Math.min(6,Math.floor(a.damageTaken/4))),AM('blood','normal','payoff',['power']));
N('応急接合','🪡',1,D,'このターンのHP損失の半分（切り捨て）を回復。1枚引く。',a=>{heal(a,Math.floor(a.damageTaken/2));draw(a,1)},AM('blood','normal','support',['heal','draw']));
N('輸血交換','🩸',1,S,'自分に強制6。敵HPを6回復し、自分に盾20。',(a,b)=>{force(a,6);heal(b,6);gain(a,'shield',20)},AM('blood','rare','support',['heal','shield']));
N('遺言の前借り','📃',0,U,'自分に強制9ダメージ。次ターン魔力+3、予兆2を得る。',a=>{force(a,9);gain(a,'boost',3);gain(a,'omen',2)},AM('blood','rare','setup',['energy','omen']));
N('傷跡収集','🧷',2,R,'以後、自分がHPを失うたび蓄電2を得る。',a=>rule(a,'hurt','charge',2),AM('blood','rare','setup',['charge','rule']));
N('逆上の帳簿','📓',2,R,'以後、自分がHPを失うたび予兆2を得る。',a=>rule(a,'hurt','omen',2),AM('blood','rare','setup',['omen','rule']));
N('深紅の回路','🔌',2,R,'魔力4を得る。以後、自分が通常攻撃するたび強制2自傷。',a=>{mana(a,4);rule(a,'attack','force',2)},AM('blood','rare','setup',['chain','energy','rule']));
N('命の小銭','🪙',1,S,'HPの一の位だけHPを減らす（最低1は残す）。減少値÷3（切り上げ）の魔力。',a=>{let n=Math.min(a.hp-1,a.hp%10);setHP(a,a.hp-n);mana(a,Math.ceil(n/3))},AM('blood','rare','payoff',['numeric','energy']));
N('生還の証','🎗️',1,D,'HPが最大の4分の1以下ならHP10回復と盾10。それ以外は1枚引く。',a=>{if(a.hp<=a.max/4){heal(a,10);gain(a,'shield',10)}else draw(a,1)},AM('blood','epic','support',['heal','shield']));
N('血判の契約','🩸',2,R,'以後、自分がHPを失うたび敵へ強制3ダメージ。',a=>rule(a,'hurt','force',3,'enemy'),AM('blood','epic','setup',['force','rule']));
N('満身創痍','🚩',3,A,'8＋このターンの自分のHP損失×2のダメージ。',(a,b)=>hit(a,b,8+a.damageTaken*2),AM('blood','epic','payoff',['attack']));
N('生命の予約','📅',1,X,'自分のHPを半分（切り上げ）へ変更。減少値÷6（切り捨て）の魔力を得る。',a=>{let n=Math.floor(a.hp/2);setHP(a,a.hp-n);mana(a,Math.floor(n/6))},AM('blood','epic','setup',['numeric','energy']));
N('赤字の英雄','🦸',3,X,'自分のHPを1に変更。今回失ったHP＋12の通常攻撃。',(a,b)=>{let n=Math.max(0,a.hp-1);setHP(a,1);hit(a,b,n+12)},AM('blood','legend','payoff',['attack','rewrite']));

// 爆弾: 即起爆、郵送、解体、熱への変換を使い分ける。
N('導火線の種','🧨',0,U,'自分に爆弾1個。1枚引く。',a=>{gain(a,'bomb',1);draw(a,1)},AM('bomb','normal','setup',['draw']));
N('起爆剤','🔥',1,S,'敵に爆弾1個。自分に熱3。',(a,b)=>{gain(b,'bomb',1);gain(a,'heat',3)},AM('bomb','normal','setup',['heat']));
N('防爆シート','🧯',1,D,'盾12を得る。自分に爆弾1個。',a=>{gain(a,'shield',12);gain(a,'bomb',1)},AM('bomb','normal','support',['shield']));
N('爆薬売却','🪙',1,S,'自分の爆弾を1個消費。消費できたら魔力2と1ドロー。',a=>{if(spend(a,'bomb',1)){mana(a,2);draw(a,1)}},AM('bomb','normal','payoff',['energy','draw']));
N('計時装置','⏱️',1,B,'敵に爆弾1個。自分に予兆2。',(a,b)=>{gain(b,'bomb',1);gain(a,'omen',2)},AM('bomb','normal','setup',['omen']));
N('信管の切断','✂️',1,D,'自分の爆弾を1個消費。消費できたらHP5回復と盾5。',a=>{if(spend(a,'bomb',1)){heal(a,5);gain(a,'shield',5)}},AM('bomb','normal','support',['heal','shield']));
N('連鎖点火','🕯️',1,S,'敵の爆弾を1個消費できれば強制10。それ以外は通常3ダメージ。',(a,b)=>{if(spend(b,'bomb',1))force(b,10);else hit(a,b,3)},AM('bomb','normal','payoff',['force']));
N('地雷原の招待','💌',1,U,'双方に爆弾1個。自分は2枚引く。',(a,b)=>{gain(a,'bomb',1);gain(b,'bomb',1);draw(a,2)},AM('bomb','rare','setup',['draw']));
N('着火の刻印','♨️',2,R,'以後、自分の通常攻撃のたび敵に熱2。',a=>rule(a,'attack','heat',2,'enemy'),AM('bomb','rare','setup',['heat','chain','rule']));
N('解体研究','🔬',2,R,'自分に爆弾1個。以後、自分のターン終了時に予兆2。',a=>{gain(a,'bomb',1);rule(a,'end','omen',2)},AM('bomb','rare','setup',['omen','rule']));
N('爆風の収集','🌪️',2,R,'以後、自分がHPを失うたび自分に熱3。',a=>rule(a,'hurt','heat',3),AM('bomb','rare','setup',['blood','heat','rule']));
N('爆薬密輸','🚚',1,S,'自分の爆弾を全消費。半数（切り上げ）を敵に設置し、自分に消費数×3の熱。',(a,b)=>{let n=spend(a,'bomb',a.bomb);gain(b,'bomb',Math.ceil(n/2));gain(a,'heat',n*3)},AM('bomb','rare','payoff',['heat','transfer']));
N('不発弾の回収','🛠️',1,S,'敵の爆弾を全消費。1個につき自分に蓄電4と盾3。',(a,b)=>{let n=spend(b,'bomb',b.bomb);gain(a,'charge',n*4);gain(a,'shield',n*3)},AM('bomb','rare','support',['charge','shield']));
N('火薬の配当','📦',2,R,'以後、自分が1枚捨てるたび敵に熱2。',a=>rule(a,'discard','heat',2,'enemy'),AM('bomb','epic','setup',['grave','heat','rule']));
N('安全距離','📏',2,S,'自分の熱を全消費し、消費値×2の盾。自分に爆弾1個。',a=>{gain(a,'shield',spend(a,'heat',a.heat)*2);gain(a,'bomb',1)},AM('bomb','epic','support',['heat','shield']));
N('熱誘導ミサイル','🚀',2,A,'自分の熱を全消費し、3＋消費値の攻撃。敵に消費値÷6個（切り捨て）の爆弾。',(a,b)=>{let n=spend(a,'heat',a.heat);hit(a,b,3+n);gain(b,'bomb',Math.floor(n/6))},AM('bomb','epic','payoff',['heat','attack']));
N('爆薬共鳴','📣',2,X,'双方へ、場にある爆弾の合計個数×5の強制ダメージ。爆弾は残る。',(a,b)=>{let n=(a.bomb+b.bomb)*5;force(a,n);force(b,n)},AM('bomb','epic','payoff',['blood','force']));
N('秒針の支配','🕰️',3,X,'双方の爆弾を全消費し、合計個数×10を敵へ強制ダメージ。自分に熱8。',(a,b)=>{let n=spend(a,'bomb',a.bomb)+spend(b,'bomb',b.bomb);force(b,n*10);gain(a,'heat',8)},AM('bomb','legend','payoff',['heat','force']));

// 盾: 守備値を、売却・治療・召喚・反撃の材料にする。
N('紙の要塞','📄',0,D,'盾7を得る。自分に脆弱1。',a=>{gain(a,'shield',7);gain(a,'vuln',1)},AM('shield','normal','setup',['blood']));
N('借り物の鎧','🦺',1,D,'盾18を得る。自分に借金8。',a=>{gain(a,'shield',18);gain(a,'debt',8)},AM('shield','normal','setup',['debt']));
N('防具の換金','💰',0,S,'自分の盾を全消費。消費値÷6（切り捨て）の魔力を得る。',a=>mana(a,Math.floor(spend(a,'shield',a.shield)/6)),AM('shield','normal','payoff',['energy']));
N('棘の折返し','🌵',1,D,'盾6と反射3を得る。',a=>{gain(a,'shield',6);gain(a,'reflect',3)},AM('shield','normal','support',['reflect']));
N('守勢の刃','🗡️',1,A,'4＋自分の盾÷3（切り捨て）のダメージ。盾は消費しない。',(a,b)=>hit(a,b,4+Math.floor(a.shield/3)),AM('shield','normal','payoff',['attack']));
N('盾の補修','🔧',1,D,'6＋自分の装甲×2の盾を得る。',a=>gain(a,'shield',6+a.armor*2),AM('shield','normal','support',['armor']));
N('角を削る','🔨',1,S,'自分の盾を最大6消費。消費値×2の集中を得る。',a=>gain(a,'focus',spend(a,'shield',6)*2),AM('shield','normal','payoff',['attack']));
N('鎧の脱皮','🪶',1,S,'自分の盾を全消費。消費値÷5（切り捨て）の再生を得る。',a=>gain(a,'regen',Math.floor(spend(a,'shield',a.shield)/5)),AM('shield','rare','payoff',['heal']));
N('装甲鋳造','⚒️',2,B,'盾が12以上なら盾12を消費して装甲+3。それ以外は盾6。',a=>{if(a.shield>=12){spend(a,'shield',12);gain(a,'armor',3)}else gain(a,'shield',6)},AM('shield','rare','setup',['armor']));
N('盾の贈り物','🎁',0,U,'敵に盾15。自分の魔力+2。',(a,b)=>{gain(b,'shield',15);mana(a,2)},AM('shield','rare','setup',['energy']));
N('鏡面借用','🪞',1,S,'敵の盾の半分（切り捨て）だけ自分の反射を増やす。敵の盾は残る。',(a,b)=>gain(a,'reflect',Math.floor(b.shield/2)),AM('shield','rare','payoff',['reflect']));
N('破城の徴税','🏰',1,S,'敵の盾を最大20消費。消費値の半分（切り捨て）を敵へ強制し、自分の盾にもする。',(a,b)=>{let n=Math.floor(spend(b,'shield',20)/2);force(b,n);gain(a,'shield',n)},AM('shield','rare','payoff',['force']));
N('守護の記録','📘',2,R,'以後、自分が1枚引くたび盾2。',a=>rule(a,'draw','shield',2),AM('shield','rare','setup',['draw','rule']));
N('無抵抗の反撃','🪧',2,R,'自分の攻撃力を3減らす。以後、自分がHPを失うたび盾6。',a=>{spend(a,'power',3);rule(a,'hurt','shield',6)},AM('shield','epic','setup',['blood','rule']));
N('防壁連結','🧱',2,S,'双方の盾を合計し半分ずつ再配分（端数は敵へ）。自分の装甲+2。',(a,b)=>{let n=a.shield+b.shield;a.shield=Math.floor(n/2);b.shield=n-a.shield;gain(a,'armor',2)},AM('shield','epic','support',['armor']));
N('城壁の召喚','🗿',2,S,'自分の盾を全消費。消費値÷6体（切り捨て）の眷属を得る。',a=>gain(a,'minions',Math.floor(spend(a,'shield',a.shield)/6)),AM('shield','epic','payoff',['summon']));
N('砕けた誓約','💔',2,X,'自分の盾を全消費。半分（切り捨て）をHP回復し、残りを反射にする。',a=>{let n=spend(a,'shield',a.shield);heal(a,Math.floor(n/2));gain(a,'reflect',Math.ceil(n/2))},AM('shield','epic','support',['heal','reflect']));
N('要塞の心臓','💠',3,R,'次ターンの魔力-2。以後、自分がカードを使うたび盾3。',a=>{gain(a,'tax',2);rule(a,'card','shield',3)},AM('shield','legend','setup',['chain','rule']));

// 墓地: 捨て札と除外札を異なる資産として扱う。
N('忘れ物の捜索','🔎',1,S,'捨て札の最後の1枚を手札へ。その後1枚引く。',a=>{recover(a,1);draw(a,1)},AM('grave','normal','support',['draw']));
N('整理整頓','🧹',0,S,'左端の手札を1枚捨て、2枚引く。',a=>{toss(a,1);draw(a,2)},AM('grave','normal','setup',['draw']));
N('供養の火','🕯️',1,D,'山札の上から2枚捨てる。実際に捨てた1枚につきHP3回復。',a=>heal(a,mill(a,2)*3),AM('grave','normal','support',['heal']));
N('記録の抹消','🗑️',0,U,'山札の上から3枚を除外。魔力1を得る。',a=>{mill(a,3,true);mana(a,1)},AM('grave','normal','setup',['rift','energy']));
N('埋葬の盾','⚰️',1,D,'山札の上から3枚捨てる。実際に捨てた1枚につき盾4。',a=>gain(a,'shield',mill(a,3)*4),AM('grave','normal','support',['shield']));
N('記憶の針','📍',1,A,'4＋このターンに捨てた枚数×3のダメージ。',(a,b)=>hit(a,b,4+a.discarded*3),AM('grave','normal','payoff',['attack']));
N('墓守の手','🧤',1,S,'捨て札の最後の2枚を手札へ。次ターンのドロー-1。',a=>{recover(a,2);gain(a,'freeze',1)},AM('grave','normal','support',['draw']));
N('失われた地図','🗺️',1,S,'除外札の最後の1枚を手札へ。予兆3を得る。',a=>{recover(a,1,'exile');gain(a,'omen',3)},AM('grave','rare','support',['rift','omen']));
N('忘却の製錬','⚗️',2,R,'以後、自分が1枚除外するたび盾4。',a=>rule(a,'exile','shield',4),AM('grave','rare','setup',['rift','shield','rule']));
N('廃棄の詩','🎼',2,R,'以後、自分が1枚捨てるたび蓄電1。',a=>rule(a,'discard','charge',1),AM('grave','rare','setup',['charge','rule']));
N('骨の積み木','🦴',2,S,'山札の上から4枚捨てる。実際に捨てた2枚につき眷属1体。',a=>gain(a,'minions',Math.floor(mill(a,4)/2)),AM('grave','rare','setup',['summon']));
N('墓標の再録','🪦',1,S,'残り手札を全て捨て、実際に捨てた枚数だけ引く。',a=>draw(a,toss(a,a.hand.length)),AM('grave','rare','setup',['draw']));
N('炭化の斧','🪓',2,A,'左端の手札を2枚まで除外。6＋実際に除外した枚数×7のダメージ。',(a,b)=>{let n=toss(a,2,true);hit(a,b,6+n*7)},AM('grave','rare','payoff',['rift','attack']));
N('禁書の焼却','📕',1,U,'山札の上から6枚除外。除外1枚につき借金2。魔力3を得る。',a=>{gain(a,'debt',mill(a,6,true)*2);mana(a,3)},AM('grave','epic','setup',['debt','rift','energy']));
N('墓地の整流','⚡',2,R,'以後、自分が1枚捨てるたび敵へ強制2ダメージ。',a=>rule(a,'discard','force',2,'enemy'),AM('grave','epic','setup',['force','rule']));
N('追憶の帰還','🌠',2,X,'除外札の最後の3枚までを手札へ。回収1枚につき借金4。',a=>gain(a,'debt',recover(a,3,'exile')*4),AM('grave','epic','support',['debt','rift']));
N('空白の書','📖',2,S,'山札が空なら捨て札から3枚回収。それ以外は山札の上から5枚捨てて1枚引く。',a=>{if(a.deck.length===0)recover(a,3);else{mill(a,5);draw(a,1)}},AM('grave','epic','support',['draw']));
N('忘却王の戴冠','👑',3,X,'自分の除外枚数×2を敵へ強制。除外2枚につき眷属1体（獲得は最大6体）。',(a,b)=>{let n=a.exile.length;force(b,n*2);gain(a,'minions',Math.min(6,Math.floor(n/2)))},AM('grave','legend','payoff',['rift','summon','force']));

// 連鎖: コスト・種類・何手目かがカードの価値を変える。
N('口火の一撃','✨',0,A,'このターン最初なら5ダメージ。それ以外は2ダメージ。',(a,b)=>hit(a,b,a.played===0?5:2),AM('chain','normal','setup',['attack']));
N('繋ぎの詠唱','🎵',0,S,'直前に使ったカードがスペルなら1枚引く。それ以外は集中3。',a=>{if(a.lastType===S)draw(a,1);else gain(a,'focus',3)},AM('chain','normal','support',['draw']));
N('二手目の盾','✌️',1,D,'このターン2枚目の使用なら盾16。それ以外は盾7。',a=>gain(a,'shield',a.played===1?16:7),AM('chain','normal','support',['shield']));
N('三歩の助走','🏃',1,B,'このターン既に2枚以上使っていれば集中9。それ以外は集中3。',a=>gain(a,'focus',a.played>=2?9:3),AM('chain','normal','setup',['attack']));
N('色違いの合図','🚦',1,S,'直前に使ったカードがスペル以外なら2枚引く。最初の使用とスペル後は1枚。',a=>draw(a,a.lastType&&a.lastType!==S?2:1),AM('chain','normal','support',['draw']));
N('逆順の手引','↩️',0,S,'直前のカードの支払コストが1以上なら魔力1。それ以外は自分に熱3。',a=>{if(a.prevCost>0)mana(a,1);else gain(a,'heat',3)},AM('chain','normal','support',['energy','heat']));
N('安価な追撃','🗡️',1,A,'直前のカードの支払コストが2以上なら12ダメージ。それ以外は5。',(a,b)=>hit(a,b,a.prevCost>1?12:5),AM('chain','normal','payoff',['attack']));
N('組曲の指揮','🎼',2,R,'以後、自分がカードを使うたび予兆1。',a=>rule(a,'card','omen',1),AM('chain','rare','setup',['omen','rule']));
N('連筆の刻印','✒️',2,R,'以後、自分が1枚引くたび蓄電1。',a=>rule(a,'draw','charge',1),AM('chain','rare','setup',['charge','draw','rule']));
N('一筆書き','🖌️',2,A,'6＋直前から連続して使った攻撃カード枚数×4のダメージ。',(a,b)=>hit(a,b,6+(a.lastType===A?a.combo*4:0)),AM('chain','rare','payoff',['attack']));
N('幕間の呼吸','🌬️',1,S,'このターン既に3枚以上使っていればHP8回復。条件にかかわらず1枚引く。',a=>{if(a.played>=3)heal(a,8);draw(a,1)},AM('chain','rare','support',['heal','draw']));
N('階段の魔術','🪜',1,S,'直前の支払コストが0なら魔力3。それ以外は盾6。',a=>{if(a.prevCost===0)mana(a,3);else gain(a,'shield',6)},AM('chain','rare','support',['energy','shield']));
N('締めの句点','🔚',1,A,'残り手札0枚かつこのターン既使用3枚以上なら36ダメージ。それ以外は6。',(a,b)=>hit(a,b,a.hand.length===0&&a.played>=3?36:6),AM('chain','rare','payoff',['attack']));
N('同音異義','🎭',2,S,'直前がスペルなら魔力2と2ドロー。それ以外は盾10。',a=>{if(a.lastType===S){mana(a,2);draw(a,2)}else gain(a,'shield',10)},AM('chain','epic','support',['energy','draw']));
N('手順の破壊','💥',0,U,'このターンの既使用枚数×2を自分へ強制ダメージ。その後3枚引く。',a=>{force(a,a.played*2);draw(a,3)},AM('chain','epic','setup',['blood','draw']));
N('百花の手順','🌸',2,S,'直前の支払コストが2なら敵へ強制18ダメージ。それ以外は1枚引く。',(a,b)=>{if(a.prevCost===2)force(b,18);else draw(a,1)},AM('chain','epic','payoff',['force']));
N('四拍子の壁','🎶',2,D,'このターン既使用枚数が正の4の倍数なら盾28と反射8。それ以外は盾10。',a=>{if(a.played>0&&a.played%4===0){gain(a,'shield',28);gain(a,'reflect',8)}else gain(a,'shield',10)},AM('chain','epic','support',['shield','numeric']));
N('終章の連弾','🎹',3,X,'このターンの既使用枚数だけ3ダメージ攻撃（最大8回）。自分に弱体2。',(a,b)=>{let n=Math.min(8,a.played);for(let i=0;i<n&&a.hp>0&&b.hp>0;i++)hit(a,b,3);gain(a,'weak',2)},AM('chain','legend','payoff',['attack','blood']));

// 回復: 回復量そのもの、余剰回復、敵への施療も活用する。
N('苦いシロップ','🥤',0,D,'自分に毒2。HP4回復。',a=>{gain(a,'poison',2);heal(a,4)},AM('heal','normal','setup',['poison']));
N('治療の予約','📋',1,D,'再生3を得る。次ターンの魔力-1。',a=>{gain(a,'regen',3);gain(a,'tax',1)},AM('heal','normal','setup',['energy']));
N('恩返しの光','🔆',1,S,'敵HPを6回復。自分は2枚引く。',(a,b)=>{heal(b,6);draw(a,2)},AM('heal','normal','support',['draw']));
N('傷の縫合','🧵',1,D,'HP8回復。使用前のHPが最大の半分未満なら盾5も得る。',a=>{let low=a.hp<a.max/2;heal(a,8);if(low)gain(a,'shield',5)},AM('heal','normal','support',['shield']));
N('余白の慈悲','🤍',1,D,'HP6回復。蓄電2を得る。',a=>{heal(a,6);gain(a,'charge',2)},AM('heal','normal','setup',['charge']));
N('白衣の小刃','🔪',1,A,'4＋このターンの実回復量（加算は最大20）のダメージ。',(a,b)=>hit(a,b,4+Math.min(20,a.healed)),AM('heal','normal','payoff',['attack']));
N('仮眠の契約','💤',0,U,'HP10回復。次ターンのドロー-2。',a=>{heal(a,10);gain(a,'freeze',2)},AM('heal','normal','support',['draw']));
N('回復の火種','🔥',2,R,'以後、自分のHPが実際に回復するたび敵に熱2。',a=>rule(a,'heal','heat',2,'enemy'),AM('heal','rare','setup',['heat','rule']));
N('薬代の立替','💊',1,D,'HP14回復。自分に借金8。',a=>{heal(a,14);gain(a,'debt',8)},AM('heal','rare','support',['debt']));
N('投薬周期','🔄',2,R,'以後、自分のターン開始時にHP3回復。',a=>rule(a,'start','heal',3),AM('heal','rare','setup',['rule']));
N('再生の裏薬','🧪',2,S,'自分の再生を全消費。同量の毒を敵に付け、1枚引く。',(a,b)=>{gain(b,'poison',spend(a,'regen',a.regen));draw(a,1)},AM('heal','rare','payoff',['poison','draw']));
N('救護の分岐','🩺',1,D,'HPが最大の3分の1以下ならHP12回復。それ以外は盾12。',a=>{if(a.hp<=a.max/3)heal(a,12);else gain(a,'shield',12)},AM('heal','rare','support',['shield']));
N('温存の術','🌱',1,S,'このターンの実回復量÷3（切り捨て）の魔力を得る（最大4）。回復量0なら1枚引く。',a=>{if(a.healed>0)mana(a,Math.min(4,Math.floor(a.healed/3)));else draw(a,1)},AM('heal','rare','payoff',['energy']));
N('慈悲の強制執行','⚖️',2,S,'敵HPを20回復。その後、敵HPが最大の90%以上なら敵へ強制30ダメージ。',(a,b)=>{heal(b,20);if(b.hp>=b.max*.9)force(b,30)},AM('heal','epic','payoff',['numeric','force']));
N('天使の副作用','👼',2,R,'再生6を得る。以後、自分のHPが実際に回復するたび自分に毒2。',a=>{gain(a,'regen',6);rule(a,'heal','poison',2)},AM('heal','epic','setup',['poison','rule']));
N('痛み止めの対価','💉',2,D,'自分の毒を全消費し、消費値＋6のHP回復。消費値の半分（切り捨て）の借金。',a=>{let n=spend(a,'poison',a.poison);heal(a,n+6);gain(a,'debt',Math.floor(n/2))},AM('heal','epic','support',['poison','debt']));
N('過剰投薬','💊',2,S,'HP20回復。自分に熱6。',a=>{heal(a,20);gain(a,'heat',6)},AM('heal','epic','setup',['heat']));
N('聖なる逆療法','✨',3,X,'自分の再生を全消費。6＋消費値×3のHP回復。実際の回復量を敵へ強制ダメージ。',(a,b)=>{let n=spend(a,'regen',a.regen);let restored=heal(a,6+n*3);force(b,restored)},AM('heal','legend','payoff',['force']));

const COMBOS_A = [
  {name:'毒を飼って盾にする',theme:'poison',cards:['微量投与','毒の培養','菌糸の保管庫','蛇の抜け殻'],note:'毒を増やすほど盾が増える。最後に抜け殻で全解毒し、回復と追加盾へ。'},
  {name:'治療で相手を蝕む',theme:'poison',cards:['解毒拒否','毒見の杯','感染証明','万毒帰一'],note:'実回復のたび敵に毒。ドローで仕上げを探し、双方の毒を一括清算。'},
  {name:'借金で召喚',theme:'debt',cards:['悪徳金融','延滞の盾','債権担保召喚','免責特約'],note:'先に借金を盾の計算に利用。その後に召喚や免責で借金を消すと請求を回避できる。'},
  {name:'債務を毒へ変える',theme:'debt',cards:['貸付窓口','債務の毒物化','毒は薬','毒性爆発'],note:'強制返済の借金を扱いやすい毒へ。毒を治療と攻撃のどちらに使うか選べる。'},
  {name:'痛みが資源になる',theme:'blood',cards:['傷跡収集','血判の契約','採血契約','傷の勲章'],note:'自傷で蓄電と反撃を発生させ、そのターンの損失量を攻撃力に換える。'},
  {name:'傷だけを覚えておく',theme:'blood',cards:['損失繰越','生命の予約','記憶の巻き戻し','損害賠償'],note:'HPを削って魔力を作り、HPだけ巻き戻す。累積した損失記録は残る。'},
  {name:'爆弾の流通網',theme:'bomb',cards:['導火線の種','地雷原の招待','爆薬密輸','秒針の支配'],note:'爆弾を敵へ集めて即起爆。密輸で得た熱は別の攻撃資源にもなる。'},
  {name:'不発弾から熱誘導',theme:'bomb',cards:['防爆シート','爆弾解体','安全距離','熱誘導ミサイル'],note:'自分の爆弾は解体して魔力にし、熱は防御か攻撃に使い分ける。'},
  {name:'盾を贈って取り立てる',theme:'shield',cards:['盾の贈り物','鏡面借用','防御税'],note:'敵の盾を増やして魔力を確保。反射をコピーしてから、防御税で盾を強制火力へ。'},
  {name:'動く要塞',theme:'shield',cards:['守護の記録','星の契約','要塞の心臓','城壁の召喚'],note:'ドローとカード使用で盾が積み上がる。余った盾を眷属へ変えて攻める。'},
  {name:'墓地の発電所',theme:'grave',cards:['信用創造','廃棄の詩','墓地の整流','墓標の再録'],note:'手札を捨てるたび魔力・蓄電・強制ダメージ。同じ捨て札を複数の利益にする。'},
  {name:'忘却からの帰還',theme:'grave',cards:['忘却の製錬','禁書の焼却','追憶の帰還','忘却王の戴冠'],note:'除外で盾を得る。必要な札だけを回収し、残った除外枚数で決める。'},
  {name:'コスト階段',theme:'chain',cards:['口火の一撃','階段の魔術','同音異義','百花の手順'],note:'0コストから魔力を補充。2コストのスペルを続けて条件付きの強制攻撃へ。'},
  {name:'最後の一枚まで使う',theme:'chain',cards:['最初の嘘','三歩の助走','炭化の斧','締めの句点'],note:'使用数を稼ぎ、左端の不要札を斧で除外する。句点は手札の最後に残して使おう。'},
  {name:'過剰治療の価値',theme:'heal',cards:['余剰生命','薬代の立替','過剰投薬','白衣の小刃'],note:'実回復は小刃の火力、余剰回復は盾になる。借金と熱の後始末も用意しておこう。'},
  {name:'天使の薬は毒',theme:'heal',cards:['天使の副作用','毒は薬','解毒拒否','聖なる逆療法'],note:'再生から毒を作り、その毒を回復へ反転。再生を消費する大回復で締める。'}
];

const PRESETS_A = [
  {name:'毒庭の調合師',theme:'poison',core:['微量投与','毒液採取','毒の培養','菌糸の保管庫','蛇の抜け殻','毒は薬','毒性爆発','万毒帰一'],note:'自分の毒を育て、盾・回復・強制攻撃へ変換。'},
  {name:'債務の錬金術師',theme:'debt',core:['貸付窓口','悪徳金融','延滞の盾','債務の入替','債権担保召喚','債権譲渡','免責特約','連鎖倒産'],note:'先に借りて強く動き、返済前に借金の行き先を変える。'},
  {name:'深紅の生還者',theme:'blood',core:['採血契約','傷跡収集','血判の契約','損失繰越','生命の予約','記憶の巻き戻し','満身創痍','応急接合'],note:'自傷の履歴を残しながら、回復と巻き戻しで生還。'},
  {name:'爆弾郵便局',theme:'bomb',core:['導火線の種','時限爆弾','地雷原の招待','爆弾郵便','爆弾解体','爆薬密輸','連鎖点火','秒針の支配'],note:'爆弾をため、押し付ける・解体する・即起爆する。'},
  {name:'歩く城壁',theme:'shield',core:['借り物の鎧','守護の記録','要塞の心臓','装甲鋳造','防具の換金','城壁の召喚','守勢の刃','盾の処刑'],note:'盾は防御だけでなく、魔力と召喚と攻撃の材料。'},
  {name:'忘却の機関',theme:'grave',core:['整理整頓','廃棄の詩','墓地の整流','墓標の再録','忘却の製錬','禁書の焼却','追憶の帰還','忘却王の戴冠'],note:'捨て札と除外札の両方を働かせる循環デッキ。'},
  {name:'連鎖の指揮者',theme:'chain',core:['口火の一撃','最初の嘘','階段の魔術','繋ぎの詠唱','組曲の指揮','同音異義','百花の手順','終章の連弾'],note:'カードの順番とコストを組み立て、多段攻撃へ繋ぐ。'},
  {name:'白衣の逆療法',theme:'heal',core:['苦いシロップ','余剰生命','投薬周期','天使の副作用','解毒拒否','温存の術','白衣の小刃','聖なる逆療法'],note:'回復の量も回数も武器に変える。毒との混成も強い。'}
];
