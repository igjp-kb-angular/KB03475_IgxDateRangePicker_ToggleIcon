# IgxDateRangePickerのアイコンを変更する

IgxDateRangePicker のカレンダーアイコンを、別のアイコンに差し替えるサンプルです。
IgxDateRangePicker の中に `igx-picker-toggle` (IgxPickerToggleComponent) を置き、その中に `igx-icon` を指定すると、カレンダーを開くアイコンを変更できます。
`igxSuffix` を付けると入力欄の右側に、`igxPrefix` を付けると左側にアイコンを配置します。

詳しい解説は、KB 記事「[IgxDateRangePickerのアイコンを変更する](https://kb.jp.infragistics.com/?p=3475)」を参照してください。

## ポイント

- [src/app/home/home.html](src/app/home/home.html): 1 つ目の IgxDateRangePicker では `igx-picker-toggle` に `igxSuffix` を指定し、2 つ目では `igx-date-range-start` の中で `igxPrefix` を指定しています。どちらも `calendar_view_day` のアイコンに差し替えています。
- [src/app/home/home.ts](src/app/home/home.ts): `DateRange` 型の値 `range1` と `range2` を用意しています。

## 実行方法

Node.js と npm が必要です。以下のコマンドで実行できます。

```powershell
npm ci
npm run dev
```

## ライセンス

このリポジトリは Unlicense で公開されています。詳細は [LICENSE](LICENSE) を参照してください。
