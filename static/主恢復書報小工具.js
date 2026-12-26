// Variables used by Scriptable.
// These must be at the very top of the file. Do not edit.
// icon-color: deep-red; icon-glyph: book-open;

/**
 * 主恢復書報繁體閱讀器 — iPhone / iPad 桌面小工具 (Scriptable)
 * 支援：
 *  1) 桌面 Widget 直接顯示當前在讀段落、一鍵切換多篇書報 (轉書)、逐段續讀 (上段/下一段) 與整段劃線
 *  2) 點擊開啟 Scriptable 互動閱讀卡片：左右滑動切換多篇、長按/選取「哪怕 1 個字」四色劃線與筆記
 *  3) 100% 離線使用（內建預載三篇精選，亦可從「主恢復書報」一鍵同步您正在讀的最多 8 篇全文）
 */

const SCRIPT_NAME = Script.name() || "主恢復書報小工具";
const STATE_FILENAME = "ministry_widget_state.json";
const PWA_BASE_URL = "https://calebcc96.github.io/ministry-reader-pro/";
const SEED_READINGS = [{"item_key":"7cth/v10/2026-1::1::1","collection":"7cth","book_title":"2026 國際華語特會晨興聖言","chapter_title":"第 1 篇・週一","paragraph_index":0,"pinned":0,"paragraphs":["第一篇　按照時代的異象生活並工作而轉移時代","第一週　週一","綱目","壹 挪亞、但以理和約伯是榜樣，啟示我們如何能在生命線上過得勝的生活，以成就神的經綸；這是按照時代的異象生活並工作而轉移時代— 結十四14 、 20 ， 創二9 ， 啟二7 ， 二二1~2 ， 太二四37~39 、 45~51 ， 但二34~35 ， 徒二六19 ， 提後四8 。","貳 挪亞、但以理和約伯的生活，啟示三一神將祂自己分賜、作到祂所揀選並救贖的人裏面，以成就祂永遠的經綸；全本聖經是按照這管制原則寫成的：三一神將祂自己分賜到我們裏面，使我們經歷、享受並彰顯祂，以成就祂神聖的經綸—參 提前一3~4 ， 弗三2 ， 彼前四10 ， 詩三六8~9 ， 林後十三14 ， 弗三16~19 ：","一 在挪亞身上我們看見父神在守祂永遠之約上的信實；這約（由虹所表徵）乃是祂永遠的經綸，要將包羅萬有的基督作為公義、聖別和榮耀分賜到祂所揀選的人裏面，使他們成為基督一切所是的智慧展示— 創三24 ， 九8~17 ， 結一26~28 ， 三六22~38 ， 太二六28 ， 來八8~12 ， 林前一9 、 24~30 ， 二9~10 ， 弗二10 ， 五25~27 ， 啟四3 ， 二一18~20 。","晨興餧養","結十四14 其中雖有挪亞、但以理、約伯這三人，他們只能因他們的義救自己的性命，這是主耶和華說的。","詩三六8~9 他們必因你殿裏的肥甘得以飽足，你也必叫他們喝你樂河的水。因為在你那裏，有生命的源頭；在你的光中，我們必得見光。","正確的召會乃是家，在那裏有基督的肥甘使人飽足，有那靈湧流成為神的樂河，並且能給人找著生命和光的源頭。","我們能這樣解釋詩篇三十六篇八至九節，惟一的路是藉著管治的異象—三一神將自己作到祂所揀選並救贖的人裏面，成為他們的生命和生命的供應，以神聖的三一，就是父作源頭，子作肥甘，靈作河流，來浸透他們的全人。","全本聖經都是照著這原則寫的，就是三一神作到祂的贖民裏面，作他們的享受、他們的飲料，以及生命和光的源頭。應用這原則來解釋新約的任何一段話，都是無窮無盡的（李文集一九八四年第二冊，二九五至二九六頁）。","信息選讀","神所立在雲中作約之記號的虹……（ 創九12~17 ）……表徵神的信實。……祂不能否定自己（ 提後二13 ）。祂一旦說了話，就信守祂的話。祂自己就是信實。林前一章九節說，“神是信實的，你們乃是為祂所召，進入了祂兒子我們主耶穌基督的交通。”約壹一章九節說，“我們若認自己的罪，神是信實的，是公義的，必要赦免我們的罪，洗淨我們一切的不義。”神是信實的！","神對祂的話信實，祂的話就是遺命，就是約。約就是神的話。……每當烏雲起來，你必須將神的信實呼求出來，那就是將虹呼求出來。每當你感覺軟弱，你必須呼求神的信實說，“神啊，你是信實的。我軟弱，但你必須照你的話使我剛強。”我們都活在約下，這約有神的信實作為確定的記號：洪水不再來臨。這就是召會生活（創世記生命讀經，五三三頁）。","虹雖然有許多顏色，但只有紅、黃、藍三種主色。……這三色照耀相映，就成了一道虹。……藍表徵寶座。……公義是神寶座的根基〔 詩八九14 〕。這指明藍色的寶座表徵神的公義。火表徵聖別、分開和銷燬的火。這意思是說，這裏的紅色是指神的聖別。黃色表徵在閃耀金銀合金裏神的榮耀。因此，這裏有藍、紅、黃三色所表徵神的公義、聖別和榮耀。","主耶穌來死在十字架上，滿足了神公義、聖別和榮耀的要求，然後祂復活了，如今祂乃是我們的公義、聖別和救贖（ 林前一30 ）。祂如今也是我們的榮耀。我們在自己裏面，虧缺了神的榮耀（ 羅三23 ），落在神公義的審判之下，也被神的聖別隔開。但如今我們這些信徒是在基督裏。……因著我們在基督裏，在神眼中我們看起來就是公義、聖別和榮耀。","我們必須這樣經歷基督，使別人在接觸我們的時候，能感覺到公義、聖別和榮耀。……這樣，我們就有虹的樣子，讓天使、鬼魔和撒但都能看見。……每處地方召會都該有這樣一道虹的見證。……甚至新耶路撒冷也像一道虹。……（ 啟二一19~20 ）（以西結書生命讀經，一六六至一六七頁）。","參讀：長老訓練第二冊，第十三章。"],"updated_at":1700000000},{"item_key":"Nee/Nee0002.html","collection":"nee","book_title":"靈修指微","chapter_title":"第一篇　回到十字架罷(亞察爾)","paragraph_index":0,"pinned":0,"paragraphs":["我們是在恩典時代的末部。時針已指著十二點。現今就是深夜黑暗的時候，經過這極黑暗以後，天就亮了。教會快步的趨入背道的光景，與神越隔越遠。爭戰使世界紛亂，並使教會癱瘓。黑暗權勢已得自由，教會受其惡影響，無異於世界。歐戰留有許多問題給教會去解決。基督的十字架，是照耀現今黑暗的大光。我們必須有一新鮮罪惡的啟示；因為，因罪我們迷失道路，借基督的死於十字架，我們被救還，歸於神。","看彼前三章十八節：‘基督…曾一次為罪受苦…為要引我們到神面前。’","許多人因為隔遠基督贖罪代死的真道，就失去罪惡滿貫的知覺；惟有到十字架的人，始會悟罪的深與苦。","各各他是表示人厭惡神的權能─這厭惡是顯明於這極黑暗的罪行中。人說十字架是‘信心的標準；’這真是有福的事實！但也實是審察人心的標準：它能彀顯明人的真性。教會已看不見十字架了，所以也看不見罪的可惡了─她已離開借神光可以看出罪惡的地方；她已離開人被引導而喊道：‘我曾釘我主於十字架’的地方。","近來最可駭人的，就是教會的罪。基督徒能犯罪，並且不除去，這實在是可惡！神的百姓犯罪─心中犯罪，腦府犯罪，講臺上犯罪，堂座間犯罪；雖然如此，有各各他！神的子民啊，請回到各各他，居於罪人的地位，讓十字架來鎔化這硬心，傾出為罪傷心的淚罷！","與神和好的地方","罪的結果是分開。這是我們所當知道的神律，不但是理想的知道，並且是實驗的知道。十字架是獨一的地方，叫我們能完全學這功課。請聽基督在各各他十字架上所說的：‘我的神！我的神！為甚麼離棄我？’（可十五34）。","這不是祂受肉身苦楚的表示，乃是祂經過一種靈性與神分開的呼聲。無罪的基督，從來未曾與祂的父分開，經過不可數永遠的時代，祂們都是一體的。這有福的一體，於祂在世生命上可以見得。就是這個足以維持幫助祂以忍受罪人的頂撞。但於十字架上，基督負我們的罪擔，進入可惡的黑暗的分開，為要使我們得與神和好。基督是替我們受靈的分開，成功了和好的真意義，使祂的死變成奇妙。基督是為我們被棄於那黑暗的時候。神的子民哪！若你忘記這個，你就失去十字架是神的大能以救人的精神！我們當回到主耶穌死的這一方面，直至其精神浸透我們，直至各各他的原理建立於我們的生命中為止。","何等厭煩！我們須承認，不特我們在罪中時，當至十字架以得和好；且於作基督徒後，仍需主耶穌贖罪的死以免與神隔開。我們常常以冷淡神學的名辭談論‘恩典，’但當我們進入與主耶穌的死有個人的交通時，恩典始變為頂可愛，我們也有火熱愛基督的心。","與基督合為一的獨一法子","許多神的百姓問說，‘我們是否要離開十字架而進行與復活的基督相聯呢？’當人告訴他說，我們必須常有基督的死加於我們的生命時，他就說，‘但我是居在復活基督裏，我所需要的是活的基督，非死的基督。’這誤會，大都是因為我們對待這有福的真理，太注重於字句上，過於靈意上；‘字句是叫人死，精意是叫人活。’（林後三6）。基督的靈是各各他的靈。基督的死於十字架，是基督生命最高的表示。當我們與祂共享祂的生命時，基督釘死的靈，就變成我們生命的總根。","當保羅求與復活主有更深的合一時，他未曾離開十字架；但他看出，欲與復活主有越深的合一，他即當浸於主的死中越深（看腓三10）。與主同復活，和活在祂裏面，意即你與主同死。","基督徒得勝的條件是與主合一。勝過罪獨一的法子是與主耶穌合一。我們親愛的主於約翰十五章極顯明的教訓我們說，‘沒有我，你就不能作甚麼。’信徒最早的功課之一，就是於諸事上完全依靠主。他覺得無主，就沒有幫助。主對罪人的信息是‘來就我；’對信徒的信息是‘住我內。’‘與主聯合的，便是與主成為一靈。’（林前六17）。但這聯合怎樣成就呢？信主耶穌基督，意就是信入基督。這信心向基督而生，而拋錨於主內；這樣，信徒就與主完全接觸。請看主在約翰三章所說的。在這裏我們明白了主對於重生或新生的教訓。第一，就是告訴我們以重生的須要（看3），再後即告訴我們以其性質─那是屬靈的性質或生（看5～6）；最後告訴我們以得著的路─因信主（14，16）。‘信’字下當有‘入’字：‘信入。’看十四節：‘摩西在曠野怎樣舉蛇，人子也必照樣被舉起來，’罪人還沒有救主，所以，各各他是極需要的。這被釘的救主，吸引萬人歸祂自己。看約翰十二章三十二至三十三節：‘我若從地上被舉起來，就要吸引萬人來歸我。耶穌這話原是指著自己將要怎樣死說的。’撒但的願望，就是引信徒遠離十字架；他常叫信徒離十字架，不去尋求與復活主合一的生命，他就成功了。撒但知道，沒有真的合一能在十字架之外，所以他以一假的經歷換給信徒。保羅於羅馬六章明明教我們說，與復活主聯合，和以活的信心住於主內，就是說我們應當與祂同死：‘豈不知我們這受浸歸入基督耶穌的人，是受浸歸入祂的死麼？’（羅六3）。","他也教我們，欲與主有更深的合一，必定先有與十字架更深的交識才行的。看腓立比三章十節：‘使我認識基督，曉得祂復活的大能，並且曉得和祂一同受苦，效法祂的死。’這是我們應當曉得，並非一個理想或意思的，乃是實際的經歷；其結果就是有能力的生命，勝過罪惡、撒但、疾病、死亡、和世界的生命。但這必定是從回到十字架得著的。若說，不必常施主血於我們的生命，就是不深知祂死的意義。真的，主血已在十字架上流出，可為我們隨時完全贖罪之用，但這還未用完主死的工夫，當有連續的洗罪。","有一個神的聖徒，一次問我一奇妙問題：‘你末了一次的認罪是在甚麼時候？’我那時被這問題困住，不知道怎樣答應；所以我到神前問祂，就會意我從前依靠寶血自動的洗淨我的罪是有錯的；我也已忘記我的罪相了！今我也把這問題問你：甚麼時候是你末了一次的認罪？‘我們若認自己的罪，神是信實的，是公義的，必要赦免我們的罪，洗淨我們一切的不義。’（約壹一9）。","有個東西能阻止神工作於我們中間的，就是罪惡，血氣的生命的活動；它繼續的使我們離開聖靈，是使我們不行於聖靈內的原因。我們的靈常常被這惡能力所影響，故我們雖盡力嘗試，總不能管住我們的靈，而行於神的平靜中。這沒有釘死的惡性，也是撒但和他的惡靈所用以工作的材料，足以煽成火焰；所以這是我們與黑暗權勢常常爭戰的原因，也是他們繼續攻擊我們的‘根據地。’我們或已學過怎樣借寶血才能勝過他們，但若我們仍為他們留‘餘地，’他們總是時時回來攻擊。","十字架是救藥。凡屬主的都曾釘死肉身和情慾（加五24）。但是怎樣？當以罪惡血氣的生命完全降服於主的死裏，當長久持居住主內的態度；這樣，共享祂死的利益，其結果就是得脫離罪和惡性的權勢，以致我們可以行於新生命最超脫的地方。在羅馬八章的起點，我們有這話：‘賜生命聖靈的律在基督耶穌裏。’（2）。除與主完全合一以外，終沒有入屬靈的生命的可能。那合一就是死和生的聯合。凡欲得靈命，而遠離十字架，結果必定是失敗或假冒。","聖靈就是十字架的靈；十字架就是聖靈最高的表示；就是借‘永遠的靈，’主將自己獻與神（看來九14）。","基督的十字架和洗淨","凡知道在死裏與基督合一，而不知道洗淨的緊要的人，實在有大危險。洗淨和與神同行是有關係的。罪非特是犯罪的原動力，並且是污穢。","我們當先明白與主死合一的根基；不然，雖是我們屢求洗淨，惡性仍要污穢我們。有人只知道洗淨的福氣，而不能長久如此；因為他們依靠他們的經歷，過於依靠與主合一於死和復活中神的根基。惟有主的死能阻止惡性的活動。當信徒因信居主內，主的死就使他自由不作罪的奴僕。","但有一問題發生：‘若我住在主內，並向罪算自己是死的，我還要洗淨麼？’是。因為這是信心的態度。或者你有時不持這樣的態度了，或者你乏儆醒，以致順服你的惡性，而被污穢，故需洗淨。無論何種的污穢，都能使你離開主的同在。光在心中說，‘我是住在主的死裏，所以我是自由的，’那是不彀的。","犯罪必當向主認罪，並用主血洗去。主的死是隻一次的，但這寶血是永遠可用的。這是舊約紅母牛的豫表（看民十九2～22）。母牛被殺，存留其灰燼，以為有污穢時用。世上罪人有一贖罪犧牲，但尚當需用這犧牲的‘灰燼。’主的犧牲也是這樣。","沒有人曾到一個地方，在那裏他不用認罪，不用求寶血洗淨的。污穢從內從外都可來的。我們與世界接觸，它能玷污我們。我們所呼吸的道德空氣是玷污的。要和神來往交通，生命的潔淨是最重要的。我們可由詩篇二十四篇三至四節，學得極明白：‘誰能登耶和華的山，能站在祂的聖所；就是手潔心清，魂不向虛妄，起誓不懷詭詐的人。’（另譯）","‘手潔’是指我們所觸的物。在民數記十九章我們看出若一人‘觸’一死物─或無意，或忽略，或在不覺中─他即在儀式上變為不潔，即與得贖崇拜的人隔絕。這豫表是比物質更深的；指明神怎樣為祂的百姓的生命發熱心，並人怎樣因觸著罪惡（思想或事物），就與神失去交通。誰敢說，我們都沒有在有意或無意中，觸過可污我們的物呢？所以常常灑血是必須的。","‘清心’是指生命發源的地方而說的（看箴四23並太十五18～19）。我們有極大極寶貝的應許，‘叫我們既脫離世上從情慾來的敗壞，就得與神的性情有分。’（彼後一4）。我們唯能於神性內，親近神。這神性當掌權。它只能在信徒用信心，將舊性交與十字架的時候掌權。寶血的洗淨，與我們的惡性沒有相干，惟獨釘死纔有效力。‘知道我們的舊人，和祂同釘十字架，’（羅六6），‘凡屬基督耶穌的人，是已經把肉體…釘在十字架上了。’（加五24）。洗淨是除去那斷絕交通，叫人不能站在神前之惡性的活動所生的污穢。‘清心的人有福了！因為他們必得見神。’（太五8）。","‘魂不向虛妄。’魂就是自愛的樞紐─驕傲─就是我們裏面欲被人看見、知道、並聽見的‘我；’就是常說，‘感謝神，因為我不是像別人’的靈性驕傲。這靈性的驕傲偷入最屬靈信徒的心裏，叫他們污穢，叫他們與別人隔絕，愛糾正人事，存吹毛求疵的靈，作判斷諸聖徒的人。但他們若行於光中，像主於光中一樣，他們當有彼此的交通，就是說當與諸聖徒有交通，而主基督寶血將要洗淨他們的罪。‘我們若說自己無罪，便是自欺。’（約壹一8）。自義的性情定我們的罪。‘我們若認自己的罪，’就是承認我們是犯罪成性的，和承認我們有洗淨的必要。沒有一個覺得神與他同在的人，敢說，‘我未犯罪；’但一個得救的罪人所表示於主前的，就是‘我認我罪。’相信寶血的信心 ，就是他的辯護；而與聖徒交通是其結果。","得勝過撒但的地方","當主到十字架時，祂不但贖我們的罪，也把我們屬靈仇敵撒但打敗。這是祂在各各他最重要的成功之一。因為，人不但在裏面是為罪的奴僕，並且外面也是撒但作主。不知主耶穌這一部分的工作，就是叫與罪惡交戰的地位變大軟弱。神的子民，惟有在各各他的得勝裏，才能抵擋近來撒但權勢更厲害的活動。撒但已張布他的權力於教會向天走的路上；這樣，就擱延了主再來地作王的時期。這權力是屬靈的，罪惡的，惟獨屬靈的兵器才能抵擋。但有人問說，‘魔鬼怎能彀阻止基督再來呢？’不過使教會失敗就是了。當主來時，得勝信徒將與祂同掌權管理世界─但他們應當在現今，在此處，學習怎樣藉著與主合一以得勝，和於靈中掌權管治方可。可惜多數神的百姓被俗事佔滿，以致他們不知道靈界的事。","還有人，雖是有更屬靈的腦想，仍是常常失敗，因為他們沒有完全的軍裝以抵敵罪惡的權勢。摩鬼能永遠攻擊他們的工夫，擾亂他們於工作中，但他們仍不知道這攻擊的來路，所以降服以至於失敗。仇敵不但干涉他們的工夫，就是他們的生命，也是他所極恨的目的；家庭的騷擾、分爭、誤會，陸續而來，直至成功了一種空氣，叫他們常常煩惱。神的子女，必定於他們自己的經歷中，知道這些乃是事實。","這些事是不是送來使我們被動的順服他們呢？或者是欲使我們得勝過他們呢？我們不能抵擋他們的緣故，就是因為我們未曾認識這些攻擊的真原因。我們已經忘記了撒但。他作我們一切煩擾的（無聲狡猾的）源頭，已經出了我們的思想之外。但當我們的眼睛開起來，查察這仇敵時 ，我們就知道我們是被召與黑暗權勢有個人的靈戰。我們也得一更大的眼光，知道神對罪惡轄管人的解釋。撒但是反對教會，並管理世界的。我們也知道它們（這些事）是超凡的，是屬撒但的，必須有神子民與復活主合一才能抵擋它們。","祂的子民怎樣得勝過魔鬼和他的軍兵呢？","唯藉著與主完全的合一，並在靈中知道各各他是撒但完全失敗的地方。仇敵是何等謹慎矇蔽這道理呢！他是何等狡猾，要使我們住在羞辱和失敗的地方！約翰十二章三十一至三十二節，是何等明白教我們：舉起的基督就是打敗撒但的─‘現在這世界受審判；這世界的王要被趕出去。我若從地上被舉起來，就要吸引萬人來歸我。’舉起─在甚麼位處呢？是在寶座上麼？不是！是在十字架上。因三十三節明明告訴我們：‘耶穌這話原是指著自己將要怎樣死說的。’","我們念歌羅西二章十五節：‘既將一切執政的掌權的擄來，明顯給眾人看，就仗著十字架誇勝。’保羅在歌羅西書所有的理論就是：主已經大榮耀得勝，我們何必順服他們（仇敵）的權勢呢？何必呢？主死就是撒但和他軍兵的完全覆沒。但若要得這得勝在我們心內作工，我們必要回到十字架，學習操持十字架以抵擋黑暗權勢，就是狂熱的謀使撒但在這世界操權的邪靈。當神的子民站在得勝中時，邪靈所欲成功的就被阻止。當聖徒會意這事時，他將知他個人的交戰不過是普通大爭戰中的一部。魔鬼現在快到他的滑鐵盧！神的子民，請穿上你天上的盔甲，請學怎樣穿。當作主營中一個老練的精兵，不可作一個濫竽者。","假戰爭的日子實在已經過去，真戰爭已經開仗。你的仇敵是強壯，但你在主內比他們更強壯。不要怕他們的臉，因為你已經仰看主耶穌有傷痕的臉！即刻阿！即刻，主將要於榮耀中來操權於這可憐紛亂的世界，你們將要看見主面照耀，好像太陽一樣。"],"updated_at":1700000000},{"item_key":"smdj8/0001.html","collection":"lifestudy","book_title":"創世記生命讀經","chapter_title":"第一篇　創世記——總綱與中心思想","paragraph_index":0,"pinned":0,"paragraphs":["一本奇妙的書","神的呼出","靈與生命","聖經中主要的啟示","聖經其他的功用","舊約","創世記","壹　總綱","貳　中心思想","參　內容","一 神的心願和目的　一1～二3","１　神原始的創造　一1","ａ　動機","ｂ　目的","ｃ　根據","ｄ　憑藉","ｅ　過程","（一）　起初","（二）　神創造","（三）　創造證明神的存在","第一篇　創世記——總綱與中心思想","調速","我們為著聖經讚美主！為著包含在這書中的生命，神聖的生命，永遠的生命，讚美主！也為著祂給我們這機會，與這麼多人，對祂神聖的話語有生命讀經而讚美主！主若許，從今天（一九七四年四月六日）開始，我們要繼續全部聖經的生命研讀，連續在每週末，一卷卷的讀。但願主在我們一路查讀時，賜給我們祂親密的同在，並祂豐厚的膏油。","一本奇妙的書","聖經是一本奇妙的書，它是書中之書，歷經一千六百年才完成，開始於神最大的申言者摩西，結束於使徒約翰。它在結束之後三百年（主後三百九十七年），在北非迦太基的大公會議中被認定。不久以後，聖經卻被天主教鎖禁；從第六世紀一直到十五世紀，幾乎有一千年之久，聖經被鎖禁了，歷史稱這段為黑暗時期。人類社會之所以變為黑暗，是因那包含一切神聖之光的聖經，從人類中被鎖禁了。","接下去，在改教時，神用路德馬丁解開聖經的鎖禁。同時印刷術也發明了，使聖經得以印刷出版。雖然聖經解禁了，但並不那麼解開。可是，我們感謝主，在已過的五個世紀以來，祂藉著好些偉大的教師將祂的話一再解開。我們是站在他們的肩頭上，我們感激他們。我們何等感謝主，今天這聖經向我們是這樣解開，使我們對這活的話能有豐富的生命研讀！","神的呼出","聖經是甚麼？我們知道，“聖經”這辭的意思是“那書。”但這書是甚麼？聖經本身說，“聖經都是神的呼出。” （提後三16） 。聖經乃是神的呼出。它不單是神的話，或神的思想，更是神的呼出。我們所呼出的乃是我們的氣息，這氣息發自我們的所是。因此聖經是神的呼出，乃是從神的所是所呼出的。聖經包含了神的元素。凡神之所是，都包含在這本神聖的書裏。神是光、生命、愛、能力、智慧、以及許多別的項目，這一切神所是的項目，都已被呼出而成了聖經。每當我們帶著敞開的心，敞開的靈來到這書跟前，就能立刻摸著神聖的事物：不僅僅是思想、觀念、知識、字句，乃是深過這一切。我們摸著神的自己。","靈與生命","主耶穌曾說，祂所說的話就是靈，就是生命 （約六63） 。我們能想象到，這本是神的話的聖經就是靈嗎？它不僅是白紙上的黑字；它是一些更高、更深、更豐富且更豐滿的東西——那就是靈和生命。聖經又告訴我們，那靈就是神自己 （約四24） ，而生命也就是基督 （約十四6） 。我不是說聖經就是神自己，乃是說根據主耶穌所說，聖經裏的話就是靈，而靈就是神自己，就是對我們是生命的主。當我們來接觸這話，我們的地位若是對的，心與靈也是敞開的，我們必定接觸到神自己，並且得著生命。","當我們來到神聖的話語跟前，我們整個人幾乎都要用上。我們必須用一顆尋求神的心，用清明的心思，並用敞開的靈。我們若將我們的靈向著神並神的話敞開，就能摸著那在書頁背後的神自己。這不僅僅是用眼睛閱讀，用心思領會，或用心尋求；也是在靈裏接觸神。我們若這樣運用全人，就不單單是領受啟示，乃是讓祂話語所啟示並傳輸的一些神聖元素，輸入我們的靈裏。因此以弗所六章十七節說，“藉著各樣的禱告和祈求，接受神的話。”我們不該單單誦讀、研究，也要“藉著各樣的禱告”接受聖經的話。我們必須禱告著研讀聖經；就是說，我們必須一面讀這神聖的話，一面借禱告操練我們的靈來與主接觸。","聖經中主要的啟示","在聖經中，主要是啟示生命。生命是全部聖經的中心。但甚麼是生命？或者說，誰是生命？答案乃在主耶穌的話裏。祂說，“我就是生命，”又說，“我來了，是要叫人得生命。”聖經就是啟示基督作生命。每逢我們來到聖經跟前，我們必須認識，我們乃是來接觸作我們生命的基督。","整本聖經是一本生命的書，這生命就是基督耶穌自己這神聖而活的人位，祂乃是我們的分。當我們來讀聖經，我們必須來接觸祂，我們不該重複猶太人可憐的歷史，他們查考聖經，因他們以為其中有永遠的生命，然而他們卻不肯到主耶穌那裏 （約五39～40） 。我們切不可只接觸聖經而不接觸主。每當我們打開聖經，我們必須說，“主耶穌！你必須在這裏。這不僅是一本書，這是你的啟示。我不願讀這書卻沒有接觸你，我不願從這書上聽到一些話卻沒有聽到你。我也不願讀這書而沒有看見你。我喜歡見到你的面，我喜歡在這書頁上見到你的所是。哦，主耶穌，照亮你的話，膏抹每一行，好叫我摸著你。”我們需要這樣的靈，來接觸這活的話。","人在受造之後，被擺在伊甸園裏兩棵樹跟前，一棵是生命樹，另一棵是知識樹。人若喫生命樹，就要得著生命樹所指明那神聖的生命。但人受試誘接受了知識樹 （那樹指明神以外的另一個源頭，就是撒但） ，結果乃是死亡。我們接觸聖經，原則是一樣的。我們可以藉著用靈接觸聖經，接受它作一本生命的書；藉著禱告主，我們可以藉著祂的話，接受祂作生命。或者我們也可以藉著單單用頭腦接觸聖經，尋求字句裏的知識，使聖經成為一本知識的書，結果帶進死亡，而不是生命。林後三章六節警告我們說，“那字句（指字句的聖經）殺死人，那靈卻叫人活。”我們不該使聖經僅僅成為一本字句的書而殺死自己。我們必須借接觸主靈來接受聖經，使它對我們成為靈和生命。"],"updated_at":1700000000}];

