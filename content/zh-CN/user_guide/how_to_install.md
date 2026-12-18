# 如何安装

本文将引导您完成BepInEx及MetaMystia的安装流程。

## 一键安装 {#onclick_install}

MetaMystia Mod管理工具支持一键安装、升级、卸载、启用/禁用和诊断，**推荐所有玩家使用**，安装与后续更新都交给它即可。

1. 从以下任一地址下载<span class="version-manager">**meta-mystia-manager-v\*.exe**</span>：
    - GitHub：
      [https://github.com/MetaMystia/meta-mystia-manager/releases](https://github.com/MetaMystia/meta-mystia-manager/releases)
    - 本站服务器：
      [https://url.izakaya.cc/getMetaMystia](https://url.izakaya.cc/getMetaMystia)

2. 下载完成后，双击运行该文件。
3. 根据工具中的提示，选择您需要的功能。

    ![MetaMystia Mod管理工具运行截图](./how_to_install.assets/15e3f52d-bc2c-48b7-8c39-a34370adadee.png)

## 手动安装

<details id="install_mod">
<summary>展开手动安装步骤</summary>

手动安装同样可用，但需要自己获取文件并放入目录，也不会自动更新；日常使用建议优先选择[一键安装](#onclick_install)。

### 安装前需要了解的内容

在开始之前，先简单说明几个名词：

- **Mod**：玩家制作的“扩展插件”，安装到原版游戏里，用来增加新功能
- **BepInEx**：一个“Mod加载器”，可以理解为“专门帮游戏启动Mod的小程序”
- **游戏根目录**：游戏安装的文件夹，也就是能看到`Touhou Mystia Izakaya.exe`这个文件的地方

如果您没有接触过“Mod”或电脑文件操作，也不用担心——只要一步一步照着做，就可以完成安装。

只要记住这一点就够了：

> 先装BepInEx，再把MetaMystia的相关文件放进指定文件夹里。

### 一、下载安装BepInEx

1. 打开**BepInEx BE**的官方构建页面：
   [https://builds.bepinex.dev/projects/bepinex_be](https://builds.bepinex.dev/projects/bepinex_be)

2. 在页面中选择适用于《[东方夜雀食堂](https://store.steampowered.com/app/1584090/)》的**IL2CPP**版本（BepInEx Unity (IL2CPP) for Windows (x64) games）。
   注意：本游戏使用的是**IL2CPP**，请选择对应版本，否则无法正常运行。

3. 对于绝大多数玩家，下载下图中标注的版本即可（图中版本号可能过时，您可下载对应的最新版）：

    ![BepInEx版本列表](./how_to_install.assets/image-20251231114022353.png)

4. 下载完成后，将压缩包解压到**游戏根目录**。

    > **如何找到游戏安装目录？**
    >
    > 如果您是通过Steam安装的游戏，您可以：打开Steam → 在库中右键《东方夜雀食堂》 → 点击“管理” → 点击“浏览本地文件”

    解压完成后，目录结构应大致如下：

    ```
    Touhou Mystia Izakaya
    ├─BepInEx
    ├─dotnet
    ├─Touhou Mystia Izakaya_Data
    ├─东方夜雀食堂 头像&表情包 ~ Avatar Image
    ├─.doorstop_version
    ├─baselib.dll
    ├─changelog.txt
    ├─doorstop_config.ini
    ├─GameAssembly.dll
    ├─Touhou Mystia Izakaya.exe
    ├─UnityCrashHandler64.exe
    ├─UnityPlayer.dll
    └─winhttp.dll
    ```

5. 启动游戏。
   如果游戏启动时弹出一个**黑色控制台窗口**，说明BepInEx已成功安装。首次启动时加载时间可能较长，请耐心等待。

### 二、下载安装Mod

1. 从以下地址下载<span class="version-dll">**MetaMystia-v\*.dll**</span>：
    - GitHub：
      [https://github.com/MetaMystia/MetaMystia/releases](https://github.com/MetaMystia/MetaMystia/releases)

2. 下载完成后，将<span class="version-dll">**MetaMystia-v\*.dll**</span>放入以下目录：

    ```plaintext
    游戏根目录/BepInEx/plugins
    ```

    如果`plugins`文件夹不存在，您可以手动创建一个。

3. 如果您想在游戏中加入由MetaMystia所提供的额外内容（如：新的稀客），您还需要下载<span class="version-zip">**ResourceExample-v\*.zip**</span>。

    下载完成后，将文件放入以下目录（**无需解压**）：

    ```plaintext
    游戏根目录/ResourceEx
    ```

    如果`ResourceEx`文件夹不存在，您可以手动创建一个。

    GitHub的releases中可能不是每个都会附带<span class="version-zip">**ResourceExample-v\*.zip**</span>，您可以在最近一个提供此文件的release中下载。

4. 再次启动游戏。当游戏左下角出现MetaMystia状态文字时，表示Mod已加载。

5. 安装了资源包时，可在游戏内执行以下命令确认加载结果：

    ```text
    /resourceex list
    ```

    被拒绝的资源包会同时显示原因，并记录在`BepInEx/LogOutput.log`中。

</details>

## 安装扩展插件

如果您想调整白天加速走时倍率，或跳过营业时的烹饪音游，可以在安装MetaMystia后按需安装独立的扩展插件。下载和安装方法参见[扩展插件](./extensions.md)。

## macOS与CrossOver {#macos_crossover}

在macOS上通过CrossOver运行Windows版游戏时，Wine默认不会加载BepInEx随附的`winhttp.dll`。BepInEx通过该文件启动Mod加载器，因此游戏可能看起来像没有安装MetaMystia。

按照正常流程安装好MetaMystia后：

1. 在CrossOver左侧的容器列表中选择游戏所在的容器，然后点击右侧的**Wine配置**（`Wine Configuration`）。
2. 在打开的窗口中选择**函数库**（`Libraries`）标签页。
3. 在**新增函数库顶替**（`New override for library`）输入框中输入`winhttp`并选中，然后点击右侧的**添加**（`Add`）。
4. 在下方已有的函数库顶替列表中找到`winhttp`，确认其模式为**原装先于内建**（`Native then Builtin`）。
5. 点击窗口下方的**应用**（`Apply`）。
6. 完全退出CrossOver并重新启动。配置正确时，启动游戏后应能看到MetaMystia状态文字，表示Mod已加载。

## 如何升级 {#update_mod}

### 一键升级

MetaMystia Mod管理工具支持一键升级。升级过程中如果出错，工具会自动回滚到升级前的状态，您可以放心重试。

您可以阅读[一键安装](#onclick_install)了解如何获取和使用该工具。

### 手动升级

如果已经安装过MetaMystia的`.dll`和`.zip`文件，可按以下步骤手动升级：

1. 按照[下载安装Mod](#install_mod)的步骤下载最新版本的文件到指定目录下。
2. 删除旧版`MetaMystia-v*.dll`，避免BepInEx同时加载多个版本。
3. 再次启动游戏。

> [!TIP]
> 手动安装的文件不会自动更新，版本兼容性也要自己确认；建议改用[管理工具](#onclick_install)。
