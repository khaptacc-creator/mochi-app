# Thất Giới (Mochi World, từ v179)

**Cốt truyện.** Hai anh em Khôi và Linh bị cuốn sách trắng hút vào thế giới mất chữ. Vô Ngôn Ma Đế xuất hiện; người chơi chọn anh hoặc em gái, đánh trận mở đầu (đáp án toàn ký hiệu loạn, không thể thắng), ngất đi và nghe tiếng người còn lại bị bắt. Trưởng làng Hạc đánh thức, hành trình bắt đầu. Hạ mỗi bạo chúa được một manh mối, hạ Ma Đế là đoàn tụ.

**Cấu trúc.** 7 tầng: Nhập môn, N5…N1, Tối thượng (TOEIC/IELTS/HSK dùng mốc tương đương). Tầng 1–6 có 6 vùng đất: Từ vựng, Ngữ pháp, Nghe, Nói, Đọc, Viết. Mỗi vùng: Đền học → Ải 1 → Ải 2 → boss kỹ năng (tổng 36 con).

**Luật "chưa lĩnh hội".** Bạo chúa của tầng khiêu chiến được bất cứ lúc nào và hỏi cả 6 kỹ năng. Kỹ năng nào chưa hạ boss vùng thì đáp án là ký hiệu loạn, chọn gì cũng sai; những câu này không tính vào thống kê hay ôn tập (`q.gb`).

**Hệ thống gắn với hành trình.** Lĩnh hội kỹ năng cho 1 bí kỹ (Thần Nhãn, Kim Chung, Thời Ngưng, Long Hống, Thấu Thị, Hồi Xuân), dùng 1 lần mỗi trận. Hạ bạo chúa cho hình thái biến hình và trứng thú cưng; mỗi loài thú có một nội tại. Trang Nhiệm vụ liệt kê 6 kỹ năng + bạo chúa của chương hiện tại. Bạo chúa hồi sinh sau 14 ngày, Ma Đế 30 ngày.

**Mã.** Khối `v178: Thất Giới` … `hết v178` trong `index.html`. Dữ liệu: `TW` (tầng), `TWR` (vùng đất), `TW_SK` (bí kỹ), `TW_PET`; trạng thái `twL(i,k)`; câu hỏi `twQ`, `twPool`, `twDeck`; truyện `stPlay`, `stIntro`, `ST_R`, `ST_C`. Ảnh ở `img/tw/`: `b*` bạo chúa, `m*`/`k*` boss kỹ năng, `r*` bản đồ, `s*` cảnh truyện, `h_*` nhân vật, `f_*` hình thái.

## Học Viện, năng lượng và kinh tế (từ v181)

**Năng lượng ⚡ (0–100).** Câu đúng +15 (combo thêm tối đa 5), rồi người chơi chọn: đánh thường (+10 ⚡), tung chiêu (tốn ⚡) hoặc biến hình (cùng thanh ⚡). Bật "Tự chọn đòn" thì game tự lấy chiêu mạnh nhất.

**Chiêu thức (`AC_S`, 16 chiêu, 5 bậc, mỗi bậc +12%).** Mỗi chiêu cần nguyên liệu `m{tầng}{chữ đầu kỹ năng}` rơi đúng vùng đất đó; chiêu mạnh cần đồ tầng cao. Mang tối đa 4 chiêu.

**Biến hình (`AC_F`).** Cần Tinh hoa `e{tầng}` của bạo chúa. Tăng sát thương, máu, né, xác suất trả lời lại, thời gian; hình thái cao có hiệu ứng riêng. Tính theo số câu.

**Máu boss** nhân `AC_H` (boss vùng) và `AC_HB` (bạo chúa) nên tầng cao cần chiêu.

**Tiền.** Vàng: `AC_G` theo tầng. Kim cương: boss hạ lần đầu, thành tựu (`ACH`), nhiệm vụ tuần, cốt truyện, sự kiện. Shop: vật phẩm, chợ nguyên liệu đổi mỗi ngày, đồ hiếm, điểm xếp hạng (tối đa `SH_CAP` = 150/tuần, cộng qua `rxAdd`), gian sự kiện.

**Sự kiện (`EVT`).** Giáng Sinh, Tết, Hoa Anh Đào, Thất Tịch, Trung Thu, Halloween. Ngày âm lịch nằm ở `EV_L`, có tới 2029, cần bổ sung sau đó.

Dữ liệu người chơi: `S.mw.ac`. Ảnh nguyên liệu/chiêu: `img/tw/i_{id}.webp` (thiếu thì hiện biểu tượng).

## Âm thanh (từ v183)

