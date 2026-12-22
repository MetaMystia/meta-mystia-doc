# Frequently used commands

Press <kbd>/</kbd> to open the console. Separate commands and arguments with spaces. Square brackets mark optional arguments and are not typed literally. Run `/help`, or run `/mp` or `/skin` without arguments, to view in-game help. While typing a command, use <kbd>↑</kbd>/<kbd>↓</kbd> to select suggestions, <kbd>→</kbd> or <kbd>Enter</kbd> to insert the highlighted suggestion, and <kbd>Tab</kbd> to complete and cycle through suggestions.

## Multiplayer

Multiplayer supports server mode and LAN mode. See [How to use](./how_to_use.md) for the full procedure.

- Server mode: connect with `/mp play`, then create a room with `/mp create` or join one with `/mp join`.
- LAN mode: the host opens a room with `/mp start`; other players connect with `/mp connect` and enter the room automatically.

| Command                        | Description                                                                                                                                                                                   |
| ------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `/mp play`                     | Connect to the test multiplayer server `play.metamystia.net` on port `40815`                                                                                                                  |
| `/mp start [port]`             | Host a LAN room on this computer. The default port is `40815` when omitted                                                                                                                    |
| `/mp connect <address> [port]` | Connect to a host or server. Use `IP:port` or pass the port as the second argument. Connecting to a LAN host enters its room automatically                                                    |
| `/mp rooms`                    | List rooms on the current server, including room code, host UID, player count, and whether joining is allowed                                                                                 |
| `/mp create [count]`           | Create and enter a room on the connected server. The server assigns the room code; `count` is the player limit and uses the `/mp maxplayers` setting when omitted                             |
| `/mp join <room>`              | Join a room by code. Room codes are four hexadecimal digits such as `AB20`; letter case does not matter                                                                                       |
| `/mp leave`                    | Leave the current room. On a server you stay connected; in a LAN room the connection closes                                                                                                   |
| `/mp stop`                     | Stop multiplayer and close the current room                                                                                                                                                   |
| `/mp restart`                  | Recreate the room using the current port                                                                                                                                                      |
| `/mp disconnect`               | Disconnect completely. If the host runs it, all joined players leave                                                                                                                          |
| `/mp status`                   | Show connection state, player and room counts, and scenes. While connected, list every player online on the current server, including other rooms. No player list is shown while disconnected |
| `/mp id <id>`                  | Set your player ID and sync the change to other players in the room                                                                                                                           |
| `/mp maxplayers [count]`       | Show or set the player limit. The host counts toward it; allowed values range from 1 to 256, and the default is 2. Inside a room only the host can change it                                  |
| `/mp kick id <name>`           | Host only: kick a player by player ID                                                                                                                                                         |
| `/mp kick uid <uid>`           | Host only: kick a player by UID                                                                                                                                                               |
| `/mp continue prep`            | When the pre-opening setup is stuck waiting, the host confirms their setup and every player is treated as confirmed so the shift can start                                                    |
| `/mp ipv6 enable`              | Host only: allow players to join through IPv6 while IPv4 remains available                                                                                                                    |
| `/mp ipv6 disable`             | Disable IPv6 connections                                                                                                                                                                      |

## Skins

| Command                                                        | Description                                                                |
| -------------------------------------------------------------- | -------------------------------------------------------------------------- |
| `/skin list`                                                   | List character skins available from the game and ResourceEx                |
| `/skin set <characterId> <Default\|Explicit\|DLC> <skinIndex>` | Switch the character and outfit                                            |
| `/skin off`                                                    | Restore the game's default character appearance                            |
| `/skin net <name>`                                             | Load a named online skin from the skin site                                |
| `/skin net refresh`                                            | Clear the cache and download the current online skin again                 |
| `/skin net off`                                                | Disable the online skin and restore the default appearance                 |
| `/skin rot on`                                                 | Force-enable character illustration rotation                               |
| `/skin rot off`                                                | Force-disable character illustration rotation                              |
| `/skin rot clear`                                              | Clear the rotation override and restore the skin or game's default setting |

## Resource packs

| Command                              | Description                                                                                                                     |
| ------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------- |
| `/resourceex list`                   | List successfully loaded and rejected resource packs                                                                            |
| `/resourceex info <name>`            | Show pack information and content counts by ZIP filename, `label`, or display name                                              |
| `/resourceex map list`               | List daytime map IDs registered by resource packs                                                                               |
| `/resourceex map goto <id> [marker]` | Enter a registered daytime map, optionally specifying a spawn marker. Only available during single-player daytime free movement |
| `/resourceex map back`               | Return from a resource-pack map to the previous map                                                                             |

## Chat and streaming

Input that does not start with `/` is sent as a chat message.

Streaming privacy modes:

| Command         | Description                                                              |
| --------------- | ------------------------------------------------------------------------ |
| `/live`         | Immediately switch to full mode, hiding player IDs and chat content      |
| `/live partial` | Hide player IDs and outline chat areas that need to be masked externally |
| `/live full`    | Hide player IDs and chat content                                         |
| `/live off`     | Disable streaming privacy mode                                           |

## Extension plugins

These commands require the corresponding [extension plugins](./extensions.md):

| Command                                     | Description                                         |
| ------------------------------------------- | --------------------------------------------------- |
| `/give add [category] <name or ID> [count]` | Add ingredients, beverages, or food                 |
| `/give list <category>`                     | Browse item names and IDs                           |
| `/give set [category] <name or ID> <count>` | Set the quantity of ingredients, beverages, or food |
| `/skipintro`                                | Toggle startup screen skipping                      |
| `/skipintro on` / `/skipintro off`          | Enable or disable startup screen skipping           |
| `/skipqte`                                  | Toggle cooking rhythm game skipping                 |
| `/skipqte on` / `/skipqte off`              | Enable or disable cooking rhythm game skipping      |
| `/sprint [multiplier]`                      | View or set the daytime speed-up multiplier         |
| `/sprint reset`                             | Restore the original speed-up multiplier of `1.5`   |

## Other

| Command                      | Description                                                     |
| ---------------------------- | --------------------------------------------------------------- |
| `/help`                      | List registered commands                                        |
| `/clear`                     | Clear console output without affecting command history          |
| `/clearhistory`              | Clear saved console command history                             |
| `/whereami`                  | Show the current map and coordinates during the daytime scene   |
| `/get currentactivemaplabel` | Show the current map name                                       |
| `/get pos`                   | Show the current position                                       |
| `/link MetaMystia`           | Open the MetaMystia repository                                  |
| `/link Izakaya`              | Open the Touhou Mystia's Izakaya assistant                      |
| `/call try_close_izakaya`    | Try to force-end the local shift when the closing flow is stuck |

`/debug` and the other `/call` subcommands are intended for development and diagnostics. They may directly alter game state and are not recommended for regular players.
