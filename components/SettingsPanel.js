import React from 'react';

export default function SettingsPanel({ settings, onSettingsChange }) {
  const handleChange = (key, value) => {
    onSettingsChange({ ...settings, [key]: value });
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-6 h-full overflow-y-auto">
      <h2 className="text-2xl font-bold mb-6 text-gray-800">設定</h2>

      {/* ベースモデル */}
      <div className="mb-6">
        <label className="block text-sm font-semibold mb-2 text-gray-700">
          ベースモデル
        </label>
        <div className="space-y-2">
          {['男性', '女性', '中性'].map((option) => (
            <label key={option} className="flex items-center cursor-pointer">
              <input
                type="radio"
                name="baseModel"
                value={option}
                checked={settings.baseModel === option}
                onChange={(e) => handleChange('baseModel', e.target.value)}
                className="mr-2 w-4 h-4 text-blue-600"
              />
              <span className="text-gray-700">{option}</span>
            </label>
          ))}
        </div>
      </div>

      {/* スタイル */}
      <div className="mb-6">
        <label className="block text-sm font-semibold mb-2 text-gray-700">
          スタイル
        </label>
        <select
          value={settings.style}
          onChange={(e) => handleChange('style', e.target.value)}
          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          <option value="アニメ調">アニメ調</option>
          <option value="リアル系">リアル系</option>
          <option value="デフォルメ">デフォルメ</option>
        </select>
      </div>

      {/* 縦横比 */}
      <div className="mb-6">
        <label className="block text-sm font-semibold mb-2 text-gray-700">
          縦横比
        </label>
        <select
          value={settings.aspectRatio}
          onChange={(e) => handleChange('aspectRatio', e.target.value)}
          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          <option value="1:1">1:1 (正方形)</option>
          <option value="9:16">9:16 (縦長)</option>
        </select>
      </div>

      {/* 背景 */}
      <div className="mb-6">
        <label className="block text-sm font-semibold mb-2 text-gray-700">
          背景
        </label>
        <select
          value={settings.background}
          onChange={(e) => handleChange('background', e.target.value)}
          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          <option value="背景透過">背景透過</option>
          <option value="白背景">白背景</option>
          <option value="黒背景">黒背景</option>
        </select>
      </div>

      <hr className="my-6 border-gray-200" />

      <h3 className="text-lg font-semibold mb-4 text-gray-800">調整スライダー</h3>

      {/* 年齢スライダー */}
      <div className="mb-6">
        <label className="block text-sm font-semibold mb-2 text-gray-700">
          年齢
        </label>
        <div className="flex items-center justify-between text-xs text-gray-500 mb-1">
          <span>若い</span>
          <span>成熟</span>
        </div>
        <input
          type="range"
          min="0"
          max="1"
          step="0.1"
          value={settings.age}
          onChange={(e) => handleChange('age', parseFloat(e.target.value))}
          className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
        />
        <div className="text-center text-sm text-gray-600 mt-1">
          {settings.age.toFixed(1)}
        </div>
      </div>

      {/* 身長スライダー */}
      <div className="mb-6">
        <label className="block text-sm font-semibold mb-2 text-gray-700">
          身長
        </label>
        <div className="flex items-center justify-between text-xs text-gray-500 mb-1">
          <span>低い</span>
          <span>高い</span>
        </div>
        <input
          type="range"
          min="0"
          max="1"
          step="0.1"
          value={settings.height}
          onChange={(e) => handleChange('height', parseFloat(e.target.value))}
          className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
        />
        <div className="text-center text-sm text-gray-600 mt-1">
          {settings.height.toFixed(1)}
        </div>
      </div>

      {/* 体型スライダー */}
      <div className="mb-6">
        <label className="block text-sm font-semibold mb-2 text-gray-700">
          体型
        </label>
        <div className="flex items-center justify-between text-xs text-gray-500 mb-1">
          <span>細身</span>
          <span>豊満/筋肉質</span>
        </div>
        <input
          type="range"
          min="0"
          max="1"
          step="0.1"
          value={settings.bodyType}
          onChange={(e) => handleChange('bodyType', parseFloat(e.target.value))}
          className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
        />
        <div className="text-center text-sm text-gray-600 mt-1">
          {settings.bodyType.toFixed(1)}
        </div>
      </div>
    </div>
  );
}
