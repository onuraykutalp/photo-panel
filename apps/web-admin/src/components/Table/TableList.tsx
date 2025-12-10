import React, { useEffect, useState } from 'react';
import type { Table } from '../../../../../packages/types/models';
import { useTableStore } from '../../store/useTableStore';

const TableList = () => {
  const { fetchTables, tables, deleteTable, updateTable } = useTableStore();
  const [editingId, setEditingId] = useState<number | null>(null);
  const [editData, setEditData] = useState<{ code: string; description: string }>({ code: '', description: '' });

  useEffect(() => {
    fetchTables();
  }, [fetchTables]);

  const handleEdit = (table: Table) => {
    setEditingId(table.id);
    setEditData({ code: table.code ?? '', description: table.description ?? '' });
  };

  const handleCancel = () => {
    setEditingId(null);
    setEditData({ code: '', description: '' });
  };

  const handleSave = async (id: number) => {
    await updateTable(id, editData);
    setEditingId(null);
  };

  const handleDelete = (id: number) => {
    if (window.confirm('Bu masayı silmek istediğinize emin misiniz?')) {
      deleteTable(id);
    }
  };

  return (
    <div className="p-4">
      <h2 className="text-2xl font-semibold mb-4 text-gray-800">Masa Listesi</h2>

      <div className="overflow-x-auto">
        <table className="min-w-full bg-white shadow-md rounded-lg overflow-hidden">
          <thead className="bg-gray-100">
            <tr>
              <th className="py-3 px-6 text-left text-sm font-medium text-gray-700 uppercase tracking-wider">
                ID
              </th>
              <th className="py-3 px-6 text-left text-sm font-medium text-gray-700 uppercase tracking-wider">
                Masa Kodu
              </th>
              <th className="py-3 px-6 text-left text-sm font-medium text-gray-700 uppercase tracking-wider">
                Açıklama
              </th>
              <th className="py-3 px-6 text-left text-sm font-medium text-gray-700 uppercase tracking-wider">
                Kayıt Tarihi
              </th>
              <th className="py-3 px-6 text-left text-sm font-medium text-gray-700 uppercase tracking-wider">
                İşlemler
              </th>
            </tr>
          </thead>
          <tbody>
            {tables.length === 0 ? (
              <tr>
                <td colSpan={5} className="py-4 text-center text-gray-500">
                  Kayıtlı masa bulunamadı.
                </td>
              </tr>
            ) : (
              tables.map((table: Table) => (
                <tr key={table.id} className="border-b hover:bg-gray-50 transition-colors">
                  <td className="py-3 px-6 text-gray-800">{table.id}</td>
                  <td className="py-3 px-6 text-gray-800">
                    {editingId === table.id ? (
                      <input
                        type="text"
                        value={editData.code}
                        onChange={(e) => setEditData({ ...editData, code: e.target.value })}
                        className="w-full px-2 py-1 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                      />
                    ) : (
                      table.code
                    )}
                  </td>
                  <td className="py-3 px-6 text-gray-800">
                    {editingId === table.id ? (
                      <input
                        type="text"
                        value={editData.description}
                        onChange={(e) => setEditData({ ...editData, description: e.target.value })}
                        className="w-full px-2 py-1 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                      />
                    ) : (
                      table.description
                    )}
                  </td>
                  <td className="py-3 px-6 text-gray-800">{new Date(table.createdAt).toLocaleDateString()}</td>
                  <td className="py-3 px-6 flex space-x-2">
                    {editingId === table.id ? (
                      <>
                        <button
                          onClick={() => handleSave(table.id)}
                          className="bg-green-600 text-white px-3 py-1 rounded-md hover:bg-green-700 transition"
                        >
                          Kaydet
                        </button>
                        <button
                          onClick={handleCancel}
                          className="bg-gray-400 text-white px-3 py-1 rounded-md hover:bg-gray-500 transition"
                        >
                          İptal
                        </button>
                      </>
                    ) : (
                      <>
                        <button
                          onClick={() => handleEdit(table)}
                          className="text-blue-600 hover:text-blue-800 font-medium transition"
                        >
                          Düzenle
                        </button>
                        <button
                          onClick={() => handleDelete(table.id)}
                          className="text-red-600 hover:text-red-800 font-medium transition"
                        >
                          Sil
                        </button>
                      </>
                    )}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default TableList;
