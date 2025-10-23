import React, { useState } from 'react';

export default function PromptInput({ onGenerate, isLoading }) {
  const [mainPrompt, setMainPrompt] = useState('');
  const [negativePrompt, setNegativePrompt] = useState('');

  const handleGenerate = () => {
    onGenerate({
      mainPrompt,
      negativePrompt,
    });
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-6 h-full flex flex-col">
      <h2 className="text-2xl font-bold mb-6 text-gray-800">プロンプト入力</h2>

      {/* メインプロンプト */}
      <div className="mb-6">
        <label className="block text-sm font-semibold mb-2 text-gray-700">
          メインプロンプト
        </label>
        <textarea
          value={mainPrompt}
          onChange={(e) => setMainPrompt(e.target.value)}
          placeholder="例: 銀髪ロングヘア、青い瞳、ゴスロリドレス"
          className="w-full px-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
          rows="6"
        />
        <p className="text-xs text-gray-500 mt-2">
          生成したいアバターの特徴を詳しく記述してください
        </p>
      </div>

      {/* ネガティブプロンプト */}
      <div className="mb-6 flex-1">
        <label className="block text-sm font-semibold mb-2 text-gray-700">
          ネガティブプロンプト
        </label>
        <textarea
          value={negativePrompt}
          onChange={(e) => setNegativePrompt(e.target.value)}
          placeholder="例: 低品質, ぼやけている, 指が6本"
          className="w-full px-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
          rows="4"
        />
        <p className="text-xs text-gray-500 mt-2">
          生成結果から除外したい要素を記述してください
        </p>
      </div>

      {/* 生成ボタン */}
      <div>
        <button
          onClick={handleGenerate}
          disabled={isLoading || !mainPrompt.trim()}
          className={`w-full font-semibold py-4 px-6 rounded-lg transition duration-200 ${
            isLoading || !mainPrompt.trim()
              ? 'bg-gray-400 cursor-not-allowed text-gray-200'
              : 'bg-blue-600 hover:bg-blue-700 text-white shadow-lg hover:shadow-xl'
          }`}
        >
          {isLoading ? (
            <span className="flex items-center justify-center">
              <svg
                className="animate-spin -ml-1 mr-3 h-5 w-5 text-white"
                fill="none"
                viewBox="0 0 24 24"
              >
                <circle
                  className="opacity-25"
                  cx="12"
                  cy="12"
                  r="10"
                  stroke="currentColor"
                  strokeWidth="4"
                ></circle>
                <path
                  className="opacity-75"
                  fill="currentColor"
                  d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                ></path>
              </svg>
              生成中...
            </span>
          ) : (
            '生成'
          )}
        </button>
      </div>
    </div>
  );
}
