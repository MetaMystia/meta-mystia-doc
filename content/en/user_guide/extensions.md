# MetaMystia.Extensions plugins

[MetaMystia.Extensions](https://github.com/MetaMystia/MetaMystia.Extensions) is a collection of independent plugins that add optional features to MetaMystia. Each plugin can be installed separately. First, [install BepInEx and MetaMystia](./how_to_install.md).

## Available plugins

### Give

Give adjusts the quantities of ingredients, beverages, and food in the current save.

- `/give add [category] <name or ID> [count]`: Add items; the default count is `1`.
- `/give list <category>`: Browse item names and IDs.
- `/give set [category] <name or ID> <count>`: Set the count; `0` clears the item.

The categories are `ingredient`, `beverage`, and `food`. When using an ID, specify its category. If an item name contains spaces, enclose the name in double quotes. If the name contains double quotes, use the category and ID instead. Use a category and ID to distinguish items with the same name. Completion displays names and inserts IDs. In the list, press left or right with an empty input field to change pages; typing or closing the console exits the list.

The console shows the count before and after each change, and additions also show the game’s acquisition notification. Counts are capped at the storage limit, and unlimited stock cannot be changed. In multiplayer, the command changes the current player’s storage.

### SkipIntro

SkipIntro automatically skips startup images and videos that can be skipped with a key press. It is enabled by default. The game still handles platform verification and cloud save synchronization.

- `/skipintro`: Toggle the plugin.
- `/skipintro off`: Disable the plugin.
- `/skipintro on`: Enable the plugin.

Settings are saved automatically and take effect the next time the game starts.

### SkipQTE

SkipQTE skips your cooking rhythm game (Song of the Night Sparrow) during service and treats it as successful. While disconnected from multiplayer, it also continuously provides the instant eating, patience freeze, and throw delivery buffs.

- `/skipqte`: Toggle the plugin.
- `/skipqte on`: Enable the plugin.
- `/skipqte off`: Disable the plugin.

While connecting to or connected to multiplayer, your cooking rhythm game is still skipped; the game and MetaMystia handle rewards and cooking synchronization as usual. The continuous buffs provided by the plugin are suspended and resume after disconnecting if the plugin is enabled.

### SprintControl

SprintControl adjusts the speed-up multiplier for daytime movement. The default is `1.5`, and values from `0.1` to `10` are supported.

- `/sprint`: View the current multiplier.
- `/sprint 2.5`: Set the multiplier to `2.5`; replace it with any other value in the allowed range.
- `/sprint reset`: Restore the original multiplier of `1.5`.

## Download and installation

1. Make sure BepInEx and MetaMystia are installed.
2. Download the desired plugin from either location:

    - GitHub: [https://github.com/MetaMystia/MetaMystia.Extensions](https://github.com/MetaMystia/MetaMystia.Extensions)
    - Project server: [https://url.izakaya.cc/getMetaMystiaExtensions](https://url.izakaya.cc/getMetaMystiaExtensions)

3. Put the downloaded plugin DLL in `BepInEx/plugins` inside the game root directory. Each plugin has its own DLL; install only the plugins you want to use.
4. Start the game and enter the corresponding command in the MetaMystia console.

When upgrading a plugin, delete its old DLL to avoid loading multiple versions. For more information about versions and usage, see the [MetaMystia.Extensions repository](https://github.com/MetaMystia/MetaMystia.Extensions).
