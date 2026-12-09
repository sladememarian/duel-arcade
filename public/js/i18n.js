(function () {
  'use strict';

  const STORAGE = 'arcade-lang';
  const TITLE_EN = 'The Arcade — eleven games, one ledger';
  const TITLE_FA = 'آرکید — یازده بازی، یک دفتر امتیاز';

  // English -> Persian. Keys are matched after trimming a text node, so the
  // surrounding whitespace is preserved. Game content and usernames are not
  // included here on purpose.
  const EXACT = {
    "The Arcade": "آرکید",
    "The Arcade — eleven games, one ledger": TITLE_FA,
    "University arcade · season one": "آرکید دانشگاهی · فصل اول",
    "Eleven games. One shared ledger. Play solo, against the house, or with everyone in the room.":
      "یازده بازی. یک دفتر امتیاز مشترک. تنها، مقابل کامپیوتر یا با همه‌ی افراد حاضر در اتاق بازی کنید.",
    "Account": "حساب",
    "Sign in": "ورود",
    "Create account": "ساخت حساب",
    "Username": "نام کاربری",
    "Password": "رمز عبور",
    "three to sixteen characters": "سه تا شانزده نویسه",
    "at least eight characters": "حداقل هشت نویسه",
    "Sixty seats. Passwords are salted and hashed with scrypt. Sessions are httpOnly and same-site strict.":
      "شصت جایگاه. رمزها با scrypt نمک‌دار و هش می‌شوند. نشست‌ها httpOnly و same-site strict هستند.",
    "How the ledger works": "دفتر امتیاز چطور کار می‌کند",
    "Online win": "برد آنلاین",
    "full pool": "کل جایزه",
    "Win vs. computer": "برد مقابل کامپیوتر",
    "about a third": "حدود یک‌سوم",
    "Second place": "جایگاه دوم",
    "partial pool": "بخشی از جایزه",
    "Derby": "دربی",
    "wager & payout": "شرط و پرداخت",
    "Every game keeps its own prize pool. Win online to move the overall board.":
      "هر بازی جایزه‌ی خودش را دارد. برای بالا رفتن در جدول کلی آنلاین ببرید.",
    "Play": "بازی",
    "Ranks": "رتبه‌ها",
    "Change theme": "تغییر پوسته",
    "Notifications": "اعلان‌ها",
    "No new notifications.": "اعلان جدیدی نیست.",
    "Signed in": "وارد شده‌اید",
    "Sign out": "خروج",
    "Season one · sixty seats": "فصل اول · شصت جایگاه",
    "Choose a table.": "یک میز انتخاب کنید.",
    "Solo runs, head-to-head rooms, and party games for three or more. Every win feeds the same ledger.":
      "بازی‌های تک‌نفره، اتاق‌های رودررو و بازی‌های گروهی برای سه نفر یا بیشتر. هر برد به همان دفتر امتیاز اضافه می‌شود.",
    "Your points": "امتیاز شما",
    "Unranked": "بدون رتبه",
    "Barricade": "باریکاد",
    "Race your pawn across a nine-by-nine board. Spend walls to lengthen the other player's road.":
      "مهره‌ات را در صفحه‌ی ۹×۹ حرکت بده. با دیوارها راه حریف را طولانی‌تر کن.",
    "Infinite Tic Tac Toe": "دوز بی‌نهایت",
    "Three marks each. Place a fourth and your oldest vanishes, so every line is borrowed.":
      "هر بازیکن سه مهره دارد. با گذاشتن مهره‌ی چهارم، قدیمی‌ترین مهره حذف می‌شود؛ هیچ خطی دائمی نیست.",
    "Connect 4": "چهار در یک ردیف",
    "Drop discs, build a line of four. The house AI plays minimax; humans play looser.":
      "دیسک‌ها را بینداز و چهارتایی بساز. هوش مصنوعی مینیمکس بازی می‌کند؛ انسان‌ها آزادتر.",
    "Reversi": "ریورسی",
    "Outflank and flip. Corners are worth more than they look, and forced passes are handled.":
      "محاصره کن و برگردان. گوشه‌ها ارزش بیشتری دارند و پاس‌های اجباری مدیریت می‌شوند.",
    "Island": "جزیره",
    "Whisper in private, then vote someone out. Ties skip the night; the dead decide the final two.":
      "خصوصی پچ‌پچ کن، بعد رأی بده کسی حذف شود. تساوی شب را رد می‌کند؛ مرده‌ها دو نفر آخر را انتخاب می‌کنند.",
    "Trivia Royale": "مسابقه‌ی اطلاعات عمومی",
    "The same question for everyone. Faster correct answers are worth more.":
      "یک سؤال برای همه. پاسخ درست سریع‌تر امتیاز بیشتری دارد.",
    "Word Bomb": "بمب کلمه",
    "A bigram appears. Every player needs one fresh word that contains it, before the clock burns down.":
      "یک بای‌گرام ظاهر می‌شود. هر بازیکن باید پیش از پایان زمان یک کلمه‌ی تازه شامل آن بگوید.",
    "Ink Rush": "حمله‌ی جوهر",
    "The word says one colour; the ink says another. Tap the ink. Faster taps score more.":
      "کلمه یک رنگ می‌گوید؛ جوهر رنگ دیگری دارد. روی جوهر بزن. هرچه سریع‌تر، امتیاز بیشتر.",
    "Solo": "تک‌نفره",
    "Offline pool 20": "جایزه‌ی آفلاین ۲۰",
    "Swipe to merge equal tiles. A solo run with a fixed completion prize.":
      "برای ادغام کاشی‌های مساوی بکش. یک دور تک‌نفره با جایزه‌ی ثابت.",
    "Memory Match": "بازی حافظه",
    "Flip cards, find every pair. Fewer moves and a quicker clock earn the prize.":
      "کارت‌ها را برگردان و جفت‌ها را پیدا کن. حرکت کمتر و زمان سریع‌تر جایزه می‌دهد.",
    "The Derby": "دربی",
    "Wager points on four horses. Odds move with the crowd; longshots pay more.":
      "روی چهار اسب شرط ببند. شانس‌ها با جمعیت تغییر می‌کنند؛ اسب‌های بیرونی بیشتر می‌پردازند.",
    "Stake points": "شرط امتیاز",
    "Live race": "مسابقه‌ی زنده",
    "Top of the ledger": "بالای جدول",
    "View all ranks": "دیدن همه‌ی رتبه‌ها",
    "Loading ranks…": "در حال بارگذاری رتبه‌ها…",
    "A note on points": "نکته‌ای درباره‌ی امتیازها",
    "Online wins are worth roughly three times a win against the computer. That keeps the top of the board about people, not grinding.":
      "برد آنلاین حدود سه برابر برد مقابل کامپیوتر ارزش دارد. این کار بالای جدول را متعلق به آدم‌ها نگه می‌دارد، نه کسانی که فقط بازی را تکرار می‌کنند.",
    "Max sixty accounts. Points are stored on the server, never in the browser.":
      "حداکثر شصت حساب. امتیازها روی سرور ذخیره می‌شوند، هرگز در مرورگر.",
    "Back to tables": "بازگشت به میزها",
    "Choose a mode": "یک حالت انتخاب کنید",
    "Find players": "پیدا کردن بازیکن",
    "Matchmaking fills a room and starts the game.":
      "تطبیق بازیکن اتاق را پر می‌کند و بازی را شروع می‌کند.",
    "Create a private room": "ساخت اتاق خصوصی",
    "Get a short code and invite people you know.":
      "یک کد کوتاه بگیر و افرادی را که می‌شناسی دعوت کن.",
    "Join with a code": "ورود با کد",
    "Enter the four-character room code.": "کد چهارنویسی اتاق را وارد کن.",
    "Play the computer": "بازی با کامپیوتر",
    "Offline prize. No waiting.": "جایزه‌ی آفلاین. بدون انتظار.",
    "Computer strength": "سطح کامپیوتر",
    "Easy": "آسان",
    "Hard": "سخت",
    "Room code": "کد اتاق",
    "Join room": "ورود به اتاق",
    "Cancel search": "لغو جستجو",
    "Matchmaking": "تطبیق بازیکن",
    "Finding players": "در حال پیدا کردن بازیکن",
    "Looking for a room…": "در حال جستجوی اتاق…",
    "Stop searching": "توقف جستجو",
    "If nobody arrives within thirty seconds, the room fills with the house so you can still play.":
      "اگر تا سی ثانیه کسی نیاید، اتاق با کامپیوتر پر می‌شود تا بتوانی بازی کنی.",
    "Leave table": "ترک میز",
    "Rematch": "بازی دوباره",
    "Move pawn": "حرکت مهره",
    "Place wall": "گذاشتن دیوار",
    "Horizontal": "افقی",
    "Vertical": "عمودی",
    "Result": "نتیجه",
    "Play again": "بازی دوباره",
    "Main menu": "منوی اصلی",
    "Leave lobby": "ترک لابی",
    "Leave game": "ترک بازی",
    "Gather the islanders.": "جزیره‌ای‌ها را جمع کن.",
    "Island · lobby": "جزیره · لابی",
    "Warm up the room.": "اتاق را گرم کن.",
    "Trivia Royale · lobby": "مسابقه‌ی اطلاعات عمومی · لابی",
    "Bring a vocabulary.": "واژه‌نامه‌ات را بیاور.",
    "Word Bomb · lobby": "بمب کلمه · لابی",
    "Read the ink, not the word.": "جوهر را بخوان، نه کلمه را.",
    "Ink Rush · lobby": "حمله‌ی جوهر · لابی",
    "The Derby · live": "دربی · زنده",
    "Four horses. One pool.": "چهار اسب. یک جایزه.",
    "Wager points on the horse you like. The field is drawn at random, and the payout is the whole pool split between winning tickets.":
      "روی اسب موردعلاقه‌ات شرط ببند. میدان تصادفی چیده می‌شود و جایزه بین بلیت‌های برنده تقسیم می‌شود.",
    "Available": "موجودی",
    "Betting open": "شرط‌بندی باز است",
    "Your ticket": "بلیت تو",
    "Choose a horse": "یک اسب انتخاب کن",
    "Stake": "شرط",
    "Place bet": "ثبت شرط",
    "Minimum 10 points. A horse with more money on it pays less; a longshot pays more. If nobody backs the winner, every stake is refunded.":
      "حداقل ۱۰ امتیاز. اسبی که پول بیشتری رویش باشد کمتر می‌پردازد؛ اسب بیرونی بیشتر. اگر کسی روی برنده شرط نبندد، همه‌ی شرط‌ها برمی‌گردد.",
    "The ledger": "دفتر امتیاز",
    "Overall ranks.": "رتبه‌های کلی.",
    "Points from every game, added together. The board is ordered by total points, then wins.":
      "امتیاز همه‌ی بازی‌ها با هم جمع می‌شود. جدول بر اساس مجموع امتیاز و سپس تعداد برد مرتب می‌شود.",
    "Your standing": "جایگاه تو",
    "Top players": "برترین بازیکنان",
    "Prize pools": "جایزه‌ها",
    "per win": "به ازای هر برد",
    "Loading…": "در حال بارگذاری…",
    "New run": "دور جدید",
    "Score": "امتیاز",
    "Best": "بهترین",
    "Arrow keys or swipe. Merge equal tiles.":
      "کلیدهای جهت یا کشیدن. کاشی‌های مساوی را ادغام کن.",
    "Run complete": "دور کامل شد",
    "Game over": "بازی تمام شد",
    "New deal": "دست جدید",
    "Moves": "حرکت‌ها",
    "Time": "زمان",
    "Pairs": "جفت‌ها",
    "Board size": "اندازه‌ی صفحه",
    "Easy · 4×4": "آسان · ۴×۴",
    "Hard · 6×6": "سخت · ۶×۶",
    "Cleared": "پاک شد",
    "Every pair found.": "همه‌ی جفت‌ها پیدا شد.",
    "0 points": "۰ امتیاز",
    "0 waiting · 2 needed": "۰ در انتظار · ۲ نفر لازم",
    "2 players": "۲ بازیکن",
    "3–10 players": "۳ تا ۱۰ بازیکن",
    "3–12 players": "۳ تا ۱۲ بازیکن",
    "3–8 players": "۳ تا ۸ بازیکن",
    "points": "امتیاز",
    "pts": "امتیاز",
    "Player": "بازیکن",
    "Primary": "اصلی",
    "Tool": "ابزار",
    "Wall direction": "جهت دیوار",
    "Your name": "نام تو",
    "one word": "یک کلمه",
    "Whisper…": "پچ‌پچ…",
    "Message the dead…": "پیام به مرده‌ها…",
    "Add a bot": "افزودن ربات",
    "Add a bot or invite a friend to begin.": "یک ربات اضافه کن یا دوستی را دعوت کن.",
    "At least three islanders. Add a bot or invite a friend.":
      "حداقل سه جزیره‌ای. یک ربات اضافه کن یا دوستی را دعوت کن.",
    "At least three players. Add a bot or invite a friend.":
      "حداقل سه بازیکن. یک ربات اضافه کن یا دوستی را دعوت کن.",
    "Three or more seated. Start when ready.": "سه نفر یا بیشتر نشسته‌اند. آماده‌ای شروع کن.",
    "Ready when you are.": "هر وقت آماده‌ای.",
    "Waiting for the host to start…": "در انتظار شروع میزبان…",
    "Waiting for an opponent to join…": "در انتظار پیوستن حریف…",
    "Waiting for an opponent…": "در انتظار حریف…",
    "Starting the table…": "در حال آماده کردن میز…",
    "Start the night": "شروع شب",
    "Start the quiz": "شروع مسابقه",
    "Start the round": "شروع دور",
    "The vote is open.": "رأی‌گیری باز است.",
    "A new night. Whisper while you can.": "شب تازه‌ای شروع شد. تا می‌توانی پچ‌پچ کن.",
    "The ghosts decide the last cut.": "ارواح تصمیم نهایی را می‌گیرند.",
    "Ghost lounge": "اتاق ارواح",
    "Ghost vote": "رأی ارواح",
    "Ghosts": "ارواح",
    "Whispers": "پچ‌پچ‌ها",
    "The vote": "رأی‌گیری",
    "The verdict": "حکم",
    "Final": "پایان",
    "Final results": "نتایج نهایی",
    "Nobody": "هیچ‌کس",
    "No winner.": "برنده‌ای ندارد.",
    "A tie": "تساوی",
    "No one leaves tonight. The night is skipped.": "امشب کسی حذف نمی‌شود. شب رد می‌شود.",
    "The island grows quieter.": "جزیره آرام‌تر می‌شود.",
    "You survived.": "زنده ماندی.",
    "Last one standing on the island.": "آخرین نفر باقی‌مانده در جزیره.",
    "The island chose someone else.": "جزیره کس دیگری را انتخاب کرد.",
    "Tap an islander above to start a private whisper.":
      "روی یک جزیره‌ای بالا بزن تا پچ‌پچ خصوصی شروع شود.",
    "Tap an islander to whisper privately. Plot who leaves tonight.":
      "روی یک جزیره‌ای بزن تا خصوصی پچ‌پچ کنی. برای حذف امشب نقشه بکش.",
    "You are a ghost. Watch the living squirm.": "تو یک روح هستی. تماشا کن زنده‌ها تقلا کنند.",
    "Tap an islander to vote them out.": "روی یک جزیره‌ای بزن تا رأی به حذفش بدهی.",
    "The next night is coming.": "شب بعدی در راه است.",
    "Two remain. The ghosts decide their fate.": "دو نفر مانده‌اند. ارواح سرنوشتشان را تعیین می‌کنند.",
    "End whispers": "پایان پچ‌پچ‌ها",
    "Send": "ارسال",
    "Private with": "خصوصی با",
    "host": "میزبان",
    "you": "تو",
    "bot": "ربات",
    "leader": "صدرنشین",
    "left": "رفته",
    "out": "حذف",
    "in": "ثبت",
    "No moves — passing…": "حرکتی نیست — پاس…",
    "Computer thinking…": "کامپیوتر در حال فکر کردن…",
    "Computer thinking": "کامپیوتر در حال فکر کردن",
    "Computer wins.": "کامپیوتر برد.",
    "Opponent wins.": "حریف برد.",
    "Opponent's turn": "نوبت حریف",
    "Your turn": "نوبت تو",
    "You win.": "تو بردی.",
    "You win": "تو بردی",
    "Draw": "مساوی",
    "Victory": "پیروزی",
    "Defeat": "شکست",
    "Draw — the board is full.": "مساوی — صفحه پر شده است.",
    "An even split of the board.": "تقسیم مساوی صفحه.",
    "Four in a row — nicely done!": "چهارتایی — عالی بود!",
    "The computer connected four.": "کامپیوتر چهارتایی ساخت.",
    "Your opponent connected four.": "حریف چهارتایی ساخت.",
    "The board filled up with no four-in-a-row.": "صفحه پر شد بدون چهارتایی.",
    "Final discs": "مهره‌های پایانی",
    "you": "تو",
    "opponent": "حریف",
    "computer": "کامپیوتر",
    "Congratulations!": "تبریک!",
    "You reached 2048": "به ۲۰۴۸ رسیدی",
    "The run ends at": "دور با",
    "Saving the run…": "در حال ذخیره‌ی دور…",
    "Prize credited": "جایزه واریز شد",
    "New question.": "سؤال تازه.",
    "Final results.": "نتایج نهایی.",
    "Round over.": "دور تمام شد.",
    "Not this time.": "این‌بار نه.",
    "Locked in. Waiting for the rest of the table.":
      "ثبت شد. در انتظار بقیه‌ی میز.",
    "Tap your answer — faster is worth more.":
      "روی پاسخ بزن — سریع‌تر ارزش بیشتری دارد.",
    "You won the room.": "اتاق را بردی.",
    "Your eyes were fastest.": "چشمانت سریع‌ترین بود.",
    "You took the table.": "میز را بردی.",
    "Wrong ink. No points this round.": "جوهر اشتباه. این دور امتیازی نیست.",
    "Read the ink, not the word.": "جوهر را بخوان، نه کلمه را.",
    "Word locked in. Waiting for the rest of the table.":
      "کلمه ثبت شد. در انتظار بقیه‌ی میز.",
    "Contains": "شامل",
    "The bigram was": "بای‌گرام این بود",
    "one word": "یک کلمه",
    "Submit": "ثبت",
    "no word accepted": "کلمه‌ای پذیرفته نشد",
    "Tap the ink": "روی جوهر بزن",
    "Correct": "درست",
    "Rounds:": "دورها:",
    "Room": "اتاق",
    "Betting closed": "شرط‌بندی بسته شد",
    "Betting is closed for this race.": "شرط‌بندی این مسابقه بسته است.",
    "Choose a horse first.": "اول یک اسب انتخاب کن.",
    "Race in progress": "مسابقه در جریان است",
    "Race void": "مسابقه باطل شد",
    "Results": "نتایج",
    "Nobody backed the winner — every stake was refunded.":
      "کسی روی برنده شرط نبسته بود — همه‌ی شرط‌ها برگشت.",
    "You had no ticket on this race.": "در این مسابقه بلیتی نداشتی.",
    "live": "زنده",
    "Backing": "شرط روی",
    "won": "برد",
    "Leaderboard": "جدول امتیاز",
    "Loading…": "در حال بارگذاری…",
    "Board offline right now.": "جدول فعلاً آفلاین است.",
    "No scores yet. Be the first.": "هنوز امتیازی نیست. اولین نفر باش.",
    "Your name": "نام تو",
    "Save score": "ذخیره‌ی امتیاز",
    "Enter a name first.": "اول یک نام وارد کن.",
    "Saving…": "در حال ذخیره…",
    "Saved.": "ذخیره شد.",
    "Could not save.": "ذخیره نشد.",
    "Board offline — score not saved.": "جدول آفلاین است — امتیاز ذخیره نشد.",
    "No ranked players yet. Win a game to start the ledger.":
      "هنوز بازیکن رتبه‌بندی‌شده‌ای نیست. با یک برد دفتر امتیاز را شروع کن.",
    "The board is empty. Play a game to appear here.":
      "جدول خالی است. یک بازی کن تا اینجا ظاهر شوی.",
    "Prize pools unavailable.": "جایزه‌ها در دسترس نیستند.",
    "offline": "آفلاین",
    "Sign in to earn points.": "برای کسب امتیاز وارد شو.",
    "No prize available right now.": "الان جایزه‌ای در دسترس نیست.",
    "Could not claim the prize.": "جایزه دریافت نشد.",
    "Sign in to use matchmaking.": "برای استفاده از تطبیق بازیکن وارد شو.",
    "No humans found — the house filled the room.":
      "انسانی پیدا نشد — اتاق با کامپیوتر پر شد.",
    "Nobody arrived. You are playing the computer.":
      "کسی نیامد. با کامپیوتر بازی می‌کنی.",
    "Your opponent left the table.": "حریف میز را ترک کرد.",
    "Opponent joined. The table is set.": "حریف پیوست. میز آماده است.",
    "Connection lost. Reconnecting…": "اتصال قطع شد. در حال اتصال دوباره…",
    "Network error. Check your connection and try again.":
      "خطای شبکه. اتصالت را بررسی کن و دوباره تلاش کن.",
    "That did not work. Try again.": "این کار نشد. دوباره تلاش کن.",
    "Enter a username and a password.": "نام کاربری و رمز عبور را وارد کن.",
    "Creating…": "در حال ساخت…",
    "Signing in…": "در حال ورود…",
    "Signed out.": "خارج شدی.",
    "Theme: Default": "پوسته: پیش‌فرض",
    "Theme: Default (click to change)": "پوسته: پیش‌فرض (برای تغییر کلیک کن)",
    "Theme: Midnight (click to change)": "پوسته: نیمه‌شب (برای تغییر کلیک کن)",
    "Theme: Dark (click to change)": "پوسته: تاریک (برای تغییر کلیک کن)",
    "Default": "پیش‌فرض",
    "Midnight": "نیمه‌شب",
    "Dark": "تاریک",
    "Change theme; current theme: Dark": "تغییر پوسته؛ پوسته‌ی فعلی: تاریک",
    "Change theme; current theme: Light": "تغییر پوسته؛ پوسته‌ی فعلی: روشن",
    "Theme: Dark (click to change)": "پوسته: تاریک (برای تغییر کلیک کنید)",
    "Theme: Light (click to change)": "پوسته: روشن (برای تغییر کلیک کنید)",
    "Choosing a table…": "در حال انتخاب میز…",
    "The table is yours.": "میز مال توست.",
    "The computer got there first.": "کامپیوتر اول رسید.",
    "Your opponent won this round.": "حریف این دور را برد.",
    "The ghosts decide the last cut.": "ارواح تصمیم نهایی را می‌گیرند.",
    "Third": "سوم",
    "Winner": "برنده",
    "Nobody wins.": "هیچ‌کس برنده نمی‌شود.",
    "The vote is open.": "رأی‌گیری باز است.",
    "Build and defend. A classic strategy game where every move counts.":
      "مهره‌ات را در صفحه‌ی ۹×۹ حرکت بده. با دیوارها راه حریف را طولانی‌تر کن.",
    "A timeless classic. Play forever on an infinite board.":
      "هر بازیکن سه مهره دارد. با گذاشتن مهره‌ی چهارم، قدیمی‌ترین مهره حذف می‌شود؛ هیچ خطی دائمی نیست.",
    "Flip your opponent's pieces and control the board.":
      "محاصره کن و برگردان. گوشه‌ها ارزش بیشتری دارند و پاس‌های اجباری مدیریت می‌شوند.",
  };

  const PATTERNS = [
    [/^Rank (\d+)$/, "رتبه $1"],
    [/^(\d+) points?$/, "$1 امتیاز"],
    [/^(\d+) waiting · (\d+) needed$/, "$1 در انتظار · $2 نفر لازم"],
    [/^(\d+)\/(\d+) answered$/, "$1\/$2 پاسخ داده"],
    [/^Round (\d+) \/ (\d+)$/, "دور $1 \/ $2"],
    [/^Rounds: (\d+)$/, "دورها: $1"],
    [/^Night (\d+) · (\d+) alive$/, "شب $1 · $2 زنده"],
    [/^(\d+) of (\d+) seats$/, "$1 از $2 صندلی"],
    [/^— (\d+) of (\d+) seats$/, "— $1 از $2 صندلی"],
    [/^Pool (\d+)$/, "جایزه $1"],
    [/^Online pool (\d+)$/, "جایزه‌ی آنلاین $1"],
    [/^Offline pool (\d+)$/, "جایزه‌ی آفلاین $1"],
    [/^Finding players — (.+)$/, "در حال پیدا کردن بازیکن — $1"],
    [/^Match found — (.+) on\.$/, "بازی پیدا شد — $1 شروع شد."],
    [/^Prize claimed · \+(\d+) pts$/, "جایزه دریافت شد · +$1 امتیاز"],
    [/^Wager placed · (\d+) pts$/, "شرط ثبت شد · $1 امتیاز"],
    [/^Derby payout · \+(\d+) pts$/, "پرداخت دربی · +$1 امتیاز"],
    [/^(.+) · \+(\d+) pts$/, "$1 · +$2 امتیاز"],
    [/^Saved at #(\d+)\.$/, "ذخیره شد در رتبه‌ی $1."],
    [/^The run ends at (\d+) points?\.$/, "دور با $1 امتیاز تمام شد."],
    [/^Prize credited · \+(\d+) points?\.$/, "جایزه واریز شد · +$1 امتیاز."],
    [/^Correct · \+(\d+) points?\.$/, "درست · +$1 امتیاز."],
    [/^Minimum bet is (\d+) points?\.$/, "حداقل شرط $1 امتیاز است."],
    [/^Maximum bet is (\d+) points?\.$/, "حداکثر شرط $1 امتیاز است."],
    [/^Vote cast\. (\d+)\/(\d+) in\.$/, "رأی ثبت شد. $1\/$2 رأی."],
    [/^Vote cast\. (\d+)\/(\d+) ghosts decided\.$/, "رأی ثبت شد. $1\/$2 روح تصمیم گرفتند."],
    [/^Pick who leaves last\. (\d+)\/(\d+)$/, "انتخاب کن آخرین نفر چه کسی حذف شود. $1\/$2"],
    [/^(.+) whispered you\.$/, "$1 برایت پچ‌پچ کرد."],
    [/^Private with (.+)$/, "خصوصی با $1"],
    [/^(.+) is out$/, "$1 حذف شد"],
    [/^(.+) wins\.$/, "$1 برنده شد."],
    [/^(.+) won$/, "$1 برد"],
    [/^Backing (.+)$/, "شرط روی $1"],
    [/^Type a word containing “(.+)”\. (\d+)\/(\d+) in\.$/, "یک کلمه شامل «$1» بنویس. $2\/$3 نفر ثبت کرده‌اند."],
    [/^(.+) points after (\d+) rounds?\.$/, "$1 امتیاز پس از $2 دور."],
    [/^(.+) · (\d+) pts$/, "$1 · $2 امتیاز"]
  ];

  const PHRASES = [
    ["Your opponent connected four.", "حریف چهارتایی ساخت."],
    ["Your opponent won this round.", "حریف این دور را برد."],
    ["The computer connected four.", "کامپیوتر چهارتایی ساخت."],
    ["Final results", "نتایج نهایی"],
    ["Round over.", "دور تمام شد."],
    ["Your turn", "نوبت تو"],
    ["Opponent's turn", "نوبت حریف"],
    ["Computer thinking", "کامپیوتر در حال فکر کردن"],
    ["Computer wins", "کامپیوتر برد"],
    ["Opponent wins", "حریف برد"],
    ["You win", "تو بردی"],
    ["No moves", "حرکتی نیست"],
    ["passing", "پاس"],
    ["Final discs", "مهره‌های پایانی"],
    ["You are", "تو"],
    ["red", "قرمز"],
    ["gold", "طلایی"],
    ["Walls", "دیوارها"],
    ["wall", "دیوار"],
    ["Discs", "مهره‌ها"],
    ["opponent", "حریف"],
    ["computer", "کامپیوتر"],
    ["Private with", "خصوصی با"],
    ["Backing", "شرط روی"],
    ["Room", "اتاق"],
    ["of", "از"],
    ["seats", "صندلی"],
    ["Round", "دور"],
    ["night", "شب"],
    ["alive", "زنده"],
    ["waiting", "در انتظار"],
    ["needed", "لازم"],
    ["answered", "پاسخ داده"],
    ["You have", "تو"],
    ["points", "امتیاز"],
    ["pts", "امتیاز"],
    ["Bot", "ربات"],
    ["host", "میزبان"],
    ["you", "تو"],
    ["bot", "ربات"],
    ["leader", "صدرنشین"],
    ["left", "رفته"],
    ["out", "حذف"],
    ["in", "ثبت"]
  ].sort((a, b) => b[0].length - a[0].length);

  let lang = 'en';
  let applying = false;
  const textEn = new WeakMap();
  const textNodes = new Set();
  const attrEn = new WeakMap();
  const attrEls = new Set();
  const ATTRS = ['placeholder', 'title', 'aria-label', 'alt'];

  function escapeRe(s) {
    return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  }

  function translateCore(core) {
    if (!core) return core;
    if (Object.prototype.hasOwnProperty.call(EXACT, core)) return EXACT[core];
    for (const [re, value] of PATTERNS) {
      if (re.test(core)) return core.replace(re, value);
    }
    // Phrase fallback for status lines assembled from several dynamic pieces.
    let out = core;
    for (const [en, fa] of PHRASES) {
      if (out.indexOf(en) === -1) continue;
      if (/^[A-Za-z]+$/.test(en)) {
        out = out.replace(new RegExp('\\b' + escapeRe(en) + '\\b', 'g'), fa);
      } else {
        out = out.split(en).join(fa);
      }
    }
    return out;
  }

  function translateText(raw) {
    if (!raw || !/[A-Za-z]/.test(raw)) return raw;
    const m = raw.match(/^(\s*)([\s\S]*?)(\s*)$/);
    if (!m) return raw;
    const core = m[2];
    if (!core) return raw;
    const out = translateCore(core);
    return m[1] + out + m[3];
  }

  function applyTextNode(node) {
    let en = textEn.get(node);
    if (en === undefined) {
      en = node.nodeValue;
      textEn.set(node, en);
      textNodes.add(node);
    }
    if (lang === 'en') {
      if (node.nodeValue !== en) node.nodeValue = en;
      return;
    }
    const tr = translateText(en);
    if (node.nodeValue !== tr) node.nodeValue = tr;
  }

  function applyAttr(el, attr) {
    let map = attrEn.get(el);
    if (!map) { map = Object.create(null); attrEn.set(el, map); attrEls.add(el); }
    const current = el.getAttribute(attr);
    if (current == null) return;
    if (map[attr] === undefined) map[attr] = current;
    if (lang === 'en') {
      if (current !== map[attr]) el.setAttribute(attr, map[attr]);
      return;
    }
    const tr = translateText(map[attr]);
    if (current !== tr) el.setAttribute(attr, tr);
  }

  function walk(root) {
    if (!root) return;
    if (root.nodeType === 3) { applyTextNode(root); return; }
    if (root.nodeType !== 1) return;
    const tag = root.tagName;
    if (tag === 'SCRIPT' || tag === 'STYLE' || tag === 'NOSCRIPT' || tag === 'TEXTAREA' || tag === 'SVG') return;
    if (root.hasAttribute('data-i18n-skip')) return;
    for (const attr of ATTRS) {
      if (root.hasAttribute(attr)) applyAttr(root, attr);
    }
    for (const child of root.childNodes) walk(child);
  }

  function translateTree(root) {
    applying = true;
    walk(root);
    applying = false;
  }

  function restore() {
    for (const node of textNodes) {
      if (!node.isConnected) { textNodes.delete(node); continue; }
      const en = textEn.get(node);
      if (en !== undefined && node.nodeValue !== en) node.nodeValue = en;
    }
    for (const el of attrEls) {
      if (!el.isConnected) { attrEls.delete(el); continue; }
      const map = attrEn.get(el);
      if (!map) continue;
      for (const attr of Object.keys(map)) {
        if (el.getAttribute(attr) !== map[attr]) el.setAttribute(attr, map[attr]);
      }
    }
  }

  function updateButton() {
    const btn = document.getElementById('lang-toggle');
    if (!btn) return;
    btn.textContent = lang === 'fa' ? 'EN' : 'فا';
    btn.title = lang === 'fa' ? 'تغییر زبان به انگلیسی' : 'Change language to Persian';
    btn.setAttribute('aria-label', btn.title);
  }

  function setLang(next, persist) {
    lang = next === 'fa' ? 'fa' : 'en';
    if (persist) {
      try { localStorage.setItem(STORAGE, lang); } catch (_) { /* storage unavailable */ }
    }
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'fa' ? 'rtl' : 'ltr';
    document.title = lang === 'fa' ? TITLE_FA : TITLE_EN;
    if (lang === 'fa') translateTree(document.body);
    else restore();
    updateButton();
  }

  function toggle() {
    setLang(lang === 'fa' ? 'en' : 'fa', true);
  }

  function init() {
    let saved = 'en';
    try { saved = localStorage.getItem(STORAGE) === 'fa' ? 'fa' : 'en'; } catch (_) { /* noop */ }
    setLang(saved, false);
    const btn = document.getElementById('lang-toggle');
    if (btn) btn.addEventListener('click', toggle);
    const observer = new MutationObserver((mutations) => {
      if (applying) return;
      if (lang === 'en') return;
      applying = true;
      for (const m of mutations) {
        if (m.type === 'characterData') {
          const en = textEn.get(m.target);
          if (en !== undefined && m.target.nodeValue !== translateText(en)) {
            textEn.set(m.target, m.target.nodeValue);
          }
          applyTextNode(m.target);
        } else if (m.type === 'attributes') {
          const map = attrEn.get(m.target);
          const attr = m.attributeName;
          if (map && map[attr] !== undefined && m.target.getAttribute(attr) !== translateText(map[attr])) {
            map[attr] = m.target.getAttribute(attr);
          }
          if (attr && ATTRS.includes(attr)) applyAttr(m.target, attr);
        } else {
          for (const node of m.addedNodes) walk(node);
        }
      }
      applying = false;
      observer.takeRecords();
    });
    observer.observe(document.body, {
      subtree: true,
      childList: true,
      characterData: true,
      attributes: true,
      attributeFilter: ATTRS,
    });
  }

  window.I18n = { t: translateText, toggle, setLang, get lang() { return lang; } };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init, { once: true });
  } else {
    init();
  }
})();
