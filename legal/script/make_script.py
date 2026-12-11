import json
S=[]
def seg(id,ch,text,scene,card=False):
    d={"id":id,"ch":ch,"text":text,"scene":scene}
    if card: d["chapterCard"]=True
    S.append(d)

# ---------- 開場 ----------
seg("h1","intro","看美國的法庭劇，律師常常說：「根據某某人訴某某人案」；可是在台灣的法庭上，大家念的是「民法第幾條」、「刑法第幾條」。",
 {"type":"vs","left":{"title":"Smith v. Jones","sub":"美國法庭劇：引用過去的判決","color":"purple","icon":"FilmSlate"},
  "right":{"title":"民法第 184 條","sub":"台灣法庭：引用法典條文","color":"blue","icon":"BookOpenText"},"rightAt":"可是","mid":"vs"})
seg("h2","intro","這不只是編劇的習慣，而是全世界兩大法律傳統的差別：海洋法系，和大陸法系。",
 {"type":"title","kicker":"今天的主題","icon":"Scales","title":"美國翻判決，台灣翻條文","title2":"海洋法系 vs 大陸法系","highlight":"大陸法系"})
seg("h3","intro","一個從英國這座島上長出來，一個從古羅馬的法典一路演化而來。直到今天，它們還在決定法官怎麼判案、法庭長什麼樣子。",
 {"type":"vs","left":{"title":"海洋法系","sub":"從英國長出來","color":"coral","icon":"Anchor"},
  "right":{"title":"大陸法系","sub":"從古羅馬演化而來","color":"green","icon":"Bank"},"rightAt":"一個從古羅馬","mid":"&"})
seg("h4","intro","這支影片會看四件事：兩大法系從哪裡來、法律寫在哪裡、法庭怎麼運作，最後回到台灣屬於哪一邊。",
 {"type":"roadmap","items":[{"text":"從哪裡來","icon":"Compass","at":"從哪裡來"},{"text":"法律寫在哪裡","icon":"Books","at":"法律寫在"},
  {"text":"法庭怎麼運作","icon":"Gavel","at":"法庭怎麼"},{"text":"台灣屬於哪一邊","icon":"MapPin","at":"最後"}]})

# ---------- 第 1 章 ----------
seg("c1a","origin","先說名字。大陸法系的「大陸」，指的是歐洲大陸，以法國、德國為代表；海洋法系則是從英國這個島國出發，跟著大英帝國的船隊傳到世界各地。所以它們也常被叫做「歐陸法系」和「英美法系」。",
 {"type":"vs","left":{"title":"大陸法系","sub":"又叫歐陸法系・法國、德國","color":"green","icon":"Bank"},
  "right":{"title":"海洋法系","sub":"又叫英美法系・英國出發","color":"coral","icon":"Boat"},"rightAt":"海洋法系則是","mid":"名字"},card=True)
seg("c1b","origin","大陸法系的源頭是古羅馬。西元六世紀，東羅馬皇帝查士丁尼，下令把幾百年來的羅馬法整理成一套大全，後來被稱為《民法大全》。",
 {"type":"paper","journal":"東羅馬帝國・君士坦丁堡","year":"529–534","title":"Corpus Juris Civilis《民法大全》","authors":"查士丁尼一世 下令編纂","hlAt":"整理成","chip":"法典","sticker":"大陸法系的源頭","stickerColor":"green","stickerAt":"民法大全","src":"Britannica：Justinian's Code"})
seg("c1c","origin","中世紀時，義大利的波隆那大學重新研究這套羅馬法。到了 1804 年，拿破崙頒布《法國民法典》；1900 年，《德國民法典》施行。這兩部法典，後來被世界各國大量模仿。",
 {"type":"timeline","title":"從羅馬法到現代法典","icon":"Scroll","events":[
   {"date":"6 世紀","text":"《民法大全》","at":"這套羅馬法"},
   {"date":"11 世紀末","text":"波隆那大學","at":"波隆那"},
   {"date":"1804","text":"《法國民法典》","at":"1804 年","hot":True},
   {"date":"1900","text":"《德國民法典》","at":"1900 年","hot":True}],"src":"Britannica：Civil law；Napoleonic Code；BGB"})
seg("c1d","origin","海洋法系的故事完全不同。1066 年，諾曼人征服英格蘭。一百年後，國王亨利二世派法官到全國各地巡迴審判，把案件從地方貴族手上，收回到國王的法院。",
 {"type":"timeline","title":"英國：國王的法院","icon":"Crown","events":[
   {"date":"1066","text":"諾曼人征服英格蘭","at":"1066 年"},
   {"date":"1154","text":"亨利二世即位","at":"亨利二世"},
   {"date":"1166","text":"派巡迴法官到各地","at":"派法官","hot":True}],"src":"Wikipedia：Assize of Clarendon"})
