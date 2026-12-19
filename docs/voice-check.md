# Проверка озвучки

Создаётся `tools/tts.py`. Распознавание речи сравнивает запись с текстом; DNSMOS — оценка чистоты звука (1–5).
Распознавание не гарантирует естественность — сомнительное надо послушать (родительский раздел → Озвучка).

Всего реплик: 1725. Не совпало с текстом: 10. Низкая чистота звука: 93.

## Не совпало с текстом — послушать

| Ключ | Текст | Распознано |
| --- | --- | --- |
| t2_n_fee | Das ist eine Fee. | Das ist eine Vieh. |
| t2_pl_schal | Viele Schals! | Viele Schaltz. |
| t2_s_si | Sie! | Z |
| t3_g_zug_ende | Tschu-tschu! Der Zug fährt los! | Chuchu.  Der Zug fährt los. |
| t3_jetzt_du | Jetzt du! | Jedz du. |
| t3_r_s | Sa, so, su, si. | Za, so, so, sie. |
| t3_r_ssch | Saa, schaa, saa, schaa. | Za, ša, za, ša. |
| t3_rr_k | Ack, ock, uck, ick. | Akak, ok, ok, ik. |
| t3_s_fee | Das ist eine Fee. | Das ist eine Vieh. |
| t3_specht | Der Specht klopft: Kah, kah, kah! | Der Specht klopft, K, K, K. |

## Низкая чистота звука — послушать

