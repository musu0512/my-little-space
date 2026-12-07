My Little Space（PHP 桌寵小遊戲）

【本機執行：XAMPP】
1. 將 my-little-space-php 資料夾放到 C:\\xampp\\htdocs\\。
2. 開啟 XAMPP Control Panel，啟動 Apache。
3. 瀏覽器開啟 http://localhost/my-little-space-php/ 。

【寵物圖片】
請將透明背景 PNG 放入 images/pet/，檔名如下：
- pet_idle.png：待機
- pet_happy.png：互動／開心
- pet_eat.png：進食
- pet_sleep.png：休息

建議圖片尺寸 512 × 512。圖片不存在時，畫面會暫時顯示預設圖示。
目前你上傳的 ZIP 裡 images/pet 資料夾是空的，因此需要自行放入上述圖片。

【公開網址】
localhost 只會在自己的電腦上、且 Apache 啟動時使用，不能讓其他人隨時透過網路開啟。
若要取得可公開使用的網址，需要將整個資料夾上傳到支援 PHP 的網站主機；若希望遊戲進度長期保存，建議再將目前的 PHP Session 改成 MySQL 存檔。
GitHub Pages 不支援執行 PHP，不能直接放這個版本。
部署時請勿公開資料庫密碼或主機帳密。

【存檔方式】
目前仍使用 PHP Session，不需要 MySQL；Session 可能因瀏覽器或主機設定而逾期，並非永久存檔。

【主要檔案】
- index.php：頁面、遊戲狀態與互動處理
- assets/css/style.css：版面與響應式樣式
- assets/js/game.js：按鈕、商店與寵物圖片狀態
- images/：圖片素材
