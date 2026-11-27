https://manabie.atlassian.net/browse/LT-98075
Hi @Maria cc @Khương
QA has finished checking the new Koyu fields on Koyu ExtUAT. There are 3 points for you: 1 action needed for prod, 1 question, and 1 PRD fix.

*1. Action for prod (PS team): add PS to the event team PSG*
• To make the event team able to edit the new fields, PS "Koyu Event New Fields" must be added to PSG 野外体験部_編集_権限セットグループ.
• Without it, the event team cannot edit the new fields (checked on Event Staff: no edit pencil).
• The PS only gives edit on the 84 new fields; there is no object or system permission in it.
• QA added it on Koyu ExtUAT on 2026-11-26 and retested: Event Staff fields save OK.
• Could you ask PS to add it on *prod before the 11/30 release*?

*2. Question: teacher can read sensitive staff data*
• PSG 教室_講師_権限セットグループ (teacher) has *read* on Event Staff 食物ｱﾚﾙｷﾞｰ, 動物ｱﾚﾙｷﾞｰ, 緊急連絡先 (name + phone), 身長, 体重 (via PS center_level_edit).
• Is it OK for teachers to see these staff fields, or should PS remove the read access?

*3. PRD fix (no impact on the system)*
• In PRD v8 › Event Staff table, the row "Travel Cost to Minami-Urawa" has the JP label 南浦和までの所要時間 (that is the Travel Time label) and type Number(3).
• The PS field list v6 says 南浦和までの交通費 / 数値(4), and the org is built as Number(4), same as the other Travel Cost fields.
• Could you correct the PRD row?

Thanks!
