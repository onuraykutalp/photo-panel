import React, { useEffect } from 'react';
import { useUserStore } from '../../store/useUserStore';

const UserList = () => {
  const { users, fetchUsers, deleteUser } = useUserStore();

  useEffect(() => {
    fetchUsers();
  }, []);

  const handleDelete = async (userId: number) => {
    if (window.confirm("Bu kullanıcıyı silmek istediğinize emin misiniz?")) {
      await deleteUser(userId);
    }
  };

  return (
    <div className="p-4">
      <h2 className="text-2xl font-semibold mb-6">Kullanıcı Listesi</h2>

      <div className="overflow-x-auto">
        <table className="min-w-full bg-white shadow-md rounded-lg border border-gray-200">
          <thead className="bg-gray-100">
            <tr>
              <th className="py-3 px-6 text-left text-sm font-semibold text-gray-700 uppercase tracking-wider">
                Ad Soyad
              </th>
              <th className="py-3 px-6 text-left text-sm font-semibold text-gray-700 uppercase tracking-wider">
                Kullanıcı Adı
              </th>
              <th className="py-3 px-6 text-left text-sm font-semibold text-gray-700 uppercase tracking-wider">
                Rol
              </th>
              <th className="py-3 px-6 text-left text-sm font-semibold text-gray-700 uppercase tracking-wider">
                Tarih
              </th>
              <th className="py-3 px-6 text-left text-sm font-semibold text-gray-700 uppercase tracking-wider">
                İşlemler
              </th>
            </tr>
          </thead>
          <tbody>
            {users.length === 0 ? (
              <tr>
                <td colSpan={5} className="py-4 text-center text-gray-500">
                  Kullanıcı bulunamadı.
                </td>
              </tr>
            ) : (
              users.map((user, index) => (
                <tr
                  key={user.id}
                  className={`border-t transition-colors ${
                    index % 2 === 0 ? 'bg-white' : 'bg-gray-50'
                  } hover:bg-gray-100`}
                >
                  <td className="py-3 px-6 text-gray-800">{user.name}</td>
                  <td className="py-3 px-6 text-gray-800">{user.username}</td>
                  <td className="py-3 px-6 text-gray-800">{user.role}</td>
                  <td className="py-3 px-6 text-gray-800">
                    {new Date(user.createdAt).toLocaleDateString('tr-TR', {
                      day: '2-digit',
                      month: '2-digit',
                      year: 'numeric',
                    })}
                  </td>
                  <td className="py-3 px-6">
                    <button
                      onClick={() => handleDelete(user.id)}
                      className="px-3 py-1 bg-red-100 text-red-700 rounded-lg hover:bg-red-200 transition"
                    >
                      Sil
                    </button>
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

export default UserList;
