# 2Dアバタージェネレーター & 名刺管理アプリ

Gemini APIを使用して2Dアバター（立ち絵）を生成するWebアプリケーションと、シンプルな名刺管理アプリを統合したNext.jsプロジェクトです。

## 主要機能

### 2Dアバタージェネレーター

- **3カラムレイアウト**: 設定パネル、プレビュー、プロンプト入力エリア
- **詳細な設定**: ベースモデル、スタイル、縦横比、背景を選択可能
- **調整スライダー**: 年齢、身長、体型を細かく調整
- **プロンプト入力**: メインプロンプトとネガティブプロンプトをサポート
- **動的プロンプト構築**: スライダー値から最適なプロンプトを自動生成

### 名刺管理アプリ

- **名刺の追加・編集・削除**: 簡単に名刺情報を管理
- **詳細な情報管理**: 氏名、会社名、役職、電話番号、メールアドレス、住所、ウェブサイト、メモ
- **ローカルストレージ保存**: ブラウザのlocalStorageに自動保存
- **レスポンシブデザイン**: モバイル・タブレット・デスクトップに対応
- **カード表示**: 見やすいカードレイアウトで名刺情報を表示

## 技術スタック

- **フロントエンド**: React, Next.js, Tailwind CSS
- **バックエンド**: Next.js API Routes (Node.js)
- **AI API**: Google Gemini API

## プロジェクト構造

```
.
├── components/
│   ├── SettingsPanel.js      # 左カラム: 設定パネル
│   ├── PreviewPanel.js        # 中央カラム: 画像プレビュー
│   └── PromptInput.js         # 右カラム: プロンプト入力
├── pages/
│   ├── _app.js                # Next.js アプリエントリー
│   ├── index.js               # メインページ（2Dアバタージェネレーター）
│   ├── business-cards.js      # 名刺管理ページ
│   └── api/
│       └── generate.js        # 画像生成APIエンドポイント
├── styles/
│   └── globals.css            # グローバルスタイル
├── public/                    # 静的ファイル
├── .env.local.example         # 環境変数のテンプレート
├── package.json
├── tailwind.config.js
└── README.md
```

## セットアップ

### 1. 依存関係のインストール

```bash
npm install
```

### 2. 環境変数の設定

`.env.local.example`を`.env.local`にコピーして、Gemini APIキーを設定します。

```bash
cp .env.local.example .env.local
```

`.env.local`を編集:

```
GEMINI_API_KEY=your_gemini_api_key_here
```

Gemini APIキーは[Google AI Studio](https://makersuite.google.com/app/apikey)から取得できます。

### 3. 開発サーバーの起動

```bash
npm run dev
```

ブラウザで [http://localhost:3000](http://localhost:3000) を開きます。

## 使い方

### 2Dアバタージェネレーター (/)

1. **設定パネル（左カラム）**:
   - ベースモデル（男性/女性/中性）を選択
   - スタイル（アニメ調/リアル系/デフォルメ）を選択
   - 縦横比と背景を設定
   - スライダーで年齢、身長、体型を調整

2. **プロンプト入力（右カラム）**:
   - メインプロンプトに生成したいアバターの特徴を記述
   - ネガティブプロンプトに除外したい要素を記述
   - 「生成」ボタンをクリック

3. **プレビュー（中央カラム）**:
   - 生成された画像が表示されます
   - ダウンロードボタンで画像を保存できます

### 名刺管理アプリ (/business-cards)

1. **名刺の追加**:
   - 「新規登録」ボタンをクリック
   - 必要な情報を入力（氏名は必須）
   - 「登録」ボタンで保存

2. **名刺の編集**:
   - 各カードの「編集」ボタンをクリック
   - 情報を修正
   - 「更新」ボタンで保存

3. **名刺の削除**:
   - 各カードの「削除」ボタンをクリック
   - 確認ダイアログで「OK」を選択

4. **データの保存**:
   - すべてのデータはブラウザのlocalStorageに自動保存されます
   - ブラウザのキャッシュをクリアするとデータが削除されます

## buildPrompt関数について

`pages/api/generate.js`の`buildPrompt()`関数は、フロントエンドから送信された設定とスライダー値を解釈し、Gemini APIに送信する最終的なプロンプトを動的に構築します。

### プロンプト構築ロジック

- **年齢**:
  - 0.0〜0.3: `(young:1.0〜1.45)`
  - 0.3〜0.7: 指定なし（デフォルト）
  - 0.7〜1.0: `(mature:1.0〜1.45)`

- **身長**:
  - 0.0〜0.3: `(short:1.0〜1.45)`
  - 0.3〜0.7: 指定なし（デフォルト）
  - 0.7〜1.0: `(tall:1.0〜1.45)`

- **体型**:
  - 0.0〜0.3: `(slender:1.0〜1.45)`
  - 0.3〜0.7: 指定なし（デフォルト）
  - 0.7〜1.0:
    - 男性の場合: `(muscular:1.0〜1.45)`
    - 女性の場合: `(curvy:1.0〜1.45)`

### プロンプト例

入力:
```json
{
  "baseModel": "女性",
  "style": "アニメ調",
  "mainPrompt": "銀髪ロングヘア、青い瞳",
  "age": 0.3,
  "height": 0.8,
  "bodyType": 0.2
}
```

生成されるプロンプト:
```
(best quality), (masterpiece), (detailed), 1woman, solo, anime style, cel shading, (tall:1.15), (slender:1.15), transparent background, simple background, 銀髪ロングヘア、青い瞳
```

## 注意事項

### 現在の実装について

- **モック実装**: 現在、`pages/api/generate.js`の画像生成部分はモック実装です。プレースホルダー画像を返します。
- **Gemini API統合**: Gemini APIは2024年1月時点で主にテキスト生成に使用されます。実際の画像生成には、Google Cloud Platform の Imagen API または他の画像生成APIの統合が必要です。

### 今後の実装

実際のGemini API（または画像生成API）を統合する際は、`pages/api/generate.js`の`generateImage()`関数を以下のように実装してください:

```javascript
async function generateImage(prompt, settings) {
  const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
  const model = genAI.getGenerativeModel({ model: "gemini-pro-vision" });

  const result = await model.generateContent([prompt]);
  const response = await result.response;
  const imageUrl = response.candidates[0].content.parts[0].image.url;

  return imageUrl;
}
```

## ビルド & デプロイ

### プロダクションビルド

```bash
npm run build
npm start
```

### Vercelへのデプロイ

このプロジェクトはVercelに簡単にデプロイできます:

```bash
npm install -g vercel
vercel
```

環境変数`GEMINI_API_KEY`を忘れずに設定してください。

## ライセンス

MIT

## 貢献

プルリクエストは大歓迎です。大きな変更の場合は、まずissueを開いて変更内容を議論してください。
