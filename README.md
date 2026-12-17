# IgxGrid セルに表示している内容をツールチップに出したい

IgxGrid のセルに表示している内容を、ツールチップで表示するサンプルです。
列にセルテンプレート (`igxCell`) を指定して、標準の `title` 属性によるツールチップと、`IgxTooltip` によるツールチップの 2 種類を実装しています。

詳しい解説は、KB 記事「[IgxGrid セルに表示している内容をツールチップに出したい](https://kb.jp.infragistics.com/?p=3839)」を参照してください。

## ポイント

- [src/app/home/home.html](src/app/home/home.html): 「製品ID」列は、セルの内容を `span` の `title` 属性に指定して、標準のツールチップを表示しています。「製品名」列は、`igxTooltipTarget` と `igxTooltip` を使って、`IgxTooltip` のツールチップを表示しています。
- [src/app/home/home.ts](src/app/home/home.ts): グリッドにバインドするデータと、`IgxTooltipDirective` などの import を定義しています。

## 実行方法

Node.js と npm が必要です。以下のコマンドで実行できます。

```powershell
npm ci
npm run dev
```

## ライセンス

このリポジトリは Unlicense で公開されています。詳細は [LICENSE](LICENSE) を参照してください。