const fm = FileManager.local();
const statePath = fm.joinPath(fm.documentsDirectory(), STATE_FILENAME);

function defaultState() {
  return {
    version: 1,
    activeIdx: 0,
    serverUrl: "",
    lastSyncTs: 0,
    readings: SEED_READINGS.slice(),
    highlights: [] // { id, item_key, paragraph_index, start_offset, end_offset, quote, color, created_at }
  };
}

function loadState() {
  try {
    if (fm.fileExists(statePath)) {
      const raw = fm.readString(statePath);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && Array.isArray(parsed.readings) && parsed.readings.length) {
          if (!Array.isArray(parsed.highlights)) parsed.highlights = [];
          if (typeof parsed.activeIdx !== "number") parsed.activeIdx = 0;
          return parsed;
        }
      }
    }
  } catch (e) {}
  return defaultState();
}

function saveState(st) {
  try {
    fm.writeString(statePath, JSON.stringify(st));
  } catch (e) {}
}

function tryImportClipboard(st, forceToast) {
  try {
    if (typeof Pasteboard.paste !== "function") return false;
    const clip = Pasteboard.paste();
    if (!clip || clip.indexOf("ministry_widget_sync_v1") === -1) return false;
    const payload = JSON.parse(clip);
    if (!payload || payload.type !== "ministry_widget_sync_v1" || !Array.isArray(payload.readings) || !payload.readings.length) {
      return false;
    }
    const ts = Number(payload.ts || 0);
    if (!forceToast && ts && st.lastSyncTs && ts <= st.lastSyncTs) return false;

    const oldMap = {};
    (st.readings || []).forEach((r) => { oldMap[r.item_key] = r; });
    st.readings = payload.readings.slice(0, 8).map((r) => {
      const prev = oldMap[r.item_key];
      return {
        item_key: String(r.item_key || ""),
        collection: String(r.collection || ""),
        book_title: String(r.book_title || ""),
        chapter_title: String(r.chapter_title || r.item_key || ""),
        paragraph_index: Math.max(0, Number(r.paragraph_index || 0)),
        pinned: r.pinned ? 1 : 0,
        paragraphs: (Array.isArray(r.paragraphs) && r.paragraphs.length)
          ? r.paragraphs
          : (prev && Array.isArray(prev.paragraphs) ? prev.paragraphs : [r.paragraph_preview || "（請在閱讀器打開該篇後再點同步以載入全文段落）"]),
        updated_at: Number(r.updated_at || Date.now() / 1000)
      };
    });
    if (Array.isArray(payload.highlights)) {
      const seen = {};
      (st.highlights || []).forEach((h) => { if (h && h.id) seen[h.id] = h; });
      payload.highlights.forEach((h) => { if (h && h.id) seen[h.id] = h; });
      st.highlights = Object.values(seen);
    }
    if (payload.serverUrl) st.serverUrl = String(payload.serverUrl);
    st.lastSyncTs = ts || Date.now();
    let nextActive = 0;
    if (payload.activeKey) {
      const foundIdx = st.readings.findIndex((r) => r.item_key === String(payload.activeKey));
      if (foundIdx >= 0) nextActive = foundIdx;
    }
    st.activeIdx = nextActive;
    saveState(st);
    return true;
  } catch (e) {
    return false;
  }
}

