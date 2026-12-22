# MetaMystia.Extensions擴充插件

[MetaMystia.Extensions](https://github.com/MetaMystia/MetaMystia.Extensions)是基於MetaMystia的獨立擴充插件集合，提供可按需求安裝的額外功能。每個插件都可以單獨安裝，使用前請先[安裝BepInEx和MetaMystia](./how_to_install.md)。

## 可用插件

### Give

Give可以調整目前存檔中食材、酒水和料理的數量。

- `/give add [類別] <名稱或ID> [數量]`：增加數量，省略數量時增加`1`。
- `/give list <類別>`：查看物品名稱和ID。
- `/give set [類別] <名稱或ID> <數量>`：設定數量，`0`表示清空。

類別為`ingredient`（食材）、`beverage`（酒水）和`food`（料理）。使用ID時必須指定類別。如果物品名稱中有空格，請將名稱放在雙引號內；如果名稱中有雙引號，請改用類別和ID。同名物品可透過類別和ID區分，自動補全會顯示名稱並填入ID。查看清單時，輸入框為空可按左右方向鍵翻頁；開始輸入或關閉控制台後退出清單。

控制台會顯示調整前後的數量，增加物品時也會顯示遊戲的獲得提示。超過庫存上限時按上限處理，無限庫存物品不能修改。多人遊戲時修改的是執行者自己的倉庫。

### SkipIntro

SkipIntro會自動跳過遊戲啟動時可透過按鍵跳過的圖片和影片，預設啟用。平台驗證和雲端存檔同步仍由遊戲處理。

- `/skipintro`：切換插件的啟用狀態。
- `/skipintro off`：關閉插件。
- `/skipintro on`：啟用插件。

設定會自動儲存，並在下次啟動遊戲時生效。

### SkipQTE

SkipQTE會在營業時跳過自己的烹飪音遊（夜雀之歌），並視為成功。未連線至多人服務時，還會持續提供立即完食、耐心不減和投擲上菜增益。

- `/skipqte`：切換插件的啟用狀態。
- `/skipqte on`：啟用插件。
- `/skipqte off`：關閉插件。

連線至多人服務時，仍可跳過自己的烹飪音遊；成功後的獎勵與烹飪同步由遊戲及MetaMystia依原有流程處理。插件提供的持續增益會暫停，中斷連線後，如果插件處於啟用狀態，持續增益會恢復。

### SprintControl

SprintControl可以調整白天加速走路的速度倍率。預設倍率為`1.5`，可設定範圍為`0.1`至`10`。

- `/sprint`：查看目前倍率。
- `/sprint 2.5`：將倍率設為`2.5`，也可以替換為允許範圍內的其他數值。
- `/sprint reset`：恢復原版倍率`1.5`。

## 下載與安裝

1. 確認已安裝BepInEx和MetaMystia。
2. 從以下任一位址下載需要的插件：

    - GitHub：[https://github.com/MetaMystia/MetaMystia.Extensions](https://github.com/MetaMystia/MetaMystia.Extensions)
    - 本站伺服器：[https://url.izakaya.cc/getMetaMystiaExtensions](https://url.izakaya.cc/getMetaMystiaExtensions)

3. 將下載的插件DLL放入遊戲根目錄的`BepInEx/plugins`資料夾。各插件均有獨立的DLL，只需安裝您想使用的插件。
4. 啟動遊戲後，在MetaMystia控制台輸入對應指令使用插件。

升級插件時，請刪除同一插件的舊版DLL，避免同時載入多個版本。更多版本與使用說明請參見[MetaMystia.Extensions專案倉庫](https://github.com/MetaMystia/MetaMystia.Extensions)。