seg("c1e","origin","巡迴法官把各地的判決帶回來、互相參考，慢慢累積出一套全國通用的規則。這就是英文 common law 的由來：「共同的法律」。",
 {"type":"flow","title":"Common Law＝共同的法律","steps":[
   {"text":"巡迴法官","icon":"Horse","at":"巡迴法官"},{"text":"各地判決","icon":"Gavel","at":"互相參考"},
   {"text":"全國通用","icon":"ShareNetwork","at":"全國通用","hot":True}],"after":{"text":"common law 的由來","at":"這就是"}})
seg("c1f","origin","後來隨著英國殖民，美國、加拿大、澳洲、印度都繼承了海洋法系；而歐洲大陸國家和它們的殖民地，加上主動學習歐洲的日本，則走向大陸法系。",
 {"type":"map","legend":"大陸法系","legendIcon":"Bank","legend2":"海洋法系","legend2At":"英國殖民",
  "red":[{"id":"826","label":"英國","at":"英國殖民"},{"id":"840","label":"美國","at":"美國"},{"id":"124","label":"加拿大","at":"加拿大"},{"id":"036","label":"澳洲","at":"澳洲"},{"id":"356","label":"印度","at":"印度"}],
  "green":[{"id":"276","label":"德國","at":"歐洲大陸"},{"id":"724","label":"西班牙","at":"歐洲大陸"},{"id":"076","label":"巴西","at":"殖民地"},{"id":"392","label":"日本","at":"日本"}],
  "src":"JuriGlobe（渥太華大學）World Legal Systems"})

# ---------- 第 2 章 ----------
seg("c2a","source","兩者最根本的差別，是法律寫在哪裡。大陸法系的核心是法典：立法機關先把規則寫成條文，法官的工作，是把條文套用到眼前的案子。",
 {"type":"flow","title":"大陸法系：先有條文","steps":[
   {"text":"立法機關","icon":"Bank","at":"立法機關"},{"text":"寫成法典","icon":"BookOpenText","at":"寫成條文"},
   {"text":"法官套用","icon":"Gavel","at":"法官的工作","hot":True}]},card=True)
seg("c2b","source","例如在台灣，你因為別人的過失受傷、要求賠償，法官會先翻到民法第 184 條：因故意或過失，不法侵害他人之權利者，負損害賠償責任。",
 {"type":"quote","kicker":"民法第 184 條第 1 項","icon":"BookOpenText","text":"因故意或過失，不法侵害他人之權利者，負損害賠償責任。","highlight":"負損害賠償責任","src":"全國法規資料庫：民法"})
seg("c2c","source","海洋法系就不一樣了。很多重要的規則，不是議會寫出來的，而是法官在一個又一個案子裡，判出來的。",
 {"type":"flow","title":"海洋法系：規則從案子裡長出來","steps":[
   {"text":"一個案子","icon":"Folder","at":"很多重要"},{"text":"法官判決","icon":"Gavel","at":"而是法官"},
   {"text":"變成規則","icon":"Scroll","at":"判出來","hot":True}]})
seg("c2d","source","最有名的例子是一瓶薑汁汽水。1928 年，蘇格蘭一家咖啡館裡，Donoghue 女士喝著朋友請的汽水，倒到最後，竟然倒出一隻腐爛的蝸牛。",
 {"type":"flow","title":"1928・蘇格蘭的一家咖啡館","steps":[
   {"text":"朋友請喝汽水","icon":"Storefront","at":"朋友請"},{"text":"不透明的瓶子","icon":"BeerBottle","at":"倒到最後"},
   {"text":"倒出蝸牛","icon":"Bug","at":"竟然","hot":True}],"src":"Wikipedia：Donoghue v Stevenson"})
seg("c2e","source","麻煩的是，汽水不是她買的，她跟廠商之間沒有契約。1932 年，英國上議院以 3 比 2 判她可以向製造商求償。法官提出「鄰人原則」：你要合理注意，不要傷害你可以預見會受影響的人。",
 {"type":"paper","journal":"英國上議院 House of Lords","year":"1932","title":"Donoghue v Stevenson","authors":"Lord Atkin：鄰人原則","hlAt":"鄰人原則","chip":"判決","sticker":"3 : 2 勝訴","stickerColor":"coral","stickerAt":"3 比 2","src":"[1932] UKHL 100"})
seg("c2f","source","這個判決，從此成為英語世界過失責任的基礎。後來的法官遇到類似的案子，都要依照這個判決來判，這就叫「遵循先例」。",
 {"type":"takeaway","icon":"Stack","color":"coral","text":"後來的法官要照著判","big":"遵循先例","sub":"stare decisis","subAt":"這就叫"})
