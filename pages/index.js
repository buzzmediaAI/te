import React, { useState } from 'react';
import Head from 'next/head';
import Link from 'next/link';
import SettingsPanel from '../components/SettingsPanel';
import PreviewPanel from '../components/PreviewPanel';
import PromptInput from '../components/PromptInput';

export default function Home() {
  // 設定の状態管理
  const [settings, setSettings] = useState({
    baseModel: '女性',
    style: 'アニメ調',
    aspectRatio: '1:1',
    background: '背景透過',
    age: 0.5,
    height: 0.5,
    bodyType: 0.5,
  });

  // 画像生成の状態管理
  const [imageUrl, setImageUrl] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  // 画像生成ハンドラー
  const handleGenerate = async (promptData) => {
    setIsLoading(true);
    setError('');

    try {
      const response = await fetch('/api/generate', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          ...settings,
          ...promptData,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || '画像の生成に失敗しました');
      }

      if (data.imageUrl) {
        setImageUrl(data.imageUrl);
      }
    } catch (err) {
      setError(err.message);
      console.error('Generation error:', err);
    } finally {
      setIsLoading(false);
    }
  };

  // ダウンロードハンドラー
  const handleDownload = () => {
    if (!imageUrl) return;

    const link = document.createElement('a');
    link.href = imageUrl;
    link.download = `avatar-${Date.now()}.png`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <>
      <Head>
        <title>2Dアバタージェネレーター</title>
        <meta name="description" content="Gemini APIを使用した2Dアバター生成アプリ" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <main className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50">
        {/* ヘッダー */}
        <header className="bg-white shadow-sm">
          <div className="max-w-7xl mx-auto px-4 py-6 sm:px-6 lg:px-8">
            <div className="flex justify-between items-center">
              <div>
                <h1 className="text-3xl font-bold text-gray-900">
                  2Dアバタージェネレーター
                </h1>
                <p className="mt-1 text-sm text-gray-600">
                  AI (Gemini API) で自分だけのアバターを生成しよう
                </p>
              </div>
              <Link
                href="/business-cards"
                className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-medium transition-colors"
              >
                名刺管理
              </Link>
            </div>
          </div>
        </header>

        {/* エラー表示 */}
        {error && (
          <div className="max-w-7xl mx-auto px-4 py-4 sm:px-6 lg:px-8">
            <div className="bg-red-50 border border-red-200 text-red-800 px-4 py-3 rounded-lg">
              <strong className="font-semibold">エラー: </strong>
              <span>{error}</span>
            </div>
          </div>
        )}

        {/* メインコンテンツ - 3カラムレイアウト */}
        <div className="max-w-7xl mx-auto px-4 py-8 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 h-[calc(100vh-200px)]">
            {/* 左カラム: 設定 */}
            <div className="lg:col-span-1">
              <SettingsPanel
                settings={settings}
                onSettingsChange={setSettings}
              />
            </div>

            {/* 中央カラム: プレビュー */}
            <div className="lg:col-span-1">
              <PreviewPanel
                imageUrl={imageUrl}
                isLoading={isLoading}
                onDownload={handleDownload}
              />
            </div>

            {/* 右カラム: プロンプト入力 */}
            <div className="lg:col-span-1">
              <PromptInput
                onGenerate={handleGenerate}
                isLoading={isLoading}
              />
            </div>
          </div>
        </div>

        {/* フッター */}
        <footer className="bg-white shadow-sm mt-8">
          <div className="max-w-7xl mx-auto px-4 py-4 sm:px-6 lg:px-8 text-center text-sm text-gray-600">
            <p>Powered by Gemini API</p>
          </div>
        </footer>
      </main>
    </>
  );
}