`TWA` (cuối khối mã) phát 3 lớp: nhạc `audio/bgm/`, hiệu ứng `audio/sfx/`, giọng quái `audio/vo/{jp,en,zh}/`. Âm lượng lưu ở `S.au` (m nhạc, s hiệu ứng, v giọng).

- **Nhạc:** `menu` sảnh, `aca` Học Viện, `t0–t6` bản đồ tầng, `f0–f2` ải và boss vùng, `b0–b6` bạo chúa, `e0–e5` sự kiện, `story`, `end`, `win`, `lose`. Tự nối vòng bằng chồng mép 3,5 giây. Câu nghe/nói thì nhạc tự nhỏ. Tạo bằng ACE-Step 1.5 (giấy phép MIT).
- **Giọng quái:** nói tiếng của thế giới đang học, kèm phụ đề và nghĩa. Mỗi boss có câu mở màn riêng (khóa = tên ảnh); câu nổi giận `_r`, thắng `_w`, gục `_d` theo loài. Giọng gốc: Aivis (Nhật), Kokoro (Anh, Trung), xử lý thêm.
- **Hiệu ứng:** `s1–s16` chiêu, `f0–f7` biến hình, `x_*` đòn theo hệ, `r_*` tiếng gầm theo loài. Trống, chiêng lấy từ VSCO 2 CE (CC0).

## Bài học và câu hỏi (từ v185, `lesson.js`)

- **Furigana:** từ vựng luôn có (`lsW`; tiếng Trung là pinyin). Mục `kind:'kanji'` và câu "đọc là gì?" không có. Câu văn (`lsS`): bật sẵn ở tầng 1–3, nút あ lưu `S.twFg`. `fgText` có thêm lớp sửa theo ngữ cảnh `FGR` (来ました, 5月20日, 4人…), dùng chung cả app.
- **Câu hỏi:** bảng `LQ` (mean, word, cloze, kj, kr, gram, dlg, aud, sent, read, order, situ, say). Mỗi câu có `x` (giải thích) và `xo[i]` (vì sao đáp án i sai). `lsOpts` chọn nhiễu cùng loại từ, loại từ đồng nghĩa/đồng âm.
- **Đền học:** `twStudy` dựng chuỗi thẻ → kiểm tra; câu sai được chèn làm lại ở cuối.
- **Trong trận:** trả lời sai hiện bảng `.lx-pn`, chờ bấm "Đã hiểu".
- **Bản dịch** bài đọc/nghe còn thiếu nằm ở `LS_VI`, gắn thẳng vào `SK[..].data.vi` nên trang bài học chính cũng có.

## Đa dạng câu hỏi (từ v186)

- `LSM` (localStorage `mochi_qs`, theo máy) nhớ câu đã gặp và kiến thức từng sai. `lsBest` sinh tối đa 16 câu, lấy câu chưa gặp hoặc gặp lâu nhất; không hỏi lại cùng kiến thức trong 4 câu gần nhất. Hết câu mới trong bộ bài thì lấy rộng ra cả tầng.
- Dạng thêm vào `LQ`: `pcl` điền mẫu câu, `pme` nghĩa của mẫu, `fix` câu đúng/sai (chỉ lấy cặp lỗi cấu tạo, `f` có C), `rev` nghĩa Việt → câu, `dict` nghe chọn câu, `gap` nghe điền từ, `syn` gần nghĩa, `spell` ghép cách đọc/chữ cái, `py` pinyin.
- Kho câu: `lsPs(sk)` lấy mọi ví dụ của mẫu; `lsFind(it,i)` tìm câu khác trong tầng chứa từ đó.

## Dữ liệu soạn thêm (từ v187)

Tầng ít dữ liệu có thêm câu (`LSX_S`, khóa = môn + tầng, ví dụ `zh0`) và mẫu ngữ pháp (`LSX_P` → `LSX`, khóa `x_<tầng>_<n>`). Nguồn là hai tệp văn bản `ex.txt`, `pt.txt` ở thư mục dựng; đọc mẫu qua `LSK(k)` vì chúng không nằm trong `SK`.

## Đạo Trường (từ v188, `up.js` + `up.css`)

`mwHub(t)` gom 5 mục; mở từ nút 🥋 trên bản đồ.

