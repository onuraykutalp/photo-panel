import React, { useEffect, useState } from 'react';
import { useUserStore } from '../../store/useUserStore';
import type { Role } from '../../../../../packages/types/models';

const UserList = () => {
  const { users, fetchUsers, deleteUser } = useUserStore();
  const [loading, setLoading] = useState(true);
  const [expandedIds, setExpandedIds] = useState<Set<number>>(new Set());

  useEffect(() => {
    const loadUsers = async () => {
      setLoading(true);
      try {
        await fetchUsers();
      } catch (error) {
        console.error('Error fetching users:', error);
      } finally {
        setLoading(false);
      }
    };
    loadUsers();
  }, [fetchUsers]);

  const handleDelete = async (userId: number) => {
    if (window.confirm("Bu kullanıcıyı silmek istediğinize emin misiniz?")) {
      try {
        await deleteUser(userId);
      } catch (error) {
        console.error('Error deleting user:', error);
        alert('Kullanıcı silinirken hata oluştu');
      }
    }
  };

  const toggleExpand = (id: number) => {
    setExpandedIds(prev => {
      const newSet = new Set(prev);
      if (newSet.has(id)) {
        newSet.delete(id);
      } else {
        newSet.add(id);
      }
      return newSet;
    });
  };

  const formatDate = (date: string | Date) => {
    const d = new Date(date);
    return d.toLocaleDateString('tr-TR', { 
      day: '2-digit', 
      month: '2-digit', 
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const getRoleBadgeColor = (role: Role) => {
    const colors: Record<Role, string> = {
      ADMIN: 'bg-purple-100 text-purple-800',
      PHOTOGRAPHER: 'bg-blue-100 text-blue-800',
      SALESMAN: 'bg-green-100 text-green-800',
      PRINTER: 'bg-orange-100 text-orange-800',
      CLIENT: 'bg-gray-100 text-gray-800',
    };
    return colors[role] || 'bg-gray-100 text-gray-800';
  };

  const getRoleLabel = (role: Role) => {
    const labels: Record<Role, string> = {
      ADMIN: 'Yönetici',
      PHOTOGRAPHER: 'Fotoğrafçı',
      SALESMAN: 'Satış Elemanı',
      PRINTER: 'Yazıcı',
      CLIENT: 'Müşteri',
    };
    return labels[role] || role;
  };

  // İstatistikler
  const totalUsers = users.length;
  const roleCounts = users.reduce((acc, user) => {
    acc[user.role] = (acc[user.role] || 0) + 1;
    return acc;
  }, {} as Record<Role, number>);

  return (
    <div className="p-4 max-w-[1920px] mx-auto">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-6">
        <h1 className="text-3xl font-bold text-gray-800 mb-4 md:mb-0">Kullanıcılar</h1>
        <button
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 text-sm transition"
          onClick={() => fetchUsers()}
        >
          Yenile
        </button>
      </div>

      {/* Özet İstatistikler */}
      {!loading && users.length > 0 && (
        <div className="grid grid-cols-2 md:grid-cols-6 gap-4 mb-6">
          <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-lg p-4 border border-blue-200">
            <p className="text-xs text-blue-600 font-medium mb-1">Toplam Kullanıcı</p>
            <p className="text-2xl font-bold text-blue-700">{totalUsers}</p>
          </div>
          {Object.entries(roleCounts).map(([role, count]) => (
            <div
              key={role}
              className={`bg-gradient-to-br rounded-lg p-4 border ${
                role === 'ADMIN' ? 'from-purple-50 to-purple-100 border-purple-200' :
                role === 'PHOTOGRAPHER' ? 'from-blue-50 to-blue-100 border-blue-200' :
                role === 'SALESMAN' ? 'from-green-50 to-green-100 border-green-200' :
                role === 'PRINTER' ? 'from-orange-50 to-orange-100 border-orange-200' :
                'from-gray-50 to-gray-100 border-gray-200'
              }`}
            >
              <p className={`text-xs font-medium mb-1 ${
                role === 'ADMIN' ? 'text-purple-600' :
                role === 'PHOTOGRAPHER' ? 'text-blue-600' :
                role === 'SALESMAN' ? 'text-green-600' :
                role === 'PRINTER' ? 'text-orange-600' :
                'text-gray-600'
              }`}>
                {getRoleLabel(role as Role)}
              </p>
              <p className={`text-2xl font-bold ${
                role === 'ADMIN' ? 'text-purple-700' :
                role === 'PHOTOGRAPHER' ? 'text-blue-700' :
                role === 'SALESMAN' ? 'text-green-700' :
                role === 'PRINTER' ? 'text-orange-700' :
                'text-gray-700'
              }`}>
                {count}
              </p>
            </div>
          ))}
        </div>
      )}

      {loading ? (
        <div className="flex items-center justify-center my-12 text-gray-500 text-lg">Yükleniyor...</div>
      ) : users.length === 0 ? (
        <div className="text-gray-500 my-6 text-center py-12">
          Kullanıcı bulunamadı.
        </div>
      ) : (
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
          {/* Tablo Başlığı */}
          <div className="hidden md:grid md:grid-cols-12 gap-4 bg-gray-50 border-b border-gray-200 px-4 py-3 text-xs font-semibold text-gray-600 uppercase tracking-wider">
            <div className="col-span-1">ID</div>
            <div className="col-span-2">Ad Soyad</div>
            <div className="col-span-2">Kullanıcı Adı</div>
            <div className="col-span-2">Rol</div>
            <div className="col-span-2">Oluşturulma</div>
            <div className="col-span-3">İşlemler</div>
          </div>

          {/* Kullanıcı Listesi */}
          <div className="divide-y divide-gray-200">
            {users.map((user) => {
              const isExpanded = expandedIds.has(user.id);
              
              return (
                <div
                  key={user.id}
                  className="bg-white hover:bg-gray-50 transition-colors"
                >
                  {/* Kompakt Görünüm (Desktop) */}
                  <div className="hidden md:grid md:grid-cols-12 gap-4 px-4 py-3 items-center text-sm">
                    <div className="col-span-1 font-medium text-gray-900">
                      #{user.id}
                    </div>
                    <div className="col-span-2 text-gray-900 font-medium">
                      {user.name}
                    </div>
                    <div className="col-span-2 text-gray-600">
                      {user.username}
                    </div>
                    <div className="col-span-2">
                      <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${getRoleBadgeColor(user.role)}`}>
                        {getRoleLabel(user.role)}
                      </span>
                    </div>
                    <div className="col-span-2 text-gray-600 text-xs">
                      {formatDate(user.createdAt)}
                    </div>
                    <div className="col-span-3 flex gap-2">
                      <button
                        onClick={() => toggleExpand(user.id)}
                        className="text-xs text-blue-600 hover:text-blue-800 px-2 py-1 rounded hover:bg-blue-50"
                      >
                        {isExpanded ? '▼ Detaylar' : '▶ Detaylar'}
                      </button>
                      <button
                        onClick={() => handleDelete(user.id)}
                        className="text-xs text-red-600 hover:text-red-800 px-2 py-1 rounded hover:bg-red-50"
                      >
                        Sil
                      </button>
                    </div>
                  </div>

                  {/* Mobil Görünüm */}
                  <div className="md:hidden p-4">
                    <div className="flex justify-between items-start mb-3">
                      <div>
                        <h3 className="font-semibold text-gray-900">{user.name}</h3>
                        <p className="text-xs text-gray-500 mt-1">@{user.username}</p>
                      </div>
                      <div className="flex gap-2">
                        <button
                          onClick={() => toggleExpand(user.id)}
                          className="text-xs text-blue-600 px-2 py-1"
                        >
                          {isExpanded ? 'Gizle' : 'Detay'}
                        </button>
                        <button
                          onClick={() => handleDelete(user.id)}
                          className="text-xs text-red-600 px-2 py-1"
                        >
                          Sil
                        </button>
                      </div>
                    </div>
                    <div className="flex items-center gap-3 mb-2">
                      <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${getRoleBadgeColor(user.role)}`}>
                        {getRoleLabel(user.role)}
                      </span>
                      <span className="text-xs text-gray-500">
                        #{user.id}
                      </span>
                    </div>
                    <p className="text-xs text-gray-500">
                      Oluşturulma: {formatDate(user.createdAt)}
                    </p>
                  </div>

                  {/* Genişletilmiş Detaylar */}
                  {isExpanded && (
                    <div className="px-4 py-3 bg-gray-50 border-t border-gray-200">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                        <div>
                          <p className="text-xs font-medium text-gray-600 mb-1">Kullanıcı ID</p>
                          <p className="text-gray-900">#{user.id}</p>
                        </div>
                        <div>
                          <p className="text-xs font-medium text-gray-600 mb-1">Ad Soyad</p>
                          <p className="text-gray-900">{user.name}</p>
                        </div>
                        <div>
                          <p className="text-xs font-medium text-gray-600 mb-1">Kullanıcı Adı</p>
                          <p className="text-gray-900">@{user.username}</p>
                        </div>
                        <div>
                          <p className="text-xs font-medium text-gray-600 mb-1">Rol</p>
                          <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${getRoleBadgeColor(user.role)}`}>
                            {getRoleLabel(user.role)}
                          </span>
                        </div>
                        <div>
                          <p className="text-xs font-medium text-gray-600 mb-1">Oluşturulma Tarihi</p>
                          <p className="text-gray-900">{formatDate(user.createdAt)}</p>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};

export default UserList;