seg("c2g","source","所以，大陸法系的律師上法庭，最常引用的是條文；海洋法系的律師，最常引用的，是過去的判決。",
 {"type":"vs","left":{"title":"條文","sub":"大陸法系最常引用","color":"green","icon":"BookOpenText"},
  "right":{"title":"判例","sub":"海洋法系最常引用","color":"coral","icon":"Files"},"rightAt":"海洋法系的律師","mid":"vs"})

# ---------- 第 3 章 ----------
seg("c3a","court","第二個差別在法庭上。海洋法系傳統上採「對抗制」：雙方律師像兩支球隊，各自找證據、詰問證人；法官比較像裁判，負責維持規則。",
 {"type":"flow","plain":True,"title":"海洋法系：對抗制","steps":[
   {"text":"檢方・原告律師","icon":"UserFocus","at":"雙方律師"},{"text":"法官當裁判","icon":"Flag","at":"法官比較像","hot":True},
   {"text":"被告律師","icon":"UserFocus","at":"各自找"}]},card=True)
seg("c3b","court","大陸法系傳統上偏向「職權主義」：法官會主動調查證據、親自訊問證人，比較像是追查真相的調查者。",
 {"type":"takeaway","icon":"MagnifyingGlass","color":"green","text":"大陸法系：法官主動調查","big":"職權主義","sub":"法官像追查真相的調查者","subAt":"比較像"})
seg("c3c","court","另一個明顯的差別是陪審團。在美國，許多刑事案件是由 12 位一般民眾組成陪審團，決定被告有沒有罪。它的源頭，可以追到亨利二世時代，由地方上 12 個人宣誓作證的制度。",
 {"type":"iconarray","kicker":"美國的陪審團","total":12,"on":12,"at":"12 位","big":"12","caption":"位民眾決定有沒有罪"})
seg("c3d","court","法官的來歷也不一樣。在大陸法系，法官多半是年輕時考試進入的職業法官；在英美，法官通常是從執業多年的律師中挑選，美國很多州甚至由選民投票選出法官。",
 {"type":"vs","left":{"title":"考試進來","sub":"大陸法系：職業法官","color":"green","icon":"Student"},
  "right":{"title":"資深律師","sub":"英美：從律師中挑選・選舉","color":"coral","icon":"Briefcase"},"rightAt":"在英美","mid":"法官"})
seg("c3e","court","兩種設計背後的想法不同。大陸法系相信，事先寫清楚的條文，能讓人預先知道規則；海洋法系相信，一案一案累積的經驗，比較能應付條文想不到的情況。",
 {"type":"vs","left":{"title":"可預測","sub":"事先把規則寫清楚","color":"green","icon":"Ruler"},
  "right":{"title":"有彈性","sub":"一案一案累積經驗","color":"coral","icon":"TreeStructure"},"rightAt":"海洋法系相信","mid":"vs"})
seg("c3f","court","當然，缺點也是相對的。條文跟不上社會變化時，大陸法系可能顯得僵硬；判例累積太多時，海洋法系的規則，可能連律師都很難全部掌握。",
 {"type":"stats","items":[{"big":"僵硬","label":"大陸法系：條文跟不上社會變化","color":"green","at":"條文跟不上"},
  {"big":"龐雜","label":"海洋法系：判例多到難以掌握","color":"coral","at":"判例累積"}]})

# ---------- 第 4 章 ----------
seg("c4a","mix","不過到了今天，兩大法系的界線已經沒那麼清楚。英國和美國的國會，同樣制定了大量成文法，像美國的稅法和證券法，條文多到好幾千頁。",
 {"type":"takeaway","icon":"BookBookmark","color":"coral","text":"海洋法系也有大量成文法","big":"稅法・證券法","sub":"美國稅法條文多達數千頁","subAt":"條文多到"},card=True)
seg("c4b","mix","反過來，大陸法系的法院判決，也越來越重要。德國聯邦憲法法院的判決，對所有法院都有拘束力；在台灣，憲法法庭也可以直接宣告法律違憲、失去效力。",
 {"type":"stats","items":[{"big":"德國","label":"聯邦憲法法院判決拘束所有法院","color":"green","at":"德國"},
  {"big":"台灣","label":"憲法法庭可宣告法律違憲失效","color":"blue","at":"在台灣"}],"src":"德國聯邦憲法法院法 §31；憲法訴訟法"})
seg("c4c","mix","還有一些地方，本來就是混合的。美國的路易斯安那州、加拿大的魁北克，民法沿用歐陸傳統；蘇格蘭和南非，則混合了羅馬法和英國的普通法。",
 {"type":"roadmap","title":"天生混合的地方","color":"purple","items":[{"text":"路易斯安那","icon":"MapPin","at":"路易斯安那"},{"text":"魁北克","icon":"MapPin","at":"魁北克"},
  {"text":"蘇格蘭","icon":"MapPin","at":"蘇格蘭"},{"text":"南非","icon":"MapPin","at":"南非"}],"src":"JuriGlobe：Mixed legal systems"})

