# Grammar videos

Rule since 24 Dec 2026 (v41): only videos that are explained in ENGLISH. No B1 videos of "Learn German": there the teacher speaks German all the time. The video is an extra under the lesson; the lesson must be clear without it.
Which video belongs to which topic stands in deutsch-a2-tools/pipeline/gram/kNN.txt (line with the video id and the channel) and comes into chapters/gram.js with `node gen.js`.
All ids were checked: embeddable, and the thumbnail loads.

## Older list: "Learn German" (YouTube @LearnGermanOriginal)
Free course A1 to B1 with numbered lessons of 10 to 13 minutes.

## A2 course (lesson | id | length)
1 sich vorstellen DnewKMVyflE 10:20 · 2 Charaktereigenschaften eqOIn-rdttQ 10:11 · 3 dass UB0jMgUDrNk 10:11 · 4 weil/denn nymodKZcdpU 12:53
5 Adjektivendungen Nom xxQf741CH-k 15:02 · 6 Adj. Akk 60FII1256-s 13:20 · 7 Adj. Dat OXuWyGG6-Rg 12:41 · 8 wenn TrYNDG5ipvc 10:02
9 Genitiv 9eiw7yDTBI8 11:56 · 10 Genitiv Adj. SrwtT-7wWBs 10:21 · 11 Komparativ/Superlativ 1 u_zBt2Ve7gg 10:08 · 12 Teil 2 UN0kVWoQG7Q 12:14
13 obwohl usRE0VHXQ6U 10:22 · 14 deshalb/trotzdem T-G5NEBsHpU 10:40 · 15 werden 9TgTYAeKnP0 10:14 · 16 indirekte Fragen/ob Rl1f9qLfob4 10:46
17 während/bevor vhL6C2ubVCo 10:06 · 18 Relativsätze Nom 6CtW6EvAV4A 11:02 · 19 Akk -ArdZ0v55dM 10:43 · 20 Dat wjVBEg6HfYI 11:19
21 Gen SMAS9cprVfU 11:21 · 22 wer/was sEeDB5fqS-A 11:14 · 23 Indefinitpronomen 4kPheLr2Ux0 10:31 · 24 Präteritum Modalverben 3w_daBRBZHU 11:18
25 Präteritum regelmäßig FakfLTR7LBw 11:04 · 26 Präteritum unregelmäßig 4LNYDj-eX5A 10:57 · 27 als yqt3_-BEy1U 10:12 · 28 Als Kind Jw6thnnrIhM 10:08
29 Land/Stadt RMH85sPUDHY 10:10 · 30 zu + Infinitiv gsfTkeF5tNU 12:21 · 31 Infinitiv ohne zu EQvRVlCA4Ko 10:14 · 32 Plusquamperfekt l5-E_TqF2a8 10:08
33 nachdem/seitdem v3Yt3_v7Qpg 10:09 · 34 Wechselpräpositionen r-6OA9VZcdQ 13:08 · 35 Vermutungen uwdnk4rmsio 4:46 · 36 Höfliche Bitten Konj. II c6MsAJELP_Y 10:25
37 Bildbeschreibung DZAXKc7eU8g 10:03 · 38 Adjektive als Nomen H5XQGE87doc 10:04 · 39 Passiv 1 VQMUEEworMk 12:06 · 40 Passiv 2 6f7fFdvkkNI 10:48
41 Rezept GPIa7ZlXgB4 · 42 Ratschläge sollte Y9KJfcUYir8 · 43 SMS (Goethe A2) B677ngrSaNA · 44 Gefühle NY3Vwa37Uas · 45 Traumberufe Sa0whvtYau8
46 Wetter ueeMAVO7ZcU · 47 halbformeller Brief (Goethe A2) i2jjefZ5hCQ · 48 Reisebericht ek-V7EuVh8E · 49 zusammen planen (Goethe A2) 1agjSgeiXRM · 50 10 Dialoge lOPyBOraL5c

Backup with English explanations: lingoni GERMAN (level-tagged, 5 to 12 min), shown under "More videos".
To find more: in the browser pane, fetch https://www.youtube.com/@LearnGermanOriginal/search?query=... from a youtube.com page and read ytInitialData. NEVER play videos there: the pane runs on Sushil's computer, with sound.