async function tryRefreshFromServer(st) {
  if (!st.serverUrl) return false;
  try {
    const req = new Request(st.serverUrl.replace(/\/+$/, "") + "/api/ios-widget-state");
    req.timeoutInterval = 2;
    const data = await req.loadJSON();
    if (data && Array.isArray(data.readings) && data.readings.length) {
      st.readings = data.readings.slice(0, 12);
      if (st.activeIdx >= st.readings.length) st.activeIdx = 0;
      if (Array.isArray(data.highlights)) {
        const seen = {};
        (st.highlights || []).forEach((h) => { if (h && h.id) seen[h.id] = h; });
        data.highlights.forEach((h) => { if (h && h.id) seen[h.id] = h; });
        st.highlights = Object.values(seen);
      }
      saveState(st);
      return true;
    }
  } catch (e) {}
  return false;
}

function ensureReadings(st) {
  if (!st.readings || !st.readings.length) {
    st.readings = SEED_READINGS.slice();
  }
  if (st.activeIdx < 0 || st.activeIdx >= st.readings.length) st.activeIdx = 0;
}

function resolveWidgetIndex(st, paramStr, explicitBidx) {
  ensureReadings(st);
  const len = st.readings.length;
  if (typeof explicitBidx === "number" && !isNaN(explicitBidx) && explicitBidx >= 0 && explicitBidx < len) {
    return explicitBidx;
  }
  const p = String(paramStr || "").trim();
  if (p && !/^(next_book|prev_book|next_para|prev_para|highlight|open|pick_book|sync_clipboard)$/i.test(p)) {
    if (/^\d+$/.test(p)) {
      const n = parseInt(p, 10) - 1;
      if (n >= 0 && n < len) return n;
    }
    const pl = p.toLowerCase();
    const hit = st.readings.findIndex((r) =>
      String(r.book_title || "").toLowerCase().indexOf(pl) !== -1 ||
      String(r.chapter_title || "").toLowerCase().indexOf(pl) !== -1 ||
      String(r.item_key || "").toLowerCase().indexOf(pl) !== -1
    );
    if (hit >= 0) return hit;
  }
  return st.activeIdx;
}

