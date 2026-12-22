# MetaMystia.Extensions扩展插件

[MetaMystia.Extensions](https://github.com/MetaMystia/MetaMystia.Extensions)是基于MetaMystia的独立扩展插件集合，提供可按需安装的额外功能。每个插件都可以单独安装，使用前请先[安装BepInEx和MetaMystia](./how_to_install.md)。

## 可用插件

### Give

Give可以调整当前存档中食材、酒水和料理的数量。

- `/give add [类别] <名称或ID> [数量]`：增加数量，省略数量时增加`1`。
- `/give list <类别>`：查看物品名称和ID。
- `/give set [类别] <名称或ID> <数量>`：设置数量，`0`表示清空。

类别为`ingredient`（食材）、`beverage`（酒水）和`food`（料理）。使用ID时必须指定类别。如果物品名称中有空格，请将名称放在双引号内；如果名称中有双引号，请改用类别和ID。同名物品可通过类别和ID区分，自动补全会显示名称并填入ID。查看列表时，输入框为空可按左右方向键翻页；开始输入或关闭控制台后退出列表。

控制台会显示调整前后的数量，增加物品时也会显示游戏的获得提示。超过库存上限时按上限处理，无限库存物品不能修改。联机时修改的是执行者自己的仓库。

### SkipIntro

SkipIntro会自动跳过游戏启动时可通过按键跳过的图片和视频，默认启用。平台校验和云存档同步仍由游戏处理。

- `/skipintro`：切换插件的启用状态。
- `/skipintro off`：关闭插件。
- `/skipintro on`：启用插件。

设置会自动保存，并在下次启动游戏时生效。

### SkipQTE

SkipQTE会在营业时跳过本人的烹饪音游（夜雀之歌），并按成功处理。未连接联机服务时，还会持续提供立即完食、耐心不减和投掷上菜增益。

- `/skipqte`：切换插件的启用状态。
- `/skipqte on`：启用插件。
- `/skipqte off`：关闭插件。

连接联机服务时，仍可跳过本人的烹饪音游；成功后的奖励和烹饪同步由游戏及MetaMystia按原有流程处理。插件提供的持续增益会暂停，断开连接后，如果插件处于启用状态，持续增益会恢复。

### SprintControl

SprintControl可以调整白天加速走时的速度倍率。默认倍率为`1.5`，可设置范围为`0.1`至`10`。

- `/sprint`：查看当前倍率。
- `/sprint 2.5`：将倍率设置为`2.5`，也可以替换为其他允许范围内的数值。
- `/sprint reset`：恢复原版倍率`1.5`。

## 下载和安装

1. 确认已安装BepInEx和MetaMystia。
2. 从以下任一地址下载需要的插件：

    - GitHub：
      [https://github.com/MetaMystia/MetaMystia.Extensions](https://github.com/MetaMystia/MetaMystia.Extensions)
    - 本站服务器：
      [https://url.izakaya.cc/getMetaMystiaExtensions](https://url.izakaya.cc/getMetaMystiaExtensions)

3. 将下载的插件DLL放入游戏根目录的`BepInEx/plugins`文件夹。各插件均有独立的DLL，只需安装您想使用的插件。
4. 启动游戏后，在MetaMystia控制台输入对应命令使用插件。

升级插件时，请删除同一插件的旧版DLL，避免同时加载多个版本。更多版本和使用说明请参见[MetaMystia.Extensions项目仓库](https://github.com/MetaMystia/MetaMystia.Extensions)。
