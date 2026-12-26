<p align="center">
  <img src="./assets/readme/maru-ui-logo.png" alt="maru-ui" width="420" />
</p>

<p align="center">
  모바일·웹에서 쓰기 좋은 인터랙션을 제공합니다.<br />
  <a href="https://maru-ui-docs.vercel.app/docs"><strong>문서 보기</strong></a>
</p>

## 개발 방향성

`@maru-ui`는 스크롤·제스처처럼 손끝으로 다루는 인터랙션에 집중합니다.  
필요한 기능만 골라 담아, 제품에 맞는 움직임을 더 효율적으로 만들 수 있습니다.

각 컴포넌트는 기본 UI와 Headless 훅을 함께 제공합니다.  
코어 로직만 사용하시려는 경우, [`@maru-ui/core`](https://maru-ui-docs.vercel.app/docs/core)를 사용해 주세요.

**한국어 마루 [마:루]**  
집을 지탱하는 넓고 단단한 바닥처럼, 다양한 인터페이스를 받치는 기반이 되는 것이 목표입니다.

**일본어 まるい [まる‐い]**  
더 둥글게, 더 완만하게, 더 많은 사람을 포용하고자 하는 이름이기도 합니다.

## 컴포넌트

<table>
  <tr>
    <td align="center" width="46%">
      <a href="https://maru-ui-docs.vercel.app/docs/react/components/picker-view">
        <img src="./assets/readme/picker-view.gif" alt="PickerView가 스크롤되며 값이 바뀌는 모습" width="340" />
      </a>
    </td>
    <td width="54%">
      <strong>PickerView</strong>
      <br />
      휠을 돌려 값을 고릅니다. 관성 스크롤과 스냅, 터치·마우스·키보드 조작을 지원합니다.
      <br />
      <a href="https://maru-ui-docs.vercel.app/docs/react/components/picker-view">문서 보기</a>
    </td>
  </tr>
  <tr>
    <td align="center" width="46%">
      <a href="https://maru-ui-docs.vercel.app/docs/react/components/clock-time-picker">
        <img src="./assets/readme/clock-time-picker.gif" alt="ClockTimePicker의 시침과 분침을 돌려 시간을 고르는 모습" width="300" />
      </a>
    </td>
    <td width="54%">
      <strong>ClockTimePicker</strong>
      <br />
      시침과 분침을 돌려 시간을 고릅니다. 현실 시계와 조작 방식이 유사합니다.
      <br />
      <a href="https://maru-ui-docs.vercel.app/docs/react/components/clock-time-picker">문서 보기</a>
    </td>
  </tr>
  <tr>
    <td align="center" width="46%">
      <a href="https://maru-ui-docs.vercel.app/docs/react/components/radial-menu">
        <img src="./assets/readme/radial-menu.gif" alt="RadialMenu가 열리고 원형 조각을 선택하는 모습" width="320" />
      </a>
    </td>
    <td width="54%">
      <strong>RadialMenu</strong>
      <br />
      도넛 모양 메뉴에서 항목을 고릅니다. 트리거로 열고 조각을 눌러 선택합니다.
      <br />
      <a href="https://maru-ui-docs.vercel.app/docs/react/components/radial-menu">문서 보기</a>
    </td>
  </tr>
</table>

### PickerView

[`@maru-ui/picker-view`](https://maru-ui-docs.vercel.app/docs/react/components/picker-view)

세로로 스크롤하며 값을 고르는 휠형 선택 UI입니다.

- 관성 스크롤과 스냅
- 터치, 마우스, 키보드 조작
- `renderOption`으로 행 커스터마이징
- `value` 변경으로 원하는 항목까지 스크롤
- Headless 훅 `usePickerView`

```bash
pnpm add @maru-ui/picker-view
```

### ClockTimePicker

[`@maru-ui/clock-time-picker`](https://maru-ui-docs.vercel.app/docs/react/components/clock-time-picker)

시계판의 시침과 분침을 움직여 시간을 고르는 UI입니다.

- 침을 직접 집어 돌리거나, 시계판을 드래그해 조절
- 분침이 12시를 지나면 실제 시계처럼 시가 함께 변경
- 12시간제·24시간제, 분 스냅 단위
- 시/분 패널과 오전/오후 패널 커스터마이징
- Headless 훅 `useClockTimePicker`

```bash
pnpm add @maru-ui/clock-time-picker
```

### RadialMenu

[`@maru-ui/radial-menu`](https://maru-ui-docs.vercel.app/docs/react/components/radial-menu)

도넛 모양의 원형 메뉴 UI입니다. 항목은 부채꼴 조각으로 나뉩니다.

- 트리거로 열고 닫기
- 가운데 허브, 아이콘, 라벨 표시
- 비활성 항목과 크기·각도·간격 조절
- 방향키, Enter, Escape 등 키보드 조작
- Headless 훅 `useRadialMenu`

```bash
pnpm add @maru-ui/radial-menu
```

## 패키지

| 패키지                                                                                                  | 역할                                    |
| ------------------------------------------------------------------------------------------------------- | --------------------------------------- |
| [`@maru-ui/core`](https://maru-ui-docs.vercel.app/docs/core)                                            | 프레임워크에 묶이지 않는 공통 로직·엔진 |
| [`@maru-ui/react-hooks`](https://maru-ui-docs.vercel.app/docs/react-hooks/overview)                     | 관성, SSR 레이아웃 이펙트, 모션 선호 훅 |
| [`@maru-ui/picker-view`](https://maru-ui-docs.vercel.app/docs/react/components/picker-view)             | 휠/스크롤형 선택 UI와 Headless 훅       |
| [`@maru-ui/clock-time-picker`](https://maru-ui-docs.vercel.app/docs/react/components/clock-time-picker) | 시계형 TimePicker와 Headless 훅         |
| [`@maru-ui/radial-menu`](https://maru-ui-docs.vercel.app/docs/react/components/radial-menu)             | 원형 메뉴와 Headless 훅                 |

스타일이 있는 컴포넌트는 엔트리에서 CSS를 한 번 불러옵니다.

```tsx
import '@maru-ui/picker-view/styles';
```

## 시작하기

설치와 사용법은 [시작하기](https://maru-ui-docs.vercel.app/docs/getting-started)에서 확인할 수 있습니다.

문서를 로컬에서 보려면:

```bash
pnpm install
pnpm docs:dev
```

## License

[MIT](./LICENSE)