function getCurrentItem(st, explicitIdx) {
  ensureReadings(st);
  const idx = (typeof explicitIdx === "number" && explicitIdx >= 0 && explicitIdx < st.readings.length)
    ? explicitIdx
    : st.activeIdx;
  return st.readings[idx];
}

function isParaHighlighted(st, itemKey, pidx) {
  return (st.highlights || []).some(
    (h) => h && h.item_key === itemKey && Number(h.paragraph_index) === Number(pidx)
  );
}

function toggleParaHighlight(st, item, pidx) {
  const paras = item.paragraphs || [];
  const txt = paras[pidx] || "";
  if (!txt) return false;
  const idx = (st.highlights || []).findIndex(
    (h) => h && h.item_key === item.item_key && Number(h.paragraph_index) === Number(pidx)
      && (h.start_offset === 0 || h.start_offset == null)
  );
  if (idx >= 0) {
    st.highlights.splice(idx, 1);
    saveState(st);
    return false;
  }
  const hl = {
    id: "hl_ios_" + Date.now() + "_" + pidx,
    item_key: item.item_key,
    collection: item.collection || "",
    book_title: item.book_title || "",
    chapter_title: item.chapter_title || "",
    paragraph_index: pidx,
    start_offset: 0,
    end_offset: txt.length,
    quote: txt.slice(0, 240),
    color: "amber",
    note: "iPhone 桌面小工具劃線",
    created_at: Date.now() / 1000
  };
  st.highlights.unshift(hl);
  saveState(st);
  if (st.serverUrl) {
    try {
      const req = new Request(st.serverUrl.replace(/\/+$/, "") + "/api/highlights");
      req.method = "POST";
      req.headers = { "Content-Type": "application/json" };
      req.body = JSON.stringify(hl);
      req.timeoutInterval = 2;
      req.loadJSON().catch(() => {});
    } catch (e) {}
  }
  return true;
}

