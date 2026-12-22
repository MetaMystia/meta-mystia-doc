# MetaMystia.Extensions 확장 플러그인

[MetaMystia.Extensions](https://github.com/MetaMystia/MetaMystia.Extensions)는 MetaMystia에 선택적인 기능을 추가하는 독립 플러그인 모음입니다. 각 플러그인은 따로 설치할 수 있습니다. 사용하기 전에 [BepInEx와 MetaMystia를 설치](./how_to_install.md)하세요.

## 사용 가능한 플러그인

### Give

Give는 현재 저장 데이터의 식재료, 술, 요리 수량을 변경합니다.

- `/give add [분류] <이름 또는 ID> [수량]`: 수량을 늘립니다. 수량을 생략하면 `1`개를 추가합니다.
- `/give list <분류>`: 아이템 이름과 ID 목록을 봅니다.
- `/give set [분류] <이름 또는 ID> <수량>`: 수량을 설정합니다. `0`을 입력하면 모두 비웁니다.

분류는 `ingredient`(식재료), `beverage`(술), `food`(요리)입니다. ID를 사용할 때는 분류를 지정해야 합니다. 아이템 이름에 공백이 있으면 이름을 큰따옴표로 감싸세요. 이름에 큰따옴표가 포함되어 있으면 대신 분류와 ID를 사용하세요. 이름이 같은 아이템은 분류와 ID로 구분할 수 있습니다. 자동 완성에는 이름이 표시되며 선택하면 ID가 입력됩니다. 목록을 볼 때 입력란이 비어 있으면 좌우 방향키로 페이지를 넘길 수 있습니다. 입력을 시작하거나 콘솔을 닫으면 목록 보기가 종료됩니다.

콘솔에 변경 전후의 수량이 표시되며, 아이템을 추가하면 게임의 획득 알림도 표시됩니다. 수량이 보관 상한을 넘으면 상한이 적용되며 무한 재고는 변경할 수 없습니다. 멀티플레이에서는 명령어를 실행한 플레이어의 창고가 변경됩니다.

### SkipIntro

SkipIntro는 게임 시작 시 키를 눌러 건너뛸 수 있는 이미지와 영상을 자동으로 건너뜁니다. 기본적으로 켜져 있습니다. 플랫폼 인증과 클라우드 저장 데이터 동기화는 게임이 그대로 처리합니다.

- `/skipintro`: 플러그인을 켜거나 끕니다.
- `/skipintro off`: 플러그인을 끕니다.
- `/skipintro on`: 플러그인을 켭니다.

설정은 자동으로 저장되며 다음에 게임을 시작할 때 적용됩니다.

### SkipQTE

SkipQTE는 영업 중 자신의 요리 리듬 게임(야작의 노래)을 건너뛰고 성공한 것으로 처리합니다. 멀티플레이에 연결하지 않은 동안에는 즉시 식사 완료, 인내심 감소 방지, 던져서 서빙하기 버프도 지속적으로 제공합니다.

- `/skipqte`: 플러그인을 켜거나 끕니다.
- `/skipqte on`: 플러그인을 켭니다.
- `/skipqte off`: 플러그인을 끕니다.

멀티플레이에 연결 중이거나 연결된 상태에서도 자신의 요리 리듬 게임은 건너뜁니다. 성공 보상과 요리 동기화는 게임과 MetaMystia가 기존 방식대로 처리합니다. 플러그인이 제공하는 지속 버프는 일시 중지되며, 연결을 끊은 후 플러그인이 켜져 있으면 다시 적용됩니다.

### SprintControl

SprintControl은 낮에 빠르게 걸을 때의 속도 배율을 조절합니다. 기본값은 `1.5`이며 `0.1`부터 `10`까지 설정할 수 있습니다.

- `/sprint`: 현재 배율을 확인합니다.
- `/sprint 2.5`: 배율을 `2.5`로 설정합니다. 허용 범위의 다른 값으로 바꿀 수 있습니다.
- `/sprint reset`: 배율을 원래 값인 `1.5`로 되돌립니다.

## 다운로드 및 설치

1. BepInEx와 MetaMystia가 설치되어 있는지 확인합니다.
2. 다음 주소 중 한 곳에서 필요한 플러그인을 다운로드합니다:

    - GitHub: [https://github.com/MetaMystia/MetaMystia.Extensions](https://github.com/MetaMystia/MetaMystia.Extensions)
    - 사이트 서버: [https://url.izakaya.cc/getMetaMystiaExtensions](https://url.izakaya.cc/getMetaMystiaExtensions)

3. 다운로드한 플러그인 DLL을 게임 루트 폴더의 `BepInEx/plugins`에 넣습니다. 각 플러그인은 별도의 DLL이므로 원하는 플러그인만 설치하면 됩니다.
4. 게임을 시작한 뒤 MetaMystia 콘솔에 해당 명령어를 입력하여 플러그인을 사용합니다.

플러그인을 업데이트할 때는 여러 버전이 동시에 로드되지 않도록 해당 플러그인의 이전 DLL을 삭제하세요. 버전 및 사용 방법에 대한 자세한 내용은 [MetaMystia.Extensions 저장소](https://github.com/MetaMystia/MetaMystia.Extensions)를 참고하세요.
