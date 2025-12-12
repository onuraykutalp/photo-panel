import React, { useState, useRef, useEffect } from "react";
import type { User } from "../../../../../packages/types/models";
import { Role } from "../../../../../packages/types/models";
import { useUserStore } from "../../store/useUserStore";
import { motion, AnimatePresence } from "framer-motion";

interface UserFormProps {
  initialUser?: Partial<User>;
  onSuccess?: () => void;
}

const roleOptions = [
  { value: Role.ADMIN, label: "Admin" },
  { value: Role.PHOTOGRAPHER, label: "Fotoğrafçı" },
  { value: Role.SALESMAN, label: "Satış" },
  { value: Role.PRINTER, label: "Baskı" },
  { value: Role.CLIENT, label: "Müşteri" },
];

export const UserForm: React.FC<UserFormProps> = ({ initialUser = {}, onSuccess }) => {
  const [form, setForm] = useState({
    name: initialUser.name || "",
    username: initialUser.username || "",
    password: "",
    role: initialUser.role || Role.CLIENT,
  });

  const [openForm, setOpenForm] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);

  const handleOpenForm = () => setOpenForm(true);
  const handleCloseForm = () => setOpenForm(false);

  const isEdit = !!initialUser.id;
  const { createUser, updateUser, loading, error } = useUserStore();
  const [localError, setLocalError] = useState<string | null>(null);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLocalError(null);

    if (!form.name.trim() || !form.username.trim() || (!isEdit && !form.password)) {
      setLocalError("Tüm zorunlu alanları doldurun.");
      return;
    }

    if (isEdit) {
      const userData: any = { ...form };
      if (!form.password) delete userData.password;
      const result = await updateUser(initialUser.id as number, userData);
      if (result && onSuccess) onSuccess();
    } else {
      const result = await createUser(form as any);
      if (result && onSuccess) onSuccess();
    }
    handleCloseForm();
  };

  // Tıklama dışını kapatma
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (formRef.current && !formRef.current.contains(event.target as Node)) {
        handleCloseForm();
      }
    };
    if (openForm) {
      document.addEventListener("mousedown", handleClickOutside);
    } else {
      document.removeEventListener("mousedown", handleClickOutside);
    }
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [openForm]);

  return (
    <div className="relative">
      <div className="flex justify-center mb-6 mt-4">
        <button
          className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition"
          onClick={handleOpenForm}
        >
          Kullanıcı Ekle
        </button>
      </div>

      <AnimatePresence>
        {openForm && (
          <motion.div
            className="fixed inset-0 bg-black bg-opacity-30 flex justify-center items-start pt-20 z-50"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.form
              ref={formRef}
              onSubmit={handleSubmit}
              className="w-full max-w-md bg-white shadow-lg rounded-lg p-6 space-y-4 relative"
              initial={{ y: -30, opacity: 0, scale: 0.97 }}
              animate={{ y: 0, opacity: 1, scale: 1 }}
              exit={{ y: -30, opacity: 0, scale: 0.97 }}
              transition={{ type: "spring", damping: 25, stiffness: 350 }}
            >
              <button
                type="button"
                className="absolute top-3 right-3 text-gray-500 hover:text-gray-700"
                onClick={handleCloseForm}
              >
                ✕
              </button>

              <h3 className="text-xl font-semibold text-gray-800 mb-4">
                {isEdit ? "Kullanıcı Güncelle" : "Yeni Kullanıcı"}
              </h3>

              <div>
                <label className="block text-gray-700 font-medium mb-1">
                  Ad Soyad<span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div>
                <label className="block text-gray-700 font-medium mb-1">
                  Kullanıcı Adı<span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  name="username"
                  value={form.username}
                  onChange={handleChange}
                  required
                  autoComplete="username"
                  disabled={isEdit}
                  className="w-full px-4 py-2 border rounded-lg bg-gray-100 disabled:opacity-50 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div>
                <label className="block text-gray-700 font-medium mb-1">
                  Şifre{isEdit ? "" : "*"}
                </label>
                <input
                  type="password"
                  name="password"
                  value={form.password}
                  onChange={handleChange}
                  autoComplete="new-password"
                  placeholder={isEdit ? "Boş bırakırsan değişmez" : undefined}
                  required={!isEdit}
                  className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div>
                <label className="block text-gray-700 font-medium mb-1">
                  Rol<span className="text-red-500">*</span>
                </label>
                <select
                  name="role"
                  value={form.role}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  {roleOptions.map((option) => (
                    <option value={option.value} key={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
              </div>

              {(localError || error) && (
                <div className="text-red-500 font-medium">{localError || error}</div>
              )}

              <button
                type="submit"
                disabled={loading}
                className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50"
              >
                {loading ? "Kaydediliyor..." : isEdit ? "Güncelle" : "Oluştur"}
              </button>
            </motion.form>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