function actionUrl(action, bidx) {
  let u = "scriptable:///run?scriptName=" + encodeURIComponent(SCRIPT_NAME) + "&action=" + encodeURIComponent(action);
  if (typeof bidx === "number" && bidx >= 0) u += "&bidx=" + bidx;
  return u;
}

function addActionPill(row, label, action, bgHex, txtHex, bidx) {
  const pill = row.addStack();
  pill.backgroundColor = new Color(bgHex);
  pill.cornerRadius = 7;
  pill.setPadding(4, 6, 4, 6);
  pill.centerAlignContent();
  pill.url = actionUrl(action, bidx);
  const t = pill.addText(label);
  t.font = Font.semiboldSystemFont(10.5);
  t.textColor = new Color(txtHex);
  t.lineLimit = 1;
  t.minimumScaleFactor = 0.78;
}

function buildDesktopWidget(st) {
  const w = new ListWidget();
  w.backgroundColor = new Color("#FAF6EE");
  w.setPadding(9, 10, 9, 10);

  const wParam = String(args.widgetParameter || "").trim();
  const wIdx = resolveWidgetIndex(st, wParam, -1);
  const hasLockedParam = Boolean(wParam && !/^(next_book|prev_book|next_para|prev_para|highlight|open|pick_book|sync_clipboard)$/i.test(wParam));
  const cur = getCurrentItem(st, wIdx);
  const paras = cur.paragraphs || [];
  const totalParas = Math.max(1, paras.length);
  const pidx = Math.max(0, Math.min(totalParas - 1, Number(cur.paragraph_index || 0)));
  const paraText = paras[pidx] || "（無段落內容）";
  const hlHit = isParaHighlighted(st, cur.item_key, pidx);
  const family = config.widgetFamily || "medium";

  // Header
  const hdr = w.addStack();
  hdr.layoutHorizontally();
  hdr.centerAlignContent();
  hdr.backgroundColor = new Color("#8B2635");
  hdr.cornerRadius = 9;
  hdr.setPadding(5, 8, 5, 8);
  hdr.url = actionUrl("open", wIdx);

  const titleCol = hdr.addStack();
  titleCol.layoutVertically();
  const chLabel = cur.chapter_title || cur.item_key;
  const sameBk = cur.book_title && String(cur.book_title).replace(/[\s\u3000]/g, "") === String(chLabel).replace(/[\s\u3000]/g, "");
  const btTxt = titleCol.addText((cur.book_title && !sameBk) ? ("📖 " + cur.book_title) : "📖 主恢復書報");
  btTxt.font = Font.semiboldSystemFont(9.5);
  btTxt.textColor = new Color("#F6DFB0");
  btTxt.lineLimit = 1;
  const chTxt = titleCol.addText(chLabel);
  chTxt.font = Font.boldSystemFont(11.5);
  chTxt.textColor = new Color("#FFFFFF");
  chTxt.lineLimit = 1;

  hdr.addSpacer();
  const cntPill = hdr.addStack();
  cntPill.backgroundColor = new Color("#FFFFFF", 0.22);
  cntPill.cornerRadius = 6;
  cntPill.setPadding(3, 6, 3, 6);
  cntPill.url = actionUrl(hasLockedParam ? "open" : "pick_book", wIdx);
  const cntTxt = cntPill.addText((wIdx + 1) + "/" + st.readings.length + (hasLockedParam ? " 📌" : " ▾"));
  cntTxt.font = Font.semiboldSystemFont(10);
  cntTxt.textColor = new Color("#FFFFFF");

  w.addSpacer(5);

  // Meta row
  const metaRow = w.addStack();
  metaRow.layoutHorizontally();
  metaRow.centerAlignContent();
  const pInd = metaRow.addText("📍 第 " + (pidx + 1) + " / " + totalParas + " 段");
  pInd.font = Font.mediumSystemFont(10);
  pInd.textColor = new Color("#7D756C");
  metaRow.addSpacer();
  const hlInd = metaRow.addText(hlHit ? "🖍️ 本段已劃線" : "👆 點右上 ▾ 可選書");
  hlInd.font = Font.semiboldSystemFont(9.5);
  hlInd.textColor = new Color(hlHit ? "#8B2635" : "#9E9589");

  w.addSpacer(4);

  // Body card
  const bodyBox = w.addStack();
  bodyBox.layoutVertically();
  bodyBox.backgroundColor = hlHit ? new Color("#FFF0C2") : new Color("#EFE8DA", 0.55);
  bodyBox.cornerRadius = 8;
  bodyBox.setPadding(6, 8, 6, 8);
  bodyBox.url = actionUrl("open", wIdx);

  const bodyTxt = bodyBox.addText(paraText);
  bodyTxt.font = Font.systemFont(family === "large" ? 13.5 : 12.5);
  bodyTxt.textColor = new Color("#1F1D1A");
  bodyTxt.lineLimit = family === "large" ? 12 : (family === "small" ? 4 : 4);
  bodyTxt.minimumScaleFactor = 0.85;

  w.addSpacer(5);

  // Action bar
  const bar = w.addStack();
  bar.layoutHorizontally();
  bar.centerAlignContent();
  if (family === "small") {
    addActionPill(bar, "選書 ▾", "pick_book", "#EDE4D3", "#4E4840", wIdx);
    bar.addSpacer(4);
    addActionPill(bar, "下段 ▼", "next_para", "#F7E3E5", "#8B2635", wIdx);
  } else {
    addActionPill(bar, "選書 ▾", "pick_book", "#EDE4D3", "#4E4840", wIdx);
    bar.addSpacer(4);
    addActionPill(bar, "▲ 上段", "prev_para", "#EDE4D3", "#4E4840", wIdx);
    bar.addSpacer(4);
    addActionPill(bar, "下一段 ▼", "next_para", "#F7E3E5", "#8B2635", wIdx);
    bar.addSpacer();
    addActionPill(bar, hlHit ? "✅ 已劃線" : "🖍️ 劃線", "highlight", "#FAE7B8", "#6B3D08", wIdx);
  }

  return w;
}

