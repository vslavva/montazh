/*
 * ============================================================
 *  КЕЙСИ — тут ти додаєш свої відео. Більше нічого міняти не треба.
 * ============================================================
 *
 *  Як додати відео з Google Диска:
 *   1. Завантаж відео на Диск.
 *   2. ПКМ по файлу → «Поділитися» → «Доступ за посиланням: усі, у кого є посилання» (роль: Глядач).
 *   3. «Копіювати посилання» і встав його в поле drive (можна все посилання, або лише ID).
 *
 *  Поля:
 *   type   — "edit"  = Монтаж,  "shoot" = Зйомка + монтаж
 *   title  — назва кейсу
 *   desc   — короткий опис (що зроблено)
 *   level  — рівень монтажу (Базовий / Складний), необов'язково
 *   dur    — тривалість, наприклад "0:28", необов'язково
 *   ratio  — "9:16" (вертикальне, за замовчуванням) або "16:9" (горизонтальне)
 *   drive  — посилання або ID файлу на Google Диску
 *   poster — необов'язково: власна обкладинка, наприклад "img/posters/cafe.webp".
 *            Якщо не вказана, сайт спробує взяти прев'ю з Google Диска.
 *
 *  Поки drive порожній, картка показує «Скоро».
 */
window.CASES = [
  { type: "shoot", title: "", desc: "", level: "Складний", dur: "0:31", ratio: "9:16", drive: "https://drive.google.com/file/d/11ZBqaCQy5VAjaTefVqqHVuMdMo9XKIXX/view?usp=sharing", poster: "" },
  { type: "shoot", title: "", desc: "", level: "Складний", dur: "1:11", ratio: "9:16", drive: "https://drive.google.com/file/d/11RbjoYZ1aNxQBYYXh2n-6hqPukhvS69V/view?usp=sharing", poster: "" },
  { type: "shoot", title: "", desc: "", level: "Складний", dur: "0:43", ratio: "9:16", drive: "https://drive.google.com/file/d/1PGONpnFFzvqGc-u5EObbPxiUvg6ePw5O/view?usp=sharing", poster: "" },
  { type: "shoot", title: "", desc: "", level: "Базовий", dur: "0:13", ratio: "9:16", drive: "https://drive.google.com/file/d/1NTV_f3cLgYkeWUrdl42mqvRQqo7JgMae/view?usp=sharing", poster: "" },
  { type: "shoot", title: "", desc: "", level: "Складний", dur: "0:15", ratio: "9:16", drive: "https://drive.google.com/file/d/1ajMLV-73IQUEEQwS-Uqlqroex-wsHdEP/view?usp=sharing", poster: "" },
  { type: "shoot", title: "", desc: "", level: "Базовий", dur: "0:18", ratio: "9:16", drive: "https://drive.google.com/file/d/1nw2B3a7HlVxg7JlS8bkqckpmXmCnWshW/view?usp=sharing", poster: "" },
  { type: "shoot", title: "", desc: "", level: "Складний", dur: "0:32", ratio: "9:16", drive: "https://drive.google.com/file/d/1T6JhwwuSaJJcBSddBnI8otlv9NkbO4Y6/view?usp=sharing", poster: "" },
  { type: "shoot", title: "", desc: "", level: "Базовий", dur: "0:31", ratio: "9:16", drive: "https://drive.google.com/file/d/11w_OyP0qvUBKf2blbGjbHdBkWw9j5r8z/view?usp=sharing", poster: "" }, 
  { type: "edit",  title: "", desc: "", level: "Складний", dur: "0:41", ratio: "9:16", drive: "https://drive.google.com/file/d/1HYkwUWZ76fnYJecnKr-_j7kdcm4Vajlu/view?usp=sharing", poster: "" },
  { type: "edit", title: "", desc: "", level: "Базовий", dur: "0:28", ratio: "9:16", drive: "https://drive.google.com/file/d/10t0Lg1F_b71Xrkp09hIsLI3obLgEIVNs/view?usp=sharing", poster: "" },
  { type: "edit",  title: "", desc: "", level: "Базовий",  dur: "0:21", ratio: "9:16", drive: "https://drive.google.com/file/d/1tDq7vwqonFUUadsyb0YHhM_Qi2C8lnqa/view?usp=sharing", poster: "" },
  { type: "edit",  title: "", desc: "", level: "Складний", dur: "1:19", ratio: "9:16", drive: "https://drive.google.com/file/d/1w0Joc86TZu18shCVh9jumlQzsh2B0q-O/view?usp=sharing", poster: "" },
  { type: "edit",  title: "", desc: "", level: "Складний", dur: "1:38", ratio: "9:16", drive: "https://drive.google.com/file/d/1xo3MXDZUKrYozifZsHBN9bnw-ju_2E8C/view?usp=sharing", poster: "" },
  { type: "edit",  title: "", desc: "", level: "Складний", dur: "1:03", ratio: "16:9", drive: "https://drive.google.com/file/d/1KFqcib6b7M9csH_aCLKahqTMnVYAi_lf/view?usp=sharing", poster: "" }
];
