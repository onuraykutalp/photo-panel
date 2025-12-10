import React, { useState, useRef, useEffect } from 'react';
import { useTableStore } from '../../store/useTableStore';

const TableForm = () => {
  const { createTable } = useTableStore();

  const [code, setCode] = useState('');
  const [description, setDescription] = useState('');
  const [openForm, setOpenForm] = useState(false);

  const formRef = useRef<HTMLDivElement>(null);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = {
      code,
      description,
      updatedAt: new Date().toISOString(),
    };
    await createTable(data);
    setCode('');
    setDescription('');
    setOpenForm(false);
  };

  // Tıklama dışını kapatma
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (formRef.current && !formRef.current.contains(event.target as Node)) {
        setOpenForm(false);
      }
    };
    if (openForm) document.addEventListener('mousedown', handleClickOutside);
    else document.removeEventListener('mousedown', handleClickOutside);

    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [openForm]);

  return (
    <div>
      {/* Aç/Kapa Butonu */}
      <button
        onClick={() => setOpenForm(true)}
        className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition absolute right-4 top-20 z-10"
      >
        Yeni Masa Ekle
      </button>

      {/* Modal */}
      {openForm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
          {/* Arka Plan */}
          <div className="absolute inset-0 bg-black bg-opacity-50 transition-opacity"></div>

          {/* Form */}
          <div
            ref={formRef}
            className="bg-white rounded-lg shadow-xl p-6 w-full max-w-md relative z-10"
          >
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-xl font-semibold text-gray-800">Yeni Masa Oluştur</h3>
              <button
                onClick={() => setOpenForm(false)}
                className="text-gray-500 hover:text-gray-700 transition text-lg font-bold"
              >
                ×
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-gray-700 font-medium mb-1">
                  Code<span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  name="code"
                  value={code}
                  onChange={(e) => setCode(e.target.value)}
                  required
                  className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div>
                <label className="block text-gray-700 font-medium mb-1">
                  Description<span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  name="description"
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  required
                  className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition"
              >
                Oluştur
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default TableForm;