function buildInteractiveHtml(st, toastMsg) {
  const safeStateJson = JSON.stringify(st).replace(/<\/script/gi, "<\\/script");
  const safeToast = JSON.stringify(toastMsg || "");
  return `<!DOCTYPE html>
<html lang="zh-Hant">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width,initial-scale=1,maximum-scale=1,viewport-fit=cover" />
<title>主恢復書報・iPhone 隨身讀卡小工具</title>
<style>
  :root { --bg:#FAF6EE; --card:#FFFDF9; --ink:#221D18; --soft:#645B50; --acc:#8B2635; --gold:#9E6A1C; --border:#E5DCCA; }
  * { box-sizing:border-box; }
  body { margin:0; font-family:-apple-system,"PingFang TC",sans-serif; background:var(--bg); color:var(--ink); padding:10px 12px 24px; }
  .hdr { background:var(--acc); color:#fff; border-radius:14px; padding:12px 14px; margin-bottom:10px; box-shadow:0 4px 12px rgba(139,38,53,.18); }
  .hdr-top { display:flex; justify-content:space-between; align-items:center; gap:8px; flex-wrap:wrap; }
  .hdr-book { font-size:12px; color:#F6DFB0; font-weight:700; }
  .hdr-title { font-size:17px; font-weight:700; margin-top:2px; font-family:"PingFang TC","Songti TC",serif; }
  .btn-row { display:flex; gap:6px; flex-wrap:wrap; margin-top:8px; }
  button { border:1px solid var(--border); background:var(--card); color:var(--ink); border-radius:9px; padding:6px 10px; font-size:12.5px; font-weight:600; cursor:pointer; }
  .btn-hdr { background:rgba(255,255,255,.2); color:#fff; border-color:rgba(255,255,255,.32); }
  .btn-acc { background:var(--acc); color:#fff; border-color:var(--acc); }
  .btn-gold { background:#FAE7B8; color:#6B3D08; border-color:#E0B654; }
  .pills { display:flex; gap:6px; overflow-x:auto; padding-bottom:8px; -webkit-overflow-scrolling:touch; }
  .pill { white-space:nowrap; border-radius:99px; font-size:12px; padding:5px 11px; background:#F1ECE1; border:1px solid var(--border); }
  .pill.active { background:var(--acc); color:#fff; border-color:var(--acc); }
  .stage { background:var(--card); border:1px solid var(--border); border-radius:14px; padding:12px; box-shadow:0 2px 10px rgba(0,0,0,.05); }
  .para { padding:9px 10px; border-radius:9px; margin-bottom:8px; font-size:17px; line-height:1.85; font-family:"Songti TC","PMingLiU",serif; border-left:3px solid transparent; }
  .para.cur { background:#FBF6E9; border-left-color:var(--acc); }
  .hl-mark { border-radius:3px; padding:1px 2px; }
  .hl-amber { background:#FCE59B; border-bottom:2px solid #D97706; }
  .hl-green { background:#BBF7D0; border-bottom:2px solid #16A34A; }
  .hl-blue { background:#BAE6FD; border-bottom:2px solid #0284C7; }
  .hl-rose { background:#FECDD3; border-bottom:2px solid #E11D48; }
  .qb { position:fixed; bottom:16px; left:50%; transform:translateX(-50%); display:none; align-items:center; gap:7px; background:#231D18; color:#fff; padding:8px 12px; border-radius:99px; z-index:99; box-shadow:0 10px 28px rgba(0,0,0,.3); }
  .qb.open { display:flex; }
  .dot { width:24px; height:24px; border-radius:50%; border:2px solid rgba(255,255,255,.8); padding:0; }
  .toast { position:fixed; top:12px; left:50%; transform:translateX(-50%); background:#1F1A15; color:#fff; padding:7px 14px; border-radius:99px; font-size:12.5px; display:none; z-index:100; }
</style>
</head>
<body>
<div class="toast" id="toast"></div>
<div class="hdr" id="swipeHeader">
  <div class="hdr-top">
    <div>
      <div class="hdr-book" id="bookTitle"></div>
      <div class="hdr-title" id="chapTitle"></div>
    </div>
    <span id="bookCount" style="font-size:12px;font-weight:700;background:rgba(255,255,255,.22);padding:3px 9px;border-radius:99px;"></span>
  </div>
  <div class="btn-row">
    <button class="btn-hdr" onclick="stepBook(-1)">‹ 上一篇在讀</button>
    <button class="btn-hdr" onclick="stepBook(1)">下一篇在讀 ›</button>
    <button class="btn-hdr" onclick="stepPara(-1)">▲ 上一段</button>
    <button class="btn-hdr" onclick="stepPara(1)">下一段 ▼</button>
    <button class="btn-gold" onclick="highlightCurrentPara()">🖍️ 劃線本段</button>
  </div>
</div>
<div class="pills" id="bookPills"></div>
<div class="stage" id="readerStage">
  <div style="font-size:12px;color:var(--soft);margin-bottom:8px;">
    💡 左右滑動上方書名或空白處可轉書；長按反白<strong>任意 1 個字或詞句</strong>即可直接四色劃線，並同步顯示於 iPhone 桌面 Widget！
  </div>
  <div id="parasWrap"></div>
</div>
<div style="display:flex;gap:8px;justify-content:center;flex-wrap:wrap;margin-top:12px;">
  <button class="btn-acc" onclick="openPwaReader()" style="background:#0F766E;border-color:#0F766E;">📚 開啟主閱讀器（直達本篇與段落）</button>
  <button onclick="importFromClipboard()">📋 從剪貼簿同步書單</button>
  <button class="btn-acc" onclick="copyHighlightsOut()">📤 複製小工具劃線回主閱讀器</button>
  <button onclick="pickFullReader()">📂 本機單檔 .html</button>
</div>

<div class="qb" id="qb" ontouchstart="lastQbTouch=Date.now()" onmousedown="lastQbTouch=Date.now();event.preventDefault()">
  <span id="qbPrev" style="font-size:12px;max-width:85px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;"></span>
  <button class="dot" style="background:#FACC15" onclick="saveSel('amber')"></button>
  <button class="dot" style="background:#4ADE80" onclick="saveSel('green')"></button>
  <button class="dot" style="background:#38BDF8" onclick="saveSel('blue')"></button>
  <button class="dot" style="background:#FB7185" onclick="saveSel('rose')"></button>
  <button style="padding:3px 8px;border-radius:99px;font-size:11.5px;background:#444;color:#fff;border:none;" onclick="closeQb(true)">✕</button>
</div>

<script>
const STATE = ${safeStateJson};
let pendingSel = null;
let lastQbTouch = 0;

function esc(s){return String(s||"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;");}
function toast(m,ms){const e=document.getElementById("toast");e.textContent=m;e.style.display="block";clearTimeout(e._t);e._t=setTimeout(()=>e.style.display="none",ms||2200);}
function persist(){
  try {
    const encoded = encodeURIComponent(JSON.stringify(STATE));
    window.location.href = "ministry://save?data=" + encoded;
  } catch (e) {}
}

function renderParaHtml(raw, pidx, itemKey) {
  const hls = (STATE.highlights || []).filter(h => h.item_key === itemKey && Number(h.paragraph_index) === pidx);
  if (!hls.length) return esc(raw);
  const segs = [];
  hls.forEach((h) => {
    let s = typeof h.start_offset === "number" ? h.start_offset : 0;
    let e = typeof h.end_offset === "number" ? h.end_offset : raw.length;
    if (e <= s || e > raw.length) {
      const idx = h.quote ? raw.indexOf(h.quote) : 0;
      if (idx >= 0) { s = idx; e = idx + (h.quote ? h.quote.length : raw.length); }
      else { s = 0; e = raw.length; }
    }
    segs.push({ s: Math.max(0, s), e: Math.min(raw.length, e), color: h.color || "amber", id: h.id });
  });
  segs.sort((a, b) => a.s - b.s);
  let out = "", pos = 0;
  segs.forEach((g) => {
    const a = Math.max(pos, g.s), b = Math.max(a, g.e);
    if (a > pos) out += esc(raw.slice(pos, a));
    if (b > a) out += '<mark class="hl-mark hl-' + esc(g.color) + '" onclick="delHl(\\'' + esc(g.id) + '\\',event)">' + esc(raw.slice(a, b)) + '</mark>';
    pos = Math.max(pos, b);
  });
  if (pos < raw.length) out += esc(raw.slice(pos));
  return out;
}

function render() {
  if (!STATE.readings || !STATE.readings.length) return;
  if (STATE.activeIdx < 0 || STATE.activeIdx >= STATE.readings.length) STATE.activeIdx = 0;
  const cur = STATE.readings[STATE.activeIdx];
  const paras = cur.paragraphs || [];
  const pidx = Math.max(0, Math.min(Math.max(0, paras.length - 1), Number(cur.paragraph_index || 0)));
  cur.paragraph_index = pidx;

  document.getElementById("bookTitle").textContent = cur.book_title ? ("📖 " + cur.book_title) : "📖 主恢復書報";
  document.getElementById("chapTitle").textContent = cur.chapter_title || cur.item_key;
  document.getElementById("bookCount").textContent = (STATE.activeIdx + 1) + " / " + STATE.readings.length;

  document.getElementById("bookPills").innerHTML = STATE.readings.map((r, i) => {
    const lbl = (r.book_title ? r.book_title.slice(0, 6) + "・" : "") + (r.chapter_title || r.item_key).slice(0, 12);
    return '<button class="pill ' + (i === STATE.activeIdx ? 'active' : '') + '" onclick="selectBook(' + i + ')">' + esc(lbl) + '</button>';
  }).join("");

  document.getElementById("parasWrap").innerHTML = paras.map((txt, idx) =>
    '<div class="para ' + (idx === pidx ? 'cur' : '') + '" data-pidx="' + idx + '" onclick="setCurPara(' + idx + ')">' + renderParaHtml(txt, idx, cur.item_key) + '</div>'
  ).join("");

  const activeEl = document.querySelector('.para[data-pidx="' + pidx + '"]');
  if (activeEl) activeEl.scrollIntoView({ behavior: "smooth", block: "center" });
}

function selectBook(i) { STATE.activeIdx = i; persist(); render(); }
function stepBook(d) {
  const n = STATE.readings.length;
  STATE.activeIdx = ((STATE.activeIdx + d) % n + n) % n;
  persist(); render();
}
function stepPara(d) {
  const cur = STATE.readings[STATE.activeIdx];
  const n = (cur.paragraphs || []).length;
  if (!n) return;
  cur.paragraph_index = Math.max(0, Math.min(n - 1, Number(cur.paragraph_index || 0) + d));
  persist(); render();
}
function setCurPara(idx) {
  const sel = window.getSelection();
  if (sel && !sel.isCollapsed && sel.toString().trim().length) return;
  const cur = STATE.readings[STATE.activeIdx];
  cur.paragraph_index = idx;
  persist();
  document.querySelectorAll(".para").forEach((el, i) => el.classList.toggle("cur", i === idx));
}
function highlightCurrentPara() {
  const cur = STATE.readings[STATE.activeIdx];
  const idx = Number(cur.paragraph_index || 0);
  const txt = (cur.paragraphs || [])[idx] || "";
  if (!txt) return;
  STATE.highlights.unshift({
    id: "hl_ios_" + Date.now() + "_" + idx,
    item_key: cur.item_key,
    book_title: cur.book_title,
    chapter_title: cur.chapter_title,
    paragraph_index: idx,
    start_offset: 0,
    end_offset: txt.length,
    quote: txt.slice(0, 240),
    color: "amber",
    note: "iPhone 小工具劃線",
    created_at: Date.now() / 1000
  });
  persist(); render(); toast("🖍️ 已劃線第 " + (idx + 1) + " 段！");
}
function delHl(id, ev) {
  const sel = window.getSelection();
  if (sel && !sel.isCollapsed && sel.toString().trim().length) return;
  if (ev) ev.stopPropagation();
  if (!confirm("要刪除呢條螢光筆劃線嗎？")) return;
  STATE.highlights = STATE.highlights.filter(h => h.id !== id);
  persist(); render(); toast("已刪除劃線");
}

function textOffset(el, node, offset) {
  try {
    const r = document.createRange();
    r.setStart(el, 0); r.setEnd(node, offset);
    return r.toString().length;
  } catch (e) { return 0; }
}
function checkSel() {
  if (Date.now() - lastQbTouch < 850 && pendingSel) return;
  const sel = window.getSelection();
  if (!sel || sel.isCollapsed || !sel.toString().trim()) { closeQb(false); return; }
  const range = sel.getRangeAt(0);
  let pEl = range.startContainer;
  while (pEl && pEl.nodeType !== 1) pEl = pEl.parentNode;
  pEl = pEl ? pEl.closest(".para") : null;
  if (!pEl) return;
  const pidx = parseInt(pEl.dataset.pidx || "0", 10);
  const cur = STATE.readings[STATE.activeIdx];
  const raw = (cur.paragraphs || [])[pidx] || "";
  let s = textOffset(pEl, range.startContainer, range.startOffset);
  let e = textOffset(pEl, range.endContainer, range.endOffset);
  if (e < s) { const t = s; s = e; e = t; }
  const q = raw.slice(s, e).trim();
  if (!q) return;
  pendingSel = { pidx, s: Math.max(0, s), e: Math.min(raw.length, e), q };
  document.getElementById("qbPrev").textContent = "「" + q + "」";
  document.getElementById("qb").classList.add("open");
}
function closeQb(clr) {
  document.getElementById("qb").classList.remove("open");
  if (clr) { pendingSel = null; try { window.getSelection().removeAllRanges(); } catch (e) {} }
}
function saveSel(color) {
  lastQbTouch = Date.now();
  if (!pendingSel) return;
  const cur = STATE.readings[STATE.activeIdx];
  const p = pendingSel;
  closeQb(true);
  STATE.highlights.unshift({
    id: "hl_ios_" + Date.now() + "_" + p.pidx,
    item_key: cur.item_key,
    book_title: cur.book_title,
    chapter_title: cur.chapter_title,
    paragraph_index: p.pidx,
    start_offset: p.s,
    end_offset: p.e,
    quote: p.q,
    color: color || "amber",
    note: "iPhone 小工具單字劃線",
    created_at: Date.now() / 1000
  });
  persist(); render(); toast("已劃線「" + p.q.slice(0, 8) + "」！");
}
function openPwaReader() {
  const cur = (STATE.readings && STATE.readings[STATE.activeIdx]) || {};
  const k = encodeURIComponent(cur.item_key || "");
  const p = Math.max(0, Number(cur.paragraph_index || 0));
  window.location.href = "ministry://open_pwa?key=" + k + "&pidx=" + p;
}
function openFullReader() { window.location.href = "ministry://open_full_reader"; }
function pickFullReader() { window.location.href = "ministry://pick_full_reader"; }
function importFromClipboard() { window.location.href = "ministry://import_clipboard"; }
function copyHighlightsOut() {
  const payload = JSON.stringify({ type: "ministry_widget_highlights_v1", highlights: STATE.highlights || [] });
  window.location.href = "ministry://copy_text?text=" + encodeURIComponent(payload);
}

document.addEventListener("selectionchange", () => setTimeout(checkSel, 160));
document.getElementById("parasWrap").addEventListener("touchend", () => setTimeout(checkSel, 140));
let tx = 0, ty = 0;
document.getElementById("swipeHeader").addEventListener("touchstart", (e) => { if (e.touches[0]) { tx = e.touches[0].clientX; ty = e.touches[0].clientY; } }, { passive: true });
document.getElementById("swipeHeader").addEventListener("touchend", (e) => {
  if (!e.changedTouches[0]) return;
  const dx = e.changedTouches[0].clientX - tx, dy = e.changedTouches[0].clientY - ty;
  if (Math.abs(dx) > 55 && Math.abs(dx) > Math.abs(dy) * 1.6) stepBook(dx < 0 ? 1 : -1);
}, { passive: true });

render();
if (${safeToast}) toast(${safeToast});
</script>
</body>
</html>`;
}