| Ключ | Текст | DNSMOS |
| --- | --- | --- |
| t1_nochmal | Und noch einmal! | 2.51 |
| t1_ru_schlange | Посвисти, как змейка: ссс! | 2.3 |
| t1_schmetterling2 | Luft holen, und noch eine Blume! | 2.05 |
| t2_anlaut_s | Sss! Welches Wort fängt so an? | 2.56 |
| t2_hoer2_ch | Ist da ein Chhh drin? | 2.16 |
| t2_hoer2_fw | Ist da ein Fff oder Wah drin? | 2.29 |
| t2_hoer2_s | Ist da ein Sss drin? | 2.1 |
| t2_klatsch_s | Wenn du die Schlange hörst, Sss, klatsch auf die Hand! | 2.37 |
| t2_klatsch_sch | Wenn du Schhh hörst, klatsch auf die Hand! | 2.51 |
| t2_kp2_auge | Tipp auf die Augen! | 2.58 |
| t2_kp_fuss | Wo sind die Füße? | 2.52 |
| t2_maeh | Mäh! | 2.58 |
| t2_n_flasche | Das ist eine Flasche. | 2.39 |
| t2_n_oma | Das ist die Oma. | 2.53 |
| t2_pl_ball | Viele Bälle! | 2.57 |
| t2_pl_esel | Viele Esel! | 2.24 |
| t2_pl_fee | Viele Feen! | 2.46 |
| t2_pl_fisch | Viele Fische! | 2.45 |
| t2_pl_flasche | Viele Flaschen! | 2.49 |
| t2_pl_hose | Viele Hosen! | 2.43 |
| t2_pl_kuchen | Viele Kuchen! | 2.4 |
| t2_pl_loeffel | Viele Löffel! | 2.46 |
| t2_pl_moehre | Viele Möhren! | 2.3 |
| t2_pl_nudel | Viele Nudeln! | 2.25 |
| t2_pl_nuss | Viele Nüsse! | 2.45 |
| t2_pl_pfirsich | Viele Pfirsiche! | 2.44 |
| t2_pl_pinguin | Viele Pinguine! | 2.47 |
| t2_pl_rose | Viele Rosen! | 2.5 |
| t2_pl_schiff | Viele Schiffe! | 2.38 |
| t2_pl_schirm | Viele Schirme! | 2.56 |
| t2_pl_schuh | Viele Schuhe! | 2.58 |
| t2_pl_schwein | Viele Schweine! | 2.43 |
| t2_pl_vase | Viele Vasen! | 2.54 |
| t2_r_la | Lah, lah, lah. | 2.55 |
| t2_ru_klatsch_s | Услышишь змейку «ссс» — хлопни по ладошке! | 2.34 |
| t2_ru_st_biene_q2 | Кто прилетел к цветку? | 2.32 |
| t2_ru_st_biene_q4 | Что любит пчела? | 2.51 |
| t2_ru_st_licht_q4 | Где спят Эмили и мишка? | 2.26 |
| t2_ru_st_sonne_q3 | Кто вышел из домика? | 2.58 |
| t2_s_ha | Hah! | 2.53 |
| t2_s_mi | Mie! | 2.32 |
| t2_s_scho | Schoh! | 2.49 |
| t2_s_schu | Schuh! | 2.49 |
| t2_st_ballon_q1 | Was fliegt weg? | 2.53 |
| t2_st_ballon_q1b | Was fliegt in den Baum? | 2.32 |
| t2_st_ballon_q4 | Was isst Lili? | 2.19 |
| t2_st_licht_q4b | Wo ist Emily am Ende? | 2.33 |
| t2_st_rakete_q4b | Was fliegt hoch in den Himmel? | 2.59 |
| t2_st_schnecke_q4b | Wer schaukelt hoch und runter? | 2.53 |
| t2_story_ende | Und das ist das Ende. | 2.59 |
| t2_verb_winken | Wer winkt? | 2.3 |
| t2_w_blume | Blume! | 2.53 |
| t2_w_bus | Bus! | 2.53 |
| t2_w_feder | Feder! | 2.39 |
| t2_w_fee | Fee! | 2.53 |
| t2_w_fenster | Fenster! | 2.51 |
| t2_w_frosch | Frosch! | 2.31 |
| t2_w_fuss | Fuß! | 2.54 |
| t2_w_hahn | Hahn! | 2.37 |
| t2_w_hose | Hose! | 2.58 |
| t2_w_igel | Igel! | 2.54 |
| t2_w_kirsche | Kirsche! | 2.55 |
| t2_w_kuchen | Kuchen! | 2.52 |
| t2_w_licht | Licht! | 2.46 |
| t2_w_ring | Ring! | 2.31 |
| t2_w_schiff | Schiff! | 2.59 |
| t2_w_schuh | Schuh! | 2.49 |
| t2_w_zug | Zug! | 2.52 |
| t2_zahl_apfel_1 | Wo ist ein Apfel? | 2.51 |
| t3_p_ich1 | Ich bin Emily. | 2.12 |
| t3_p_ich2 | Ich mag Kuchen. | 2.54 |
| t3_p_ich3 | Ich sehe einen Stern. | 2.54 |
| t3_r_ch | Ich, ich, mich, dich. | 2.39 |
| t3_rr_s | Ass, oss, uss, iss. | 2.58 |
| t3_rr_sch | Asch, osch, usch, isch. | 2.32 |
| t3_s_kiste | Das ist eine Kiste. | 2.51 |
| t3_s_pinguin | Das ist ein Pinguin. | 2.52 |
| t3_u_kurz | Uuh! | 2.44 |
| t3_w_fahne | Fahne! | 2.45 |
| t3_w_feder | Feder! | 2.47 |
| t3_w_frosch | Frosch! | 2.48 |
| t3_w_kiste | Kiste! | 2.55 |
| t3_w_kuchen | Kuchen! | 2.56 |
| t3_w_kuh | Kuh! | 2.38 |
| t3_w_licht | Licht! | 2.23 |
| t3_w_milch | Milch! | 2.59 |
| t3_w_nudel | Nudel! | 2.59 |
| t3_w_ring | Ring! | 2.38 |
| t3_w_schiff | Schiff! | 2.35 |
| t3_w_schuh | Schuh! | 2.43 |
| t3_w_tuer | Tür! | 2.38 |
| t3_w_wurst | Wurst! | 2.49 |
| t3_w_zebra | Zebra! | 2.39 |