## Hören extra: DW "Nicos Weg" A2 (real actors, ~2 min, embeddable; K.dw in chapter data)
Playlist PLs7zUO7VPyJ7YxTq_g2Rcl3Jthd5bpTdY. Each YouTube description links the DW lesson (exercises + transcript).
K1: 34 G9QmyF9kswg l-38211417 · 35 0AcRBW-jZd8 l-38217319 | K2: 13 JmjnyhFLXKg l-38162937 · 48 67zwrRg1ojs l-38214756
K3: 29 YMUUh71lMb0 l-38165451 · 30 xuVnMMMztx0 l-38162325 · (66 ybXqenCs6IA l-38263639 Film)
K4: 57 3E5-72iBE-g l-38263408 · 59 ucwxX2lkbVM l-38263473 · 61 f2H3Nn06sZw l-38260975
K5: 49 ykG8dVplZ_g l-38215363 · 51 906tHgfvtm0 l-38228687 · 19 iU7swr8-hk0 l-38211137 (Bahn)
K6: 17 rTgkeG4IJJw l-38217733 · 20 qqxSuoX0gzw l-38214793 · 54 T3CrZNcK51w l-38232941
Lesson URL = https://learngerman.dw.com/en/<slug>/l-<id> (slugs in VIDEOS history / YouTube description).

## Book audio (no computer voice for Hören, Sushil 16 Dec)
Hören sets carry buch:{b,t,note} and own questions written from Klett's free official transcripts (read in the browser pane: fetch PDF, inflate streams with DecompressionStream, parse TJ text; no remote scripts).
K3 KB: 1.22-1.23 (2a Umfrage online), 1.24-1.27 (4b), 1.28 (4c), 1.29-1.32 (5a/b Gerät am wichtigsten), 1.33 (6a), 1.34 (6b), 1.35 (9b Interview Fotograf), 1.36 (Gut gesagt). K3 AB: 1.16 (2b), 1.17 (2c), 1.18 (6a), 1.19 (7a Internet Umfrage), 1.20-1.23 (12 Filme), Plattform 1 Hören Teil 1: 1.24-1.29.
K4 KB: 1.37-1.39 (1b, 3 Gespräche), 1.40-1.41 (8a Björn Kiel), 1.42 Gut gesagt, 1.43-1.45 (9a-c Aussprache), 1.46 (10 Lied, no lyrics). K4 AB: 1.30-1.33 (3b Nachrichten), 1.34 (8c), 1.35 (9), 1.36-1.37 (R1).
K5 KB: 1.47 (1b), 1.48 (3a/b), 1.49 (3d Schalter), 1.50 (5b), 1.51-1.52 (10 Aussprache), 1.53 Gut gesagt, 1.54-1.55 (12a). K5 AB: 1.38-1.39 (1a), 1.40 (7b), 1.41 (10), 1.42-1.43 (12b), 1.44 (R1).
K6 KB: 1.56-1.61 (1c), 1.62 (2), 1.63 Gut gesagt, 1.64 (9a), 1.65 (13d/e Interview), 1.66-1.69 Plattform 2. K6 AB: 1.45-1.46 (2), 1.47-1.49 (3), 1.50 (7a), 1.51 (8a), 1.52 (9a), 1.53 (12a), 1.54 (13b), 1.55 (P2 2a), 1.56-1.61 (P2 3).
Grammar videos K4-K6: K4 wenn TrYNDG5ipvc, Adj. Nom/Akk xxQf741CH-k, Dativ OXuWyGG6-Rg; K5 Adj. ein 60FII1256-s, ohne/mit HLBQveKnADU, werden 9TgTYAeKnP0; K6 indirekte Fragen Rl1f9qLfob4, Weg JsH6DAh0Pqw.

## A2.2 (K7-K12), used in the chapters
See the `vid`/`vids` fields in chapters/k07.js to k12.js. K12: damit/um zu QymIz42WLx0, 7PFtwz8kqMc; Relativsatz Akk -ArdZ0v55dM, wAytibSksmo; obwohl usRE0VHXQ6U. Nicos Weg ids for K7 to K12 are in chapters/hoerhilfe.js (checked with YouTube oembed).
