# أسلوب ريلز كباب يالربع (النسخة المعتمدة: output/kabab-yarab-reel-v12.mp4)

عند أي طلب جديد من المستخدم "سو نفس هذا المقطع" بمقاطعه وصوته: اتبع هذا الملف حرفياً، بدون ما تسأله عن الأساسيات.

## المواصفات
- 1080x1920، 30fps، h264 + aac. المقاطع المصورة طولياً فيها rotation -90: استخدم autorotate.
- الصوت: صوت المستخدم المسجّل، تُقص منه كل السكتات (من STT ElevenLabs scribe_v1 بلغة ara، مع padding 0.04 قبل و0.05 بعد)، loudnorm -14، وصوت المقاطع الطبيعي ينخفض تحت الصوت (sidechaincompress).
- المحتوى: فقط محتوى العميل الحالي، لا تخلط محتوى مشروع ثاني.

## الهوك
- أول لقطة تبدأ مباشرة على لحظة الحدث (مثل سقوط الصاروخين)، بدون مقدمة، سريعة (سرعة 1.25x، مدة ~0.75 ثانية)، مرة وحدة بزاوية وحدة. يبدو حقيقي مو متعمد.
- الصوت: sfx/reverse.wav (من 0.35ث، gain 5) من الثانية 0 + sfx/note.wav أول 0.8ث يخفت، عند 0.55 (gain 0.6).
- بعد الهوك مباشرة: تأثير حرق الفيلم (effect_frames/ بنسق screen blend، يبدأ قبل نهاية الهوك بـ0.1ث) ثم يدخل صوت المستخدم.

## القصّات
- قصّات سريعة 0.9 إلى 1.7 ثانية لكل منتج، 3 إلى 4 قصّات: فتح المنتج + تجربته (فتح العلبة، الضغط، الجبنة، الغرس، العضّة).
- حركة بسيطة (punch zoom 7% خلال 0.3ث) على 3 قصّات فقط (أول قصة، أول منتج 3، آخر قصة). بدون قفز.
- بدون مربعات أو ستيكرز.

## الكابشن والتصميم
- خط Tajawal Black (fonts/)، أبيض بحدّ أسود، الكلمة المفتاحية بالأحمر #e5171f، ينبثق (pop). سكربت: scripts/overlay.py (يرسم HTML في Chromium بـ Playwright، scripts/shoot.js يصوّر PNG).
- عناوين أعلى الشاشة للمنتج (chips) بخط أحمر تحتها، دبوس موقع، وعنوان العلامة بكلمة تنبثق وخط أحمر تحته (top:800px).
- الكابشن يتبع نص المستخدم حرفياً.

## المؤثرات الصوتية (sfx/ من تسجيل المستخدم، لا تستخدم مؤثرات مصنّعة منك)
- swing: على القصّات الـ3 اللي فيها حركة وعلى عنوان المقدمة (gain 0.9، الذروة 0.13).
- cartoon: على ظهور عناوين المنتجات (0.8).
- click: نقرة ماوس على اسم المنتج كاملاً (مرة وحدة) وعلى كل كلمة وصف، لكن بتخفيف: حوالي 13 نقرة في ريل 43 ثانية (gain 0.9).
- ختام قبل العنوان الأخير: stinger (0.8، الذروة 2.20ث) + shot (2.0، الذروة 0.09).
- ممنوع صوت التنبيه (alert).

## التنفيذ
scripts/: build6.py (القصّات والصوت المقصوص)، overlay.py + shoot.js (الكابشن)، sfxmix5.py (المؤثرات)، والأمر النهائي للدمج ffmpeg في الأسفل. الملفات مكتوبة بمسارات الجلسة السابقة: عدّل المسارات (B, R, FD) وقائمة القصّات SEG والكابشن CAPS لكل مشروع.

```
ffmpeg -y -i base6.mp4 -framerate 30 -i effect_frames/%03d.png -framerate 30 -i ov/%05d.png -i vo_trim.wav -i sfx_track6.wav -filter_complex "[0:v]format=gbrp[b];[1:v]format=gbrp,tpad=start_duration=0.65:start_mode=add:color=black,tpad=stop_duration=50:stop_mode=add:color=black[fx];[b][fx]blend=all_mode=screen:shortest=1[bf];[bf]format=yuv420p[bv];[bv][2:v]overlay=0:0:format=auto,format=yuv420p[v];[3:a]loudnorm=I=-14:TP=-1.5:LRA=11,apad[vo0];[vo0]asplit[vo][key];[0:a]aresample=44100[bg];[bg][key]sidechaincompress=threshold=0.03:ratio=3:attack=5:release=250[bgd];[bgd][vo][4:a]amix=inputs=3:normalize=0:duration=first,alimiter=limit=0.95[a]" -map "[v]" -map "[a]" -t <المدة> -c:v libx264 -preset medium -crf 18 -r 30 -c:a aac -b:a 192k -movflags +faststart out.mp4
```
