# Japanese Life – 日本での生活 (v169)

Trò chơi nhập vai mô phỏng cuộc sống ở Nhật, nằm trong app Mochi (PWA một file `index.html`).

## Kiến trúc (Phase 1 – Conversation MVP)

| Thành phần trong đặc tả | Trong Mochi |
|---|---|
| Scenario Agent | `jlNodeOf` / `jlPick`: chỉ đi theo đồ thị đã soạn sẵn (`JL_SC`) |
| Game State Manager | `jlFinish`: tính hạng A/B/C, XP, 円, quan hệ, ký ức theo luật cố định. AI không được cấp thưởng. |
| NPC Roleplay Agent | Hồ sơ `JL_NPC` (tính cách, cách nói, lịch theo giờ). AI (tùy chọn) chỉ trả lời trong phạm vi node hiện tại |
| Japanese Tutor / Assessment | `jlMatch` (nhận diện ý định cục bộ), `jlGrammarTips`, phản hồi của từng lựa chọn. Phát âm: `DSP.compare` so audio người chơi với giọng mẫu, chạy ngay trên máy, không gửi audio đi |
| Memory Agent | `S.life.rel[npc].mem` + `S.life.flags`; NPC nhắc lại khi gặp tự do |
| Backend | Supabase: lưu tiến trình qua `mochi_save`; edge function `mochi-ai` mode `life` (phân loại ý định trong danh sách được phép + nhận xét ngữ pháp) |

## Định dạng đồ thị hội thoại

```js
JLS('s05',{g:1,t:'Gọi món ở quán cà phê',pl:'cafe',npc:'mika',lv:'N5',goal:'…',req:['s01'],
  voc:[[ja,kana,vi]], gr:[[mẫu,giải thích]],
  n:{
    a:[npc_ja, npc_vi, biểu_cảm, [choice…], {same:'b'|end:1, et:'tên kết thúc', bad:1}],
  }})
choice = [ja, vi, node_tiếp, chất_lượng 0–2, 'f2t1m1c1', {k:[từ khóa ý định], mem, flag, fb}]
```

- `{漢字|かな}`: furigana. `f`: thân thiết, `t`: tin tưởng, `m`: quen biết, `c`: tự tin.
- Câu nói tự do: khớp với lựa chọn theo độ giống câu và từ khóa (`k`). Nếu không khớp và AI đang bật, AI chọn một trong các ý định được phép, hoặc trả về `none`.
- Kết thúc: node có `end`. Hạng được tính theo chất lượng trung bình (A ≥ 85%, B ≥ 55%); `bad:1` buộc hạng C.

## Nội dung

20 tình huống (N5/N4), 5 nhóm, 148 node, 231 lựa chọn. Audio giọng mẫu nằm trong `audio/ja/` và dùng chung với hệ thống audio của app.

## Roadmap

- Phase 2: AI hội thoại đầy đủ (cần `GEMINI_API_KEY`), chấm giao tiếp chi tiết.
- Phase 3: lịch NPC phong phú, sự kiện ẩn, nhiều kết thúc, N3–N1.
- Phase 4: nhập vai nhiều người.

## Giai đoạn 2–4 (v174)
Mã nguồn: khối `phase.js` (cuối khối v169) và dữ liệu `data3.js`.
- **GĐ2:** 6 tiêu chí (`jlAssess`): ý nghĩa đo mọi lượt; ngữ pháp/từ vựng/tự nhiên chỉ đo khi tự nói/gõ; phát âm/ngữ điệu chỉ đo từ audio. `jlSuggest` chỉ đề nghị đổi độ khó, người chơi quyết định.
- **GĐ3:** nhóm 5–7 (N3–N1), 8 chuyện riêng (`rl` = mức quan hệ), 9 sự kiện ẩn (`hid`: eve/wkend, phát hiện khi vào khu), 10 theo mùa (`sea`: [[tháng,ngày],[tháng,ngày]]). Lịch ngày thường/cuối tuần `JL_WD`/`JL_WE`. Nhiệm vụ phụ `JL_SQ`, kết cục chương 1 `JL_END`.
- **GĐ4:** `JL_CO` kịch bản nhóm, 4 vai, vai ro thuộc thành viên `ro % số người`. Bảng `jl_rooms` + RPC `jl_room_*`, polling 1,8 giây. Chỉ gửi chỉ số lựa chọn, không gửi chữ tự gõ. Chủ phòng đi thay sau 45 giây.

## Giọng đọc (v176)
Câu thoại Japanese Life dùng Aivis (Style-Bert-VITS2, ACML 1.0): Yuki=まお, Ishii=fumifumi, Mika=コハク, Kenta=Lux, Satō=阿井田 茂, Aoi=まい, Haru/Mori=にせ, Rina=花音, người chơi & từ vựng=morioki. Bà Tanaka và cô hàng xóm dùng giọng tạo bằng Qwen3-TTS (Apache 2.0). Cách đọc đã đối chiếu với furigana trong kịch bản trước khi tạo.
