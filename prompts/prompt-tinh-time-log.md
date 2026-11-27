Tính time và log work cho ticket <LT-xxx> từ phiên này. Làm theo đúng các bước sau:

1. Nguồn dữ liệu: file jsonl của CHÍNH phiên này trong ~/.claude/projects/-Users-chaut-Documents-Manabie/<session-id>.jsonl. Chỉ đọc timestamp, type và số lượng tin. KHÔNG grep nội dung (không tìm account/password trong log).

2. Chạy script này (thay <session-id>), đổi giờ sang ICT:

```python
import json
from datetime import datetime, timedelta
P = lambda s: datetime.fromisoformat(s.replace('Z', '+00:00')).astimezone()
ts, linh = [], []
for l in open('/Users/chaut/.claude/projects/-Users-chaut-Documents-Manabie/<session-id>.jsonl'):
    try: d = json.loads(l)
    except: continue
    t, c = d.get('type'), d.get('message', {}).get('content')
    if not d.get('timestamp') or t not in ('user', 'assistant'): continue
    ts.append(P(d['timestamp']))
    if t == 'user' and not d.get('isMeta') and not d.get('isCompactSummary'):
        if (isinstance(c, str) and not c.startswith('<')) or (isinstance(c, list)
            and any(x.get('type') == 'text' and not x.get('text', '').startswith('<') for x in c)
            and not any(x.get('type') == 'tool_result' for x in c)):
            linh.append(P(d['timestamp']))
blocks = [[ts[0], ts[0]]]
for a, b in zip(ts, ts[1:]):
    if b - a > timedelta(minutes=20): blocks.append([b, b])
    else: blocks[-1][1] = b
active = sum(((e - s) for s, e in blocks), timedelta())
for s, e in blocks:
    if e - s > timedelta(minutes=2): print(s.strftime('%m-%d %H:%M'), '→', e.strftime('%H:%M'), round((e - s).seconds / 60), 'min')
print('Claude active (min):', round(active.total_seconds() / 60))
print('Linh messages:', len(linh), '→ Linh effort (min):', len(linh) * 2)
```

3. Cách tính:
   - Claude active = tổng các khoảng làm việc liên tục (ngắt khi 2 sự kiện cách nhau > 20 phút).
   - Linh effort = số tin Linh gửi × 2 phút (mỗi tin trả lời Linh đọc ≤ 2 phút).
   - **Worklog = Claude active + Linh effort** (ví dụ: 148 + 22×2 = 192 phút = 3h12m).
   - Thời gian chờ Linh trả lời: chỉ ghi vào file, KHÔNG cộng vào worklog.
   - Chỉ tính các khoảng làm việc thuộc ticket này. Nếu phiên có việc của ticket khác, tách ra và ghi rõ.

4. Ghi file time-log-<LT-xxx>.md trong thư mục epic: bảng (khoảng thời gian ICT | phút | việc đã làm), dòng Claude active, Linh effort, thời gian chờ, worklog.

5. Báo Linh bảng số liệu + worklog đề xuất (tiếng Việt, ngắn). Chỉ log work vào Jira sau khi Linh OK:
   - addOrEditJiraIssueWorklog, timeSpent = worklog, started = giờ bắt đầu khoảng làm việc đầu tiên (+0700).
   - Ghi chú worklog: việc đã làm + "Time = Claude active Xm + Linh review Ym (N msgs × 2m)".
   - Nếu ticket đã có worklog từ phiên này thì sửa (worklogId), không tạo thêm.
