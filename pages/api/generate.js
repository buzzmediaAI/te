// pages/api/generate.js
import { GoogleGenerativeAI } from '@google/generative-ai';

/**
 * スライダー値とその他の設定から、Gemini APIに送信する最終的なプロンプトを構築する関数
 * @param {Object} inputs - フロントエンドから送信された全データ
 * @returns {String} - 構築された最終プロンプト
 */
function buildPrompt(inputs) {
  const {
    baseModel,
    style,
    aspectRatio,
    background,
    age,
    height,
    bodyType,
    mainPrompt,
    negativePrompt,
  } = inputs;

  // 基本的な品質タグ
  let promptParts = ['(best quality)', '(masterpiece)', '(detailed)'];

  // ベースモデルの追加
  const baseModelMap = {
    '男性': '1man, solo',
    '女性': '1woman, solo',
    '中性': '1person, solo, androgynous',
  };
  promptParts.push(baseModelMap[baseModel] || '1person, solo');

  // スタイルの追加
  const styleMap = {
    'アニメ調': 'anime style, cel shading',
    'リアル系': 'realistic, photorealistic',
    'デフォルメ': 'chibi, cute, deformed style',
  };
  if (styleMap[style]) {
    promptParts.push(styleMap[style]);
  }

  // 年齢の処理
  if (age <= 0.3) {
    const weight = 1.0 + (0.3 - age) * 1.5; // 0.3->1.0, 0.0->1.45
    promptParts.push(`(young:${weight.toFixed(2)})`);
  } else if (age >= 0.7) {
    const weight = 1.0 + (age - 0.7) * 1.5; // 0.7->1.0, 1.0->1.45
    promptParts.push(`(mature:${weight.toFixed(2)})`);
  }

  // 身長の処理
  if (height <= 0.3) {
    const weight = 1.0 + (0.3 - height) * 1.5;
    promptParts.push(`(short:${weight.toFixed(2)})`);
  } else if (height >= 0.7) {
    const weight = 1.0 + (height - 0.7) * 1.5;
    promptParts.push(`(tall:${weight.toFixed(2)})`);
  }

  // 体型の処理（性別によって変える）
  if (bodyType <= 0.3) {
    const weight = 1.0 + (0.3 - bodyType) * 1.5;
    promptParts.push(`(slender:${weight.toFixed(2)})`);
  } else if (bodyType >= 0.7) {
    const weight = 1.0 + (bodyType - 0.7) * 1.5;
    if (baseModel === '男性') {
      promptParts.push(`(muscular:${weight.toFixed(2)})`);
    } else {
      promptParts.push(`(curvy:${weight.toFixed(2)})`);
    }
  }

  // 背景の処理
  const backgroundMap = {
    '背景透過': 'transparent background, simple background',
    '白背景': 'white background, simple background',
    '黒背景': 'black background, simple background',
  };
  if (backgroundMap[background]) {
    promptParts.push(backgroundMap[background]);
  }

  // メインプロンプトの追加
  if (mainPrompt && mainPrompt.trim()) {
    promptParts.push(mainPrompt.trim());
  }

  // 最終プロンプトの結合
  let finalPrompt = promptParts.join(', ');

  // ネガティブプロンプトがある場合は後で使用するために保存
  // (Gemini APIの場合、ネガティブプロンプトの扱いは異なる可能性があります)

  return finalPrompt;
}

/**
 * Gemini APIを呼び出して画像を生成する関数（現在はモック実装）
 * @param {String} prompt - 構築されたプロンプト
 * @param {Object} settings - その他の設定
 * @returns {String} - 生成された画像のURL
 */
async function generateImage(prompt, settings) {
  // TODO: 実際のGemini API呼び出しを実装する
  // 注: 2024年1月時点で、Gemini APIは主にテキスト生成に使用されます。
  // 画像生成にはImagen APIまたは他のGoogle Cloud APIを使用する必要があります。

  // 現在はモック実装
  console.log('=== Generated Prompt ===');
  console.log(prompt);
  console.log('=== Settings ===');
  console.log(JSON.stringify(settings, null, 2));

  // ダミーの画像URLを返す（実装時にはGemini APIの応答に置き換える）
  // プレースホルダー画像を使用
  const aspectRatioMap = {
    '1:1': '400/400',
    '9:16': '360/640',
  };
  const dimensions = aspectRatioMap[settings.aspectRatio] || '400/400';

  // 仮の実装: プレースホルダー画像を返す
  return `https://placehold.co/${dimensions}/png?text=Generated+Avatar`;

  // 実際の実装例（Gemini API使用時）:
  /*
  const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
  const model = genAI.getGenerativeModel({ model: "gemini-pro-vision" });

  const result = await model.generateContent([prompt]);
  const response = await result.response;
  const imageUrl = response.candidates[0].content.parts[0].image.url;

  return imageUrl;
  */
}

/**
 * API エンドポイント
 */
export default async function handler(req, res) {
  // POSTメソッドのみ許可
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    // Gemini APIキーの確認
    if (!process.env.GEMINI_API_KEY) {
      console.warn('GEMINI_API_KEY is not set. Using mock implementation.');
    }

    // リクエストボディから入力データを取得
    const inputs = req.body;

    // 入力バリデーション
    if (!inputs.mainPrompt || !inputs.mainPrompt.trim()) {
      return res.status(400).json({ error: 'メインプロンプトが必要です' });
    }

    // プロンプトを動的に構築
    const finalPrompt = buildPrompt(inputs);

    // 画像生成（現在はモック）
    const imageUrl = await generateImage(finalPrompt, {
      aspectRatio: inputs.aspectRatio,
      negativePrompt: inputs.negativePrompt,
    });

    // 成功レスポンス
    return res.status(200).json({
      success: true,
      imageUrl,
      prompt: finalPrompt, // デバッグ用に構築されたプロンプトも返す
    });

  } catch (error) {
    console.error('API Error:', error);
    return res.status(500).json({
      error: 'サーバーエラーが発生しました',
      details: error.message,
    });
  }
}

// buildPrompt関数をエクスポート（テスト用）
export { buildPrompt };
