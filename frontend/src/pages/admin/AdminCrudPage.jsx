import React, { useEffect, useState, useCallback } from "react";
import { useParams } from "react-router-dom";
import { crudConfigs } from "./crudConfig";
import { resources } from "../../services/resourceService";
import { resolveImage } from "../../services/api";
import Loader from "../../components/Loader";
import ErrorMessage from "../../components/ErrorMessage";
import ImageUploadField from "../../components/ImageUploadField";
import ConfirmDialog from "../../components/ConfirmDialog";

const emptyFormFor = (fields) => {
  const obj = {};
  fields.forEach((f) => {
    obj[f.name] = "";
  });
  return obj;
};

export default function AdminCrudPage() {
  const { slug } = useParams();
  const config = crudConfigs[slug];

  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [editingItem, setEditingItem] = useState(null);
  const [form, setForm] = useState({});
  const [files, setFiles] = useState({});
  const [saving, setSaving] = useState(false);
  const [formError, setFormError] = useState("");
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [deleting, setDeleting] = useState(false);

  const service = config ? resources[config.resource] : null;

  const load = useCallback(() => {
    if (!service) return;
    setLoading(true);
    setError("");
    service
      .getAll()
      .then(setItems)
      .catch(() => setError("Could not load data. Is the backend server running?"))
      .finally(() => setLoading(false));
  }, [service]);

  useEffect(() => {
    setShowForm(false);
    setEditingItem(null);
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [slug]);

  if (!config) {
    return <ErrorMessage message={`Unknown admin section "${slug}".`} />;
  }

  const openCreate = () => {
    setEditingItem(null);
    setForm(emptyFormFor(config.fields));
    setFiles({});
    setFormError("");
    setShowForm(true);
  };

  const openEdit = (item) => {
    setEditingItem(item);
    const initial = {};
    config.fields.forEach((f) => {
      if (f.type !== "image") initial[f.name] = item[f.name] ?? "";
    });
    setForm(initial);
    setFiles({});
    setFormError("");
    setShowForm(true);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleFileChange = (name, file) => {
    setFiles((prev) => ({ ...prev, [name]: file }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setFormError("");

    const missing = config.fields.filter(
      (f) => f.required && f.type !== "image" && !String(form[f.name] || "").trim()
    );
    if (missing.length) {
      setFormError(`Please fill in: ${missing.map((f) => f.label).join(", ")}`);
      return;
    }

    const formData = new FormData();
    config.fields.forEach((f) => {
      if (f.type === "image") {
        if (files[f.name]) formData.append(f.name, files[f.name]);
      } else {
        formData.append(f.name, form[f.name] ?? "");
      }
    });

    setSaving(true);
    try {
      if (editingItem) {
        await service.update(editingItem.id, formData);
      } else {
        await service.create(formData);
      }
      setShowForm(false);
      load();
    } catch (err) {
      setFormError(err?.response?.data?.message || "Could not save this record. Please check the fields and try again.");
    } finally {
      setSaving(false);
    }
  };

  const confirmDelete = async () => {
    if (!deleteTarget) return;
    setDeleting(true);
    try {
      await service.remove(deleteTarget.id);
      setDeleteTarget(null);
      load();
    } catch (err) {
      setError(err?.response?.data?.message || "Could not delete this record.");
    } finally {
      setDeleting(false);
    }
  };

  const imageField = config.fields.find((f) => f.type === "image");

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="font-display text-3xl text-forest-800">{config.title}</h1>
          <p className="text-sm text-forest-500">{items.length} record{items.length === 1 ? "" : "s"}</p>
        </div>
        <button onClick={openCreate} className="btn-primary">
          + Add New
        </button>
      </div>

      {loading && <Loader label="Loading records" />}
      {!loading && error && <ErrorMessage message={error} onRetry={load} />}

      {!loading && !error && (
        <div className="admin-card overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-forest-50 text-forest-700 text-left">
              <tr>
                {imageField && <th className="px-4 py-3 font-semibold">Image</th>}
                <th className="px-4 py-3 font-semibold">Details</th>
                <th className="px-4 py-3 font-semibold text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {items.length === 0 && (
                <tr>
                  <td colSpan={imageField ? 3 : 2} className="px-4 py-10 text-center text-forest-400">
                    No records yet. Click "Add New" to create the first one.
                  </td>
                </tr>
              )}
              {items.map((item) => (
                <tr key={item.id} className="border-t border-forest-100 hover:bg-forest-50/50">
                  {imageField && (
                    <td className="px-4 py-3">
                      {item[imageField.name] ? (
                        <img
                          src={resolveImage(item[imageField.name])}
                          alt=""
                          className="w-14 h-14 object-cover border border-forest-100"
                        />
                      ) : (
                        <div className="w-14 h-14 border border-dashed border-forest-200" />
                      )}
                    </td>
                  )}
                  <td className="px-4 py-3">
                    <p className="font-semibold text-forest-800">{config.itemLabel(item) || `#${item.id}`}</p>
                    {config.fields
                      .filter((f) => f.type === "textarea")
                      .slice(0, 1)
                      .map((f) => (
                        <p key={f.name} className="text-forest-500 text-xs mt-0.5 line-clamp-1 max-w-md">
                          {item[f.name]}
                        </p>
                      ))}
                  </td>
                  <td className="px-4 py-3 text-right whitespace-nowrap">
                    <button onClick={() => openEdit(item)} className="text-forest-700 hover:text-gold-600 font-medium mr-4">
                      Edit
                    </button>
                    <button onClick={() => setDeleteTarget(item)} className="text-red-600 hover:text-red-700 font-medium">
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {showForm && (
        <div className="fixed inset-0 z-50 flex items-start md:items-center justify-center bg-black/40 px-4 py-8 overflow-y-auto">
          <form onSubmit={handleSubmit} className="bg-white w-full max-w-xl p-6 md:p-8 shadow-soft my-auto">
            <div className="flex items-center justify-between mb-6">
              <h2 className="font-display text-2xl text-forest-800">
                {editingItem ? "Edit" : "Add"} {config.title}
              </h2>
              <button type="button" onClick={() => setShowForm(false)} className="text-forest-400 hover:text-forest-700">
                ✕
              </button>
            </div>

            {formError && (
              <div className="mb-4 bg-red-50 border border-red-200 text-red-700 text-sm px-4 py-3">{formError}</div>
            )}

            <div className="space-y-5 max-h-[60vh] overflow-y-auto pr-1">
              {config.fields.map((f) => {
                if (f.type === "image") {
                  return (
                    <ImageUploadField
                      key={f.name}
                      label={f.label}
                      name={f.name}
                      existingUrl={editingItem ? editingItem[f.name] : null}
                      onChange={handleFileChange}
                    />
                  );
                }
                if (f.type === "textarea") {
                  return (
                    <div key={f.name}>
                      <label className="field-label">
                        {f.label} {f.required && <span className="text-gold-600">*</span>}
                      </label>
                      <textarea
                        name={f.name}
                        value={form[f.name] || ""}
                        onChange={handleChange}
                        rows={4}
                        className="field-input"
                      />
                    </div>
                  );
                }
                return (
                  <div key={f.name}>
                    <label className="field-label">
                      {f.label} {f.required && <span className="text-gold-600">*</span>}
                    </label>
                    <input
                      type={f.type === "date" ? "date" : "text"}
                      name={f.name}
                      value={form[f.name] || ""}
                      onChange={handleChange}
                      className="field-input"
                    />
                  </div>
                );
              })}
            </div>

            <div className="flex justify-end gap-3 mt-8">
              <button type="button" onClick={() => setShowForm(false)} className="btn-outline">
                Cancel
              </button>
              <button type="submit" disabled={saving} className="btn-primary">
                {saving ? "Saving…" : "Save"}
              </button>
            </div>
          </form>
        </div>
      )}

      <ConfirmDialog
        open={!!deleteTarget}
        message={`This will permanently remove "${deleteTarget ? config.itemLabel(deleteTarget) : ""}".`}
        onConfirm={confirmDelete}
        onCancel={() => setDeleteTarget(null)}
        busy={deleting}
      />
    </div>
  );
}
