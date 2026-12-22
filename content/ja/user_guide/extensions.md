# MetaMystia.Extensions拡張プラグイン

[MetaMystia.Extensions](https://github.com/MetaMystia/MetaMystia.Extensions)は、MetaMystiaに追加機能を提供する独立した拡張プラグインの集まりです。各プラグインは個別にインストールできます。使用前に[BepInExとMetaMystiaをインストール](./how_to_install.md)してください。

## 利用できるプラグイン

### SkipQTE

SkipQTEは営業中の自分の料理音ゲー（夜雀の歌）をスキップし、成功として扱います。マルチプレイに接続していない間は、客がすぐに食べ終わる、客の忍耐力が減らなくなる、料理を投げて配膳できるという3つのバフも持続的に付与します。

- `/skipqte`：プラグインの有効・無効を切り替えます。
- `/skipqte on`：プラグインを有効にします。
- `/skipqte off`：プラグインを無効にします。

マルチプレイへの接続中も自分の料理音ゲーはスキップされ、成功後の報酬と調理の同期はゲームとMetaMystiaが通常どおり処理します。プラグインによる持続バフは一時停止し、切断後にプラグインが有効であれば再開します。

### SprintControl

SprintControlは昼の加速移動の速度倍率を調整します。初期値は`1.5`で、`0.1`から`10`まで設定できます。

- `/sprint`：現在の倍率を確認します。
- `/sprint 2.5`：倍率を`2.5`に設定します。設定可能な範囲内で別の数値に変更できます。
- `/sprint reset`：倍率を元の`1.5`に戻します。

## ダウンロードとインストール

1. BepInExとMetaMystiaがインストールされていることを確認します。
2. 以下のいずれかから必要なプラグインをダウンロードします：

    - GitHub：[https://github.com/MetaMystia/MetaMystia.Extensions](https://github.com/MetaMystia/MetaMystia.Extensions)
    - 本サイトのサーバー：[https://url.izakaya.cc/getMetaMystiaExtensions](https://url.izakaya.cc/getMetaMystiaExtensions)

3. ダウンロードしたプラグインのDLLをゲームのルートフォルダーにある`BepInEx/plugins`に入れます。SkipQTEとSprintControlのDLLは別々なので、使いたいプラグインだけをインストールしてください。
4. ゲームを起動し、MetaMystiaのコンソールに対応するコマンドを入力します。

プラグインを更新する際は、複数のバージョンが同時に読み込まれないように、同じプラグインの古いDLLを削除してください。バージョンや使い方の詳細は[MetaMystia.Extensionsリポジトリ](https://github.com/MetaMystia/MetaMystia.Extensions)を参照してください。