async function main() {
  let state = loadState();
  const fullReaderPath = fm.joinPath(fm.documentsDirectory(), "full_reader_ios.html");
  const qParams = args.queryParameters || {};
  const action = qParams.action || "";
  const rawBidx = qParams.bidx !== undefined ? parseInt(String(qParams.bidx), 10) : -1;
  let toastMsg = "";

  const clipImported = tryImportClipboard(state, action === "sync_clipboard");
  if (clipImported) {
    toastMsg = "✅ 已同步小工具專屬書單至 iPhone 桌面！";
  }
  await tryRefreshFromServer(state);

  const effIdx = resolveWidgetIndex(state, args.widgetParameter, rawBidx);
  const cur = getCurrentItem(state, effIdx);
  if (action === "open" && rawBidx >= 0 && rawBidx < state.readings.length) {
    state.activeIdx = rawBidx;
  } else if (action === "pick_book" && !config.runsInWidget) {
    ensureReadings(state);
    const picker = new Alert();
    picker.title = "📱 選擇桌面小工具顯示的書報";
    picker.message = "點選即切換（提示：長按桌面小工具 →「編輯小工具 → Parameter」輸入 1、2 或書名，可放多個小工具各自顯示不同書報！）";
    state.readings.forEach((r, i) => {
      const bk = r.book_title ? ("《" + r.book_title + "》") : "";
      const ch = r.chapter_title || r.item_key;
      const same = r.book_title && String(r.book_title).replace(/[\s\u3000]/g, "") === String(ch).replace(/[\s\u3000]/g, "");
      const lbl = (i === state.activeIdx ? "✓ " : "") + (i + 1) + ". " + (same ? bk : (bk + ch));
      picker.addAction(lbl);
    });
    picker.addAction("📚 開啟主閱讀器挑選更多書報");
    picker.addCancelAction("取消");
    const chosen = await picker.presentSheet();
    if (chosen >= 0 && chosen < state.readings.length) {
      state.activeIdx = chosen;
      saveState(state);
      Script.complete();
      return;
    } else if (chosen === state.readings.length) {
      const base = (state.serverUrl && /^https?:\/\//i.test(state.serverUrl))
        ? (state.serverUrl.replace(/\/+$/, "") + "/?drawer=reading")
        : (PWA_BASE_URL + "?drawer=reading");
      Safari.open(base);
      Script.complete();
      return;
    }
  } else if (action === "next_book") {
    state.activeIdx = (state.activeIdx + 1) % state.readings.length;
    saveState(state);
  } else if (action === "prev_book") {
    state.activeIdx = (state.activeIdx - 1 + state.readings.length) % state.readings.length;
    saveState(state);
  } else if (action === "next_para") {
    const n = (cur.paragraphs || []).length;
    if (n > 0) cur.paragraph_index = Math.min(n - 1, Number(cur.paragraph_index || 0) + 1);
    saveState(state);
  } else if (action === "prev_para") {
    cur.paragraph_index = Math.max(0, Number(cur.paragraph_index || 0) - 1);
    saveState(state);
  } else if (action === "highlight") {
    const added = toggleParaHighlight(state, cur, Number(cur.paragraph_index || 0));
    toastMsg = added ? "🖍️ 已劃線本段並同步保存！" : "已取消本段劃線";
  }

  if (config.runsInWidget) {
    const widget = buildDesktopWidget(state);
    Script.setWidget(widget);
    Script.complete();
    return;
  }

  const wv = new WebView();
  wv.shouldAllowRequest = (req) => {
    const url = req && req.url ? String(req.url) : "";
    if (url.startsWith("ministry://save?data=")) {
      try {
        const raw = decodeURIComponent(url.slice("ministry://save?data=".length));
        const nextSt = JSON.parse(raw);
        if (nextSt && Array.isArray(nextSt.readings)) {
          saveState(nextSt);
          state = nextSt;
        }
      } catch (e) {}
      return false;
    }
    if (url.startsWith("ministry://open_pwa")) {
      try {
        const qPart = url.split("?")[1] || "";
        let keyVal = "", pidxVal = "0";
        qPart.split("&").forEach((kv) => {
          const idx = kv.indexOf("=");
          if (idx > 0) {
            const k = kv.slice(0, idx), v = decodeURIComponent(kv.slice(idx + 1));
            if (k === "key") keyVal = v;
            else if (k === "pidx") pidxVal = v;
          }
        });
        const base = (state.serverUrl && /^https?:\/\//i.test(state.serverUrl))
          ? (state.serverUrl.replace(/\/+$/, "") + "/")
          : PWA_BASE_URL;
        const target = keyVal
          ? (base + "?open=" + encodeURIComponent(keyVal) + "&pidx=" + encodeURIComponent(pidxVal))
          : base;
        Safari.open(target);
      } catch (e) {
        Safari.open(PWA_BASE_URL);
      }
      return false;
    }
    if (url === "ministry://open_full_reader" || url === "ministry://pick_full_reader") {
      (async () => {
        try {
          let htmlStr = null;
          if (url === "ministry://open_full_reader" && fm.fileExists(fullReaderPath)) {
            htmlStr = fm.readString(fullReaderPath);
          }
          if (!htmlStr && url === "ministry://open_full_reader") {
            try {
              try {
                const jp = wv.evaluateJavaScript('toast("⏳ 首次自動下載完整書庫（約 3 秒），之後永久離線秒開…", 20000);');
                if (jp && typeof jp.catch === "function") jp.catch(() => {});
              } catch (je) {}
              const dlReq = new Request("https://drive.google.com/uc?export=download&id=1EHUwS_kEQbNr0Yeo8qdryDN7kx_sqvEw");
              dlReq.timeoutInterval = 45;
              const fetched = await dlReq.loadString();
              if (fetched && fetched.length > 500000 && fetched.indexOf("bootstrapApp") !== -1) {
                htmlStr = fetched;
                fm.writeString(fullReaderPath, htmlStr);
              }
            } catch (fetchErr) {}
          }
          if (!htmlStr) {
            const picked = await DocumentPicker.open();
            if (!picked || !picked.length) return;
            htmlStr = fm.readString(picked[0]);
            if (htmlStr && htmlStr.length > 10000) {
              fm.writeString(fullReaderPath, htmlStr);
            }
          }
          if (htmlStr) {
            await wv.loadHTML(htmlStr, "https://ministry-reader.local");
          }
        } catch (err) {
          const a = new Alert();
          a.title = "開啟完整閱讀器提示";
          a.message = "請確認手機暫時連接網路以首次自動下載完整書庫，或於「檔案」中選取「主恢復書報繁體離線閱讀器-iOS-iPhone版.html」。";
          a.addAction("好");
          a.present();
        }
      })();
      return false;
    }
    if (url.startsWith("scriptable:///run") && url.indexOf("sync_clipboard") !== -1) {
      const ok = tryImportClipboard(state, true);
      const a = new Alert();
      a.title = ok ? "✅ 已同步至 iPhone 桌面 Widget" : "同步提示";
      a.message = ok
        ? "已將您目前閱讀中的書報與段落更新至 iPhone 桌面小工具！"
        : "剪貼簿尚無同步資料。";
      a.addAction("好");
      a.present();
      return false;
    }
    if (url === "ministry://import_clipboard") {
      const ok = tryImportClipboard(state, true);
      wv.loadHTML(buildInteractiveHtml(state, ok ? "✅ 已從剪貼簿匯入最新在讀書單！" : "剪貼簿尚無可匯入的書單同步資料"), "https://ministry-reader.local");
      return false;
    }
    if (url.startsWith("ministry://copy_text?text=")) {
      try {
        const txt = decodeURIComponent(url.slice("ministry://copy_text?text=".length));
        if (typeof Pasteboard.copy === "function") Pasteboard.copy(txt);
        const a = new Alert();
        a.title = "已複製劃線資料";
        a.message = "請返回主閱讀器「筆記／離線」貼上同步！";
        a.addAction("好");
        a.present();
      } catch (e) {}
      return false;
    }
    return true;
  };
  await wv.loadHTML(buildInteractiveHtml(state, toastMsg), "https://ministry-reader.local");
  await wv.present(false);
  Script.complete();
}

await main();