- **Giành lại (`rv`):** vùng đã lĩnh hội có `l.rv={n,t}`; tới hạn thì bị chiếm, thắng `rvGo` đẩy hạn theo `RV_D` = 1, 3, 7, 16, 35, 75 ngày (đúng dưới 70% thì lùi một bậc). Vùng đang bị chiếm cho bạo chúa +6% máu mỗi vùng.
- **Điểm yếu (`ws`):** `mwS().ws` = kiến thức sai (mã giống `LSM.fact`), đồng bộ theo tài khoản. Đúng đủ `n` lần thì xóa. `wsGo` ra câu từ danh sách này.
- **Thi thử (`ex`):** `EXM` khai báo cấu trúc, điểm đỗ; `exGo` ra đề không trùng, có giờ; kết quả tốt nhất ở `twC(i).ex`. Điểm chỉ là ước tính.
- **Đồng đội (`co`):** dùng phòng `mw_rooms` với `band='tw:<môn>:<tầng>'`, RPC `mw_room_role` để giữ kỹ năng.
- **Báo cáo (`rp`):** `mwS().rp[ngày][môn][kỹ năng]=[số câu, số đúng]`, giữ 28 ngày.
- **Cao thủ:** `S.twHard`; khoảng một nửa câu từ vựng/kanji phải tự gõ (`lsTyQ`, `tyOK` nhận kana, kanji, romaji, pinyin không dấu), vàng ×1,5.
- **Pinyin:** `data/pinyin.json` {d: từ → pinyin, s: câu → các cụm "độ dài+pinyin"}. Bật sẵn ở HSK 1–2, nút 拼 lưu `S.twPy`.
- **Âm thanh câu:** `audio/{ja,en,zh}/<2 ký tự đầu>/<fnv94>.mp3` + `list.txt`. Câu nghe ưu tiên câu có file (`lsHr`, `lsHw`). Giọng thêm từ v188: Supertonic 3 (Nhật, Anh; giấy phép OpenRAIL), Kokoro (Trung).

### v189: đủ file đọc
Mọi câu, từ và lời thoại (trừ bài đọc dài) của ba thứ tiếng đều có mp3: khoảng 32.000 tiếng Nhật, 8.800 tiếng Anh, 6.300 tiếng Trung (~540 MB; GitHub Pages giới hạn 1 GB). Đã dọn ký tự rác U+F0B7/U+F0F3 trong dữ liệu N1–N2. Thêm hoặc sửa câu nào thì phải tạo lại file cho câu đó.

## v190: kanji + furigana, luật chiêu mới

- **Câu tiếng Nhật (`kan.js`, `data/kanji.json`):** `t` = câu gốc → câu có `{kanji|cách đọc}`, `c` = cụm từ cho mảnh ghép câu. Chỉ đổi phần hiển thị; câu gốc giữ nguyên nên file đọc vẫn khớp. Dữ liệu tạo bằng SudachiPy + UniDic rồi duyệt tay. Từ điển sửa thêm nằm trong `FG.ov`; `fgCov` chặn quy tắc 1 chữ cắt ngang từ ghép (田中, 夜中, 新人).
- **Chiêu thức và bí kỹ chỉ dùng khi biến hình.** Trả lời đúng tích ⚡, đủ mốc `AC_F[].c` thì biến hình, ⚡ lên 100. Hết biến hình ⚡ còn tối đa 30.
- **Chọn chiêu:** hồi chiêu `cd`; khắc hệ `AC_WK` ×1,4; cùng hệ địch ×0,75; cùng hệ hình thái ×1,2; nối chiêu `AC_RX` (dấu ấn `B.mk` giữ 2 lượt). Tính chung ở `acFac`.
- **Hiệu ứng (`skfx.js`):** `SKX[id](O,a,t)` vẽ lên canvas phủ và trả về thời điểm chạm đích. Ảnh linh thú/ấn chú: `img/tw/x_s*.webp`.
- **Sát thương địch:** theo máu thật của người chơi (bạo chúa 20–34%, boss vùng 16–24%, quái 11–16%), tuyệt kỹ ×1,6, nổi giận +15% mỗi mức, tối đa 75% máu một đòn. Máu boss tăng tương ứng.

## v191: boss có chiêu, Ulti, trang bị

