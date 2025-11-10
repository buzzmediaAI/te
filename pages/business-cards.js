import { useState, useEffect } from 'react';
import Link from 'next/link';

export default function BusinessCards() {
  const [cards, setCards] = useState([]);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingCard, setEditingCard] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    company: '',
    position: '',
    phone: '',
    email: '',
    address: '',
    website: '',
    notes: ''
  });

  // Load cards from localStorage on mount
  useEffect(() => {
    const savedCards = localStorage.getItem('businessCards');
    if (savedCards) {
      setCards(JSON.parse(savedCards));
    }
  }, []);

  // Save cards to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem('businessCards', JSON.stringify(cards));
  }, [cards]);

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (editingCard) {
      // Update existing card
      setCards(cards.map(card =>
        card.id === editingCard.id
          ? { ...formData, id: editingCard.id }
          : card
      ));
      setEditingCard(null);
    } else {
      // Add new card
      const newCard = {
        ...formData,
        id: Date.now(),
        createdAt: new Date().toISOString()
      };
      setCards([...cards, newCard]);
    }

    // Reset form
    setFormData({
      name: '',
      company: '',
      position: '',
      phone: '',
      email: '',
      address: '',
      website: '',
      notes: ''
    });
    setIsFormOpen(false);
  };

  const handleEdit = (card) => {
    setEditingCard(card);
    setFormData(card);
    setIsFormOpen(true);
  };

  const handleDelete = (id) => {
    if (confirm('この名刺を削除しますか？')) {
      setCards(cards.filter(card => card.id !== id));
    }
  };

  const handleCancel = () => {
    setIsFormOpen(false);
    setEditingCard(null);
    setFormData({
      name: '',
      company: '',
      position: '',
      phone: '',
      email: '',
      address: '',
      website: '',
      notes: ''
    });
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <div className="flex justify-between items-center mb-2">
            <Link
              href="/"
              className="text-blue-600 hover:text-blue-700 text-sm font-medium flex items-center gap-1"
            >
              ← ホームに戻る
            </Link>
          </div>
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">名刺管理</h1>
              <p className="text-gray-600 mt-1">登録件数: {cards.length}件</p>
            </div>
            {!isFormOpen && (
              <button
                onClick={() => setIsFormOpen(true)}
                className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-medium shadow-lg transition-colors"
              >
                ＋ 新規登録
              </button>
            )}
          </div>
        </div>

        {/* Form */}
        {isFormOpen && (
          <div className="bg-white rounded-lg shadow-md p-6 mb-8">
            <h2 className="text-xl font-bold text-gray-900 mb-4">
              {editingCard ? '名刺を編集' : '新しい名刺を登録'}
            </h2>
            <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  氏名 <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  required
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="山田 太郎"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  会社名
                </label>
                <input
                  type="text"
                  name="company"
                  value={formData.company}
                  onChange={handleInputChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="株式会社サンプル"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  役職
                </label>
                <input
                  type="text"
                  name="position"
                  value={formData.position}
                  onChange={handleInputChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="営業部長"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  電話番号
                </label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleInputChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="03-1234-5678"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  メールアドレス
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="yamada@example.com"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  ウェブサイト
                </label>
                <input
                  type="url"
                  name="website"
                  value={formData.website}
                  onChange={handleInputChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="https://example.com"
                />
              </div>

              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  住所
                </label>
                <input
                  type="text"
                  name="address"
                  value={formData.address}
                  onChange={handleInputChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="東京都渋谷区..."
                />
              </div>

              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  メモ
                </label>
                <textarea
                  name="notes"
                  value={formData.notes}
                  onChange={handleInputChange}
                  rows="3"
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="備考やメモを入力..."
                />
              </div>

              <div className="md:col-span-2 flex gap-3 justify-end">
                <button
                  type="button"
                  onClick={handleCancel}
                  className="px-6 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50 transition-colors"
                >
                  キャンセル
                </button>
                <button
                  type="submit"
                  className="px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-md font-medium transition-colors"
                >
                  {editingCard ? '更新' : '登録'}
                </button>
              </div>
            </form>
          </div>
        )}

        {/* Cards Grid */}
        {cards.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-gray-500 text-lg">まだ名刺が登録されていません</p>
            <p className="text-gray-400 mt-2">「新規登録」ボタンから名刺を追加してください</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {cards.map((card) => (
              <div
                key={card.id}
                className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow"
              >
                <div className="mb-4 border-b pb-3">
                  <h3 className="text-xl font-bold text-gray-900">{card.name}</h3>
                  {card.position && (
                    <p className="text-sm text-gray-600 mt-1">{card.position}</p>
                  )}
                  {card.company && (
                    <p className="text-sm text-gray-700 font-medium mt-1">{card.company}</p>
                  )}
                </div>

                <div className="space-y-2 text-sm">
                  {card.phone && (
                    <div className="flex items-start">
                      <span className="text-gray-500 w-16 flex-shrink-0">📞</span>
                      <a href={`tel:${card.phone}`} className="text-blue-600 hover:underline">
                        {card.phone}
                      </a>
                    </div>
                  )}
                  {card.email && (
                    <div className="flex items-start">
                      <span className="text-gray-500 w-16 flex-shrink-0">✉️</span>
                      <a href={`mailto:${card.email}`} className="text-blue-600 hover:underline break-all">
                        {card.email}
                      </a>
                    </div>
                  )}
                  {card.website && (
                    <div className="flex items-start">
                      <span className="text-gray-500 w-16 flex-shrink-0">🌐</span>
                      <a
                        href={card.website}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-blue-600 hover:underline break-all"
                      >
                        {card.website}
                      </a>
                    </div>
                  )}
                  {card.address && (
                    <div className="flex items-start">
                      <span className="text-gray-500 w-16 flex-shrink-0">📍</span>
                      <span className="text-gray-700">{card.address}</span>
                    </div>
                  )}
                  {card.notes && (
                    <div className="flex items-start mt-3 pt-3 border-t">
                      <span className="text-gray-500 w-16 flex-shrink-0">📝</span>
                      <span className="text-gray-600 text-xs">{card.notes}</span>
                    </div>
                  )}
                </div>

                <div className="mt-4 pt-4 border-t flex gap-2">
                  <button
                    onClick={() => handleEdit(card)}
                    className="flex-1 px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-md text-sm font-medium transition-colors"
                  >
                    編集
                  </button>
                  <button
                    onClick={() => handleDelete(card.id)}
                    className="flex-1 px-4 py-2 bg-red-50 hover:bg-red-100 text-red-600 rounded-md text-sm font-medium transition-colors"
                  >
                    削除
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