# ---------- 第 5 章 ----------
seg("c5a","taiwan","那台灣呢？台灣屬於大陸法系。現在的民法，是 1929 到 1930 年陸續公布的，大量參考德國和日本的民法，1945 年起在台灣施行，一直用到今天。",
 {"type":"timeline","title":"台灣：大陸法系的底子","icon":"BookOpenText","events":[
   {"date":"1929–30","text":"民法陸續公布・參考德日","at":"1929 到","hot":True},
   {"date":"1945","text":"開始在台灣施行","at":"1945 年"}],"src":"王泰升〈台灣的繼受歐陸民法〉，法令月刊 68 卷 4 期"},card=True)
seg("c5b","taiwan","但這二十多年，台灣也吸收了不少英美的做法。2003 年，刑事訴訟改採「改良式當事人進行主義」，法庭上開始由檢察官和辯護人交互詰問證人。",
 {"type":"takeaway","icon":"ChatsCircle","color":"coral","text":"2003 年 刑事訴訟改革","big":"交互詰問","sub":"改良式當事人進行主義","subAt":"改良式"})
seg("c5c","taiwan","2019 年，最高法院改採大法庭制度。過去從判決中挑出一段話、當成抽象規則來用的「判例」，不再有通案的拘束力，改由大法庭針對具體案件統一見解。",
 {"type":"flow","title":"2019：判例制度退場","steps":[
   {"text":"舊制：選編判例","icon":"Scroll","at":"過去"},{"text":"不再通案拘束","icon":"Prohibit","at":"不再有"},
   {"text":"大法庭統一見解","icon":"UsersThree","at":"改由大法庭","hot":True}],"src":"司法院：大法庭制度（法院組織法 §51-1 以下、§57-1）"})
seg("c5d","taiwan","2023 年，國民法官制度上路。重大刑案由 3 位法官和 6 位國民法官一起審判。它不是美國式的陪審團：民眾和法官一起決定有沒有罪，也一起決定刑度，比較接近德國和日本的參審制。",
 {"type":"stats","items":[{"big":"3","unit":"位","label":"職業法官","color":"blue","at":"3 位法官"},
  {"big":"6","unit":"位","label":"國民法官","color":"coral","at":"6 位"},
  {"big":"參審","label":"一起定罪、一起量刑","color":"purple","at":"參審制"}],"src":"國民法官法（2023 年施行）"})
seg("c5e","taiwan","所以，台灣是一個以大陸法系為底子，一路吸收英美經驗的混合體。",
 {"type":"takeaway","icon":"Intersect","color":"blue","text":"大陸法系的底子＋英美的經驗","big":"台灣是混合體"})

# ---------- 結論 ----------
seg("e1","end","回到開頭的問題。美國律師翻判決，台灣法官翻條文，背後是兩種不同的信任：一個相信事先寫好的規則，一個相信一案一案累積的經驗。",
 {"type":"vs","left":{"title":"事先寫好的規則","sub":"大陸法系","color":"green","icon":"BookOpenText"},
  "right":{"title":"累積的經驗","sub":"海洋法系","color":"coral","icon":"Files"},"rightAt":"一個相信一案","mid":"信任"})
seg("e2","end","兩者沒有哪一個絕對比較好，而且都在向對方學習。如果是你，比較想在哪一種法庭上被審判？留言告訴我們。",
 {"type":"endcard","question":"你想在哪一種法庭受審？","options":[{"text":"法官主動查真相","icon":"MagnifyingGlass","color":"green"},{"text":"陪審團決定有罪","icon":"UsersThree","color":"coral"}]})

script={"title":"海洋法系 vs 大陸法系","voice":"zh-TW-HsiaoChenNeural","chapters":[
 {"id":"intro","num":"","title":"開場"},
 {"id":"origin","num":"01","title":"兩大法系從哪裡來","color":"blue","icon":"Compass"},
 {"id":"source","num":"02","title":"法律寫在哪裡","color":"green","icon":"Books"},
 {"id":"court","num":"03","title":"法庭怎麼運作","color":"coral","icon":"Gavel"},
 {"id":"mix","num":"04","title":"其實越來越像","color":"purple","icon":"Handshake"},
 {"id":"taiwan","num":"05","title":"台灣屬於哪一邊","color":"blue","icon":"MapPin"},
 {"id":"end","num":"","title":"結論"}],"segments":S}
json.dump(script,open("script/script.json","w"),ensure_ascii=False,indent=1)
print(len(S), sum(len(s["text"]) for s in S))