- **Trang bị (`gear.js`, `grPage`, tab đầu của Học viện):** 6 ô (`v g l s r w`) × 6 tầng, mã `<tầng><ô>`, trạng thái `acS().gr={h:{mã:cấp cộng},e:{ô:mã}}`. Hạ boss vùng đất lần đầu thì rơi món của vùng; trùng thì đổi thành `inv.ups` (Đá Cường Hóa). Cường hóa +1 đến +5, mỗi cấp +12%. Người chơi cũ được cấp sẵn món của các vùng đã lĩnh hội.
- **Sức mạnh:** `pAtk()=12+cấp×0,8+trang bị`, `pHp()=66+cấp×2+trang bị`. Mốc theo tầng: `TW_XA` (công), `TW_XH` (máu). Máu địch nhân theo `TW_XA`, sát thương địch theo `TW_XH`, nên đồ yếu thì đánh lâu và đau hơn. Trận mở đầu (`pro`) giữ số cũ.
- **Boss (`raid.js`):** `QK` = 22 chiêu; `v:1` là quấy phá câu hỏi (`rdVis`, khói/mực lau bằng tay ở `rdWipe`), còn lại là trạng thái trong `B.rd.me` / `B.rd.st`. Bạo chúa dùng `RD_T`; boss vùng dùng `RD_K` (theo kỹ năng) + `RD_I` (theo tầng). Chiêu cần đáp án mà câu không có đáp án thì đổi thành Rút Cát.
- **Nộ:** trả lời sai → boss hồi khoảng 5% máu, +1 nộ. Đủ 3 nộ (vùng tầng 1: 4) → `rdUlt`. Không còn tuyệt kỹ định kỳ; sang giai đoạn mới vẫn có một lần.
- **Cách trị:** hình thái kháng (`RD_F`), chiêu trị (`RD_S`), mũ giảm che chữ, dây chuyền chặn trói/khóa/hút. Bảng "Xem chiêu của boss và cách trị" ở hộp thoại trước trận.
- **Ulti (`ACT.rdUl`):** `B.ug` đủ 5 câu đúng, không tốn ⚡, không cần biến hình (biến hình thì mạnh hơn). Xong hồi `B.ucd` 3 lượt rồi tích lại từ 0. Xóa khiên, trạng thái xấu và nộ của boss.
- **Cân bằng đo bằng `r3.py` (tự đánh):** đúng ~80% thắng bạo chúa sau 14–17 câu đúng; ~67% thì thua ở tầng 5.

## v192: chương cuối

- **`fin.js` (toàn bộ tầng 7).** Luồng: `fnGate` (Vô Danh chặn cổng) → `fnGo('riv')` → `fnEnter` → `fnGo('boss')` đánh một mình → ngã thì `fnFall` → `fnMem` (hồi tưởng) → `fnRescue` → `fnAwake` (hình thái vĩnh viễn `x`, đầy máu, `B.duo=1`) → `fnShift` (đổi phase) → `fnClash` (đâm kiếm) → `fnCleave` → `fnEnd`. Trạng thái: `twS().fin={gate,seen,duo,e1,e2}`.
- **3 phase `FNP`:** b6 Vô Ngôn Ma Đế, b7 Thiên Khẩu Ma Thần, b8 Hư Vô Chi Tâm. `au` = máu mất dù trả lời đúng (6,5 / 8,5 / 11%, tăng dần theo số câu trong phase; hợp sức ×0,34). Đánh một mình thì mọi nguồn hồi máu chỉ còn một nửa (`mwBars`).
- **Vô Danh khi hợp sức:** gạch 1 đáp án sai (`fnCut`), đánh thêm (`fnAlly`), 35% đỡ đòn (`fnGuard`).
- **Câu hỏi:** 42% là từ vựng cấp cao 6 đáp án gần nghĩa (`fnMean`). `fnNear` + `FN_SY` loại đáp án nhiễu trùng nghĩa; thấy cặp mập mờ thì thêm vào `FN_SY`.
- **Kết:** `e1` "Người chịu lắng nghe" (hợp sức, +60 💎), `e2` "Ngôn Đế cô độc" (không ngã lần nào, +150 💎). Thua lượt hợp sức thì đánh lại từ hợp sức.
- **Hiệu ứng:** `fnNx` = lớp WebGL cộng sáng (tinh vân, tia, vết nứt, vòng, sét). Không có WebGL thì bỏ qua lớp này.
- **Cân bằng (`r6.py`, tự đánh, trang bị tầng 6 +5):** một mình đúng 93–100% → khoảng một nửa số lần thắng; hợp sức đúng 85–90% thắng, 75–80% thường thua.

## v193: phim kết liễu

- **52 clip** ở `img/clip/<ảnh boss>.mp4` (720×1280, 30 fps, H.264 + AAC, khoảng 13 giây; bạo chúa khoảng 18 giây). Dựng ngoài app bằng Python: camera 2.5D từ bản đồ chiều sâu, 11 kiểu kết liễu.
- **`cine.js`:** `CN.pre(k)` tải cả tệp khi boss còn dưới 60% máu; `CN.play(k)` chiếu video tắt tiếng, tiếng phát qua WebAudio (`TWA.gs`) nên theo thanh âm lượng và không bị iOS chặn. Tải chưa xong thì dùng cảnh kết liễu cũ.
- Tự chiếu khi hạ boss vùng, bạo chúa, boss sự kiện và Vô Danh. Ma Đế (b6, b7, b8) chỉ xem ở rạp vì chương cuối có cảnh đâm kiếm riêng. Nhân vật trong phim là nam nên người chơi nữ không tự chiếu.
- `sw.js` bỏ qua `.mp4`. Tắt: `S.cineOff`. Rạp: nút cuối bản đồ (`ACT.cnOpen`).
