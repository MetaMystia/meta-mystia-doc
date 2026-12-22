# MetaMystia.Extensions plugins

[MetaMystia.Extensions](https://github.com/MetaMystia/MetaMystia.Extensions) is a collection of independent plugins that add optional features to MetaMystia. Each plugin can be installed separately. First, [install BepInEx and MetaMystia](./how_to_install.md).

## Available plugins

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

3. Put the downloaded plugin DLL in `BepInEx/plugins` inside the game root directory. SkipQTE and SprintControl have separate DLLs; install only the plugins you want to use.
4. Start the game and enter the corresponding command in the MetaMystia console.

When upgrading a plugin, delete its old DLL to avoid loading multiple versions. For more information about versions and usage, see the [MetaMystia.Extensions repository](https://github.com/MetaMystia/MetaMystia.Extensions).
