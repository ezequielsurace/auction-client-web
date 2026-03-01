import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { routes } from '@/constants/routes';
import { Plus, Pencil, Trash2 } from 'lucide-react';
import { motion } from 'motion/react';
import { useAuth } from '@/context/AuthContext';
import { AdminHeader } from '../components/AdminHeader';
import { Modal } from '@/components/ui/Modal';
import { StatusBadge } from '@/components/ui/Badge';
import { useCollections, useCreateCollection, useUpdateCollection, useDeleteCollection } from '@/features/collections/hooks';
import type { Collection as ApiCollection, CollectionStatus } from '@/types/api';

function formatPrice(price: string): string {
  const n = parseFloat(price);
  if (Number.isNaN(n)) return price;
  return new Intl.NumberFormat('en-US', { minimumFractionDigits: 0, maximumFractionDigits: 2 }).format(n);
}

export function AdminPage() {
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const [formData, setFormData] = useState<{
    name: string;
    description: string;
    imageUrl: string;
    quantity: string;
    startingPrice: string;
    endsAt: string;
    status: CollectionStatus;
  }>({
    name: '',
    description: '',
    imageUrl: '',
    quantity: '1',
    startingPrice: '',
    endsAt: '',
    status: 'active',
  });

  /** Snapshot when edit was opened; used to build PATCH with only changed fields */
  const [editingInitial, setEditingInitial] = useState<{
    name: string;
    description: string | null;
    imageUrl: string | null;
    quantity: number;
    startingPrice: string;
    endsAt: string;
    status: CollectionStatus;
  } | null>(null);

  const { user } = useAuth();
  const { data: collections = [], isLoading } = useCollections();
  const myCollections = useMemo(
    () => collections.filter((c) => c.userId === user?.id),
    [collections, user?.id]
  );
  const createCollection = useCreateCollection();
  const updateCollection = useUpdateCollection();
  const deleteCollection = useDeleteCollection();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const qty = parseInt(formData.quantity, 10);
    if (Number.isNaN(qty) || qty < 1) return;
    if (editingId && editingInitial) {
      const desc = formData.description.trim() || null;
      const img = formData.imageUrl.trim() || null;
      const endsAtIso = new Date(formData.endsAt).toISOString();
      const input: Parameters<typeof updateCollection.mutate>[0]['input'] = {};
      if (formData.name !== editingInitial.name) input.name = formData.name;
      if (desc !== editingInitial.description) input.description = desc;
      if (img !== editingInitial.imageUrl) input.imageUrl = img;
      if (qty !== editingInitial.quantity) input.quantity = qty;
      if (formData.startingPrice !== editingInitial.startingPrice) input.startingPrice = formData.startingPrice;
      if (endsAtIso !== editingInitial.endsAt) input.endsAt = endsAtIso;
      if (formData.status !== editingInitial.status) input.status = formData.status;
      updateCollection.mutate(
        { id: editingId, input },
        { onSuccess: resetForm }
      );
    } else {
      const payload = {
        name: formData.name,
        description: formData.description.trim() || null,
        imageUrl: formData.imageUrl.trim() || null,
        quantity: qty,
        startingPrice: formData.startingPrice,
        endsAt: new Date(formData.endsAt).toISOString(),
      };
      createCollection.mutate(payload, { onSuccess: resetForm });
    }
  };

  const resetForm = () => {
    setFormData({
      name: '',
      description: '',
      imageUrl: '',
      quantity: '1',
      startingPrice: '',
      endsAt: '',
      status: 'active',
    });
    setEditingInitial(null);
    setShowForm(false);
    setEditingId(null);
  };

  const handleEdit = (c: ApiCollection) => {
    setEditingId(c.id);
    setFormData({
      name: c.name,
      description: c.description ?? '',
      imageUrl: c.imageUrl ?? '',
      quantity: String(c.quantity),
      startingPrice: c.startingPrice,
      endsAt: c.endsAt.slice(0, 16),
      status: c.status,
    });
    setEditingInitial({
      name: c.name,
      description: c.description ?? null,
      imageUrl: c.imageUrl ?? null,
      quantity: c.quantity,
      startingPrice: c.startingPrice,
      endsAt: c.endsAt,
      status: c.status,
    });
  };

  const handleDeleteClick = (id: string) => {
    setDeleteId(id);
  };

  const handleDeleteConfirm = () => {
    if (deleteId) {
      deleteCollection.mutate(deleteId, {
        onSettled: () => setDeleteId(null),
      });
    }
  };

  return (
    <div className="min-h-screen bg-[#1b1b2f]">
      <AdminHeader />

      <main className="mx-auto max-w-7xl p-6 space-y-6">
        {/* Title bar – Figma style */}
        <div className="flex items-center justify-between gap-4 flex-wrap">
          <div className="border-4 border-black bg-[#0f0f1e] p-6 shadow-[8px_8px_0_0_#000] flex-1 min-w-[200px]">
            <h2 className="text-[#ff206e] text-xl mb-2">MY COLLECTIONS</h2>
            <p className="text-[#8b8b9f] text-xs leading-relaxed">
              CREATE, EDIT, OR DELETE YOUR AUCTION COLLECTIONS
            </p>
          </div>
          {!showForm && !editingId && (
            <button
              type="button"
              onClick={() => setShowForm(true)}
              className="border-4 border-black bg-[#2ec4b6] px-6 py-6 text-black text-xs
                       shadow-[6px_6px_0_0_#000] transition-all duration-75
                       hover:bg-[#00f5d4] hover:shadow-[8px_8px_0_0_#000] hover:translate-x-[-2px] hover:translate-y-[-2px]
                       active:shadow-[2px_2px_0_0_#000] active:translate-x-[2px] active:translate-y-[2px]"
            >
              <div className="flex items-center gap-2">
                <Plus className="size-5" />
                ADD NEW
              </div>
            </button>
          )}
        </div>

        {/* Create form (top of page) */}
        {showForm && !editingId && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="border-4 border-black bg-[#0f0f1e] shadow-[8px_8px_0_0_#000]"
          >
            <div className="border-b-4 border-black bg-[#1b1b2f] p-4">
              <h3 className="text-[#00f5d4] text-base">
                {editingId ? 'EDIT COLLECTION' : 'NEW COLLECTION'}
              </h3>
            </div>
            <form onSubmit={handleSubmit} className="p-6 space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2 md:col-span-2">
                  <label className="text-white text-xs block">COLLECTION NAME</label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData((f) => ({ ...f, name: e.target.value }))}
                    placeholder="ENTER NAME"
                    className="w-full border-4 border-black bg-[#1b1b2f] px-4 py-3 text-white text-sm
                             focus:outline-none focus:border-[#00f5d4] placeholder:text-[#8b8b9f]"
                    required
                  />
                </div>
                <div className="space-y-2 md:col-span-2">
                  <label className="text-white text-xs block">DESCRIPTION</label>
                  <input
                    type="text"
                    value={formData.description}
                    onChange={(e) => setFormData((f) => ({ ...f, description: e.target.value }))}
                    placeholder="OPTIONAL"
                    className="w-full border-4 border-black bg-[#1b1b2f] px-4 py-3 text-white text-sm
                             focus:outline-none focus:border-[#00f5d4] placeholder:text-[#8b8b9f]"
                  />
                </div>
                <div className="space-y-2 md:col-span-2">
                  <label className="text-white text-xs block">IMAGE URL</label>
                  <input
                    type="url"
                    value={formData.imageUrl}
                    onChange={(e) => setFormData((f) => ({ ...f, imageUrl: e.target.value }))}
                    placeholder="HTTPS://..."
                    className="w-full border-4 border-black bg-[#1b1b2f] px-4 py-3 text-white text-sm
                             focus:outline-none focus:border-[#00f5d4] placeholder:text-[#8b8b9f]"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-white text-xs block">QUANTITY</label>
                  <input
                    type="number"
                    value={formData.quantity}
                    onChange={(e) => setFormData((f) => ({ ...f, quantity: e.target.value }))}
                    min={1}
                    className="w-full border-4 border-black bg-[#1b1b2f] px-4 py-3 text-white text-sm
                             focus:outline-none focus:border-[#00f5d4]"
                    required
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-white text-xs block">STARTING PRICE ($)</label>
                  <input
                    type="number"
                    value={formData.startingPrice}
                    onChange={(e) => setFormData((f) => ({ ...f, startingPrice: e.target.value }))}
                    min={0}
                    step="0.01"
                    className="w-full border-4 border-black bg-[#1b1b2f] px-4 py-3 text-white text-sm
                             focus:outline-none focus:border-[#00f5d4]"
                    required
                  />
                </div>
                <div className="space-y-2 md:col-span-2">
                  <label className="text-white text-xs block">ENDS AT</label>
                  <input
                    type="datetime-local"
                    value={formData.endsAt}
                    onChange={(e) => setFormData((f) => ({ ...f, endsAt: e.target.value }))}
                    className="w-full border-4 border-black bg-[#1b1b2f] px-4 py-3 text-white text-sm
                             focus:outline-none focus:border-[#00f5d4]"
                    required
                  />
                </div>
                {editingId && (
                  <div className="space-y-2 md:col-span-2">
                    <label className="text-white text-xs block">STATUS</label>
                    <select
                      value={formData.status}
                      onChange={(e) =>
                        setFormData((f) => ({ ...f, status: e.target.value as CollectionStatus }))
                      }
                      className="w-full border-4 border-black bg-[#1b1b2f] px-4 py-3 text-white text-sm
                               focus:outline-none focus:border-[#00f5d4]"
                    >
                      <option value="active">ACTIVE</option>
                      <option value="closed">CLOSED</option>
                      <option value="cancelled">CANCELLED</option>
                    </select>
                  </div>
                )}
              </div>
              <div className="flex gap-3 pt-4">
                <button
                  type="button"
                  onClick={resetForm}
                  className="flex-1 border-4 border-black bg-[#e71d36] px-6 py-3 text-white text-xs
                           shadow-[4px_4px_0_0_#000] hover:bg-[#ff206e] hover:shadow-[6px_6px_0_0_#000]
                           hover:translate-x-[-2px] hover:translate-y-[-2px] active:shadow-[2px_2px_0_0_#000]
                           active:translate-x-[2px] active:translate-y-[2px]"
                >
                  CANCEL
                </button>
                <button
                  type="submit"
                  disabled={createCollection.isPending || updateCollection.isPending}
                  className="flex-1 border-4 border-black bg-[#2ec4b6] px-6 py-3 text-black text-xs
                           shadow-[4px_4px_0_0_#000] hover:bg-[#00f5d4] hover:shadow-[6px_6px_0_0_#000]
                           hover:translate-x-[-2px] hover:translate-y-[-2px] active:shadow-[2px_2px_0_0_#000]
                           active:translate-x-[2px] active:translate-y-[2px] disabled:opacity-50"
                >
                  {editingId ? 'UPDATE' : 'CREATE'} COLLECTION
                </button>
              </div>
            </form>
          </motion.div>
        )}

        {/* Edit collection modal */}
        <Modal
          isOpen={!!editingId}
          onClose={resetForm}
          title="EDIT COLLECTION"
          showCloseButton
        >
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 gap-4">
              <div className="space-y-1">
                <label className="text-white text-xs block">COLLECTION NAME</label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData((f) => ({ ...f, name: e.target.value }))}
                  placeholder="ENTER NAME"
                  className="w-full border-4 border-black bg-[#1b1b2f] px-4 py-3 text-white text-sm
                           focus:outline-none focus:border-[#00f5d4] placeholder:text-[#8b8b9f]"
                  required
                />
              </div>
              <div className="space-y-1">
                <label className="text-white text-xs block">DESCRIPTION</label>
                <input
                  type="text"
                  value={formData.description}
                  onChange={(e) => setFormData((f) => ({ ...f, description: e.target.value }))}
                  placeholder="OPTIONAL"
                  className="w-full border-4 border-black bg-[#1b1b2f] px-4 py-3 text-white text-sm
                           focus:outline-none focus:border-[#00f5d4] placeholder:text-[#8b8b9f]"
                />
              </div>
              <div className="space-y-1">
                <label className="text-white text-xs block">IMAGE URL</label>
                <input
                  type="url"
                  value={formData.imageUrl}
                  onChange={(e) => setFormData((f) => ({ ...f, imageUrl: e.target.value }))}
                  placeholder="HTTPS://..."
                  className="w-full border-4 border-black bg-[#1b1b2f] px-4 py-3 text-white text-sm
                           focus:outline-none focus:border-[#00f5d4] placeholder:text-[#8b8b9f]"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-white text-xs block">QUANTITY</label>
                  <input
                    type="number"
                    value={formData.quantity}
                    onChange={(e) => setFormData((f) => ({ ...f, quantity: e.target.value }))}
                    min={1}
                    className="w-full border-4 border-black bg-[#1b1b2f] px-4 py-3 text-white text-sm
                             focus:outline-none focus:border-[#00f5d4]"
                    required
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-white text-xs block">STARTING PRICE ($)</label>
                  <input
                    type="number"
                    value={formData.startingPrice}
                    onChange={(e) => setFormData((f) => ({ ...f, startingPrice: e.target.value }))}
                    min={0}
                    step="0.01"
                    className="w-full border-4 border-black bg-[#1b1b2f] px-4 py-3 text-white text-sm
                             focus:outline-none focus:border-[#00f5d4]"
                    required
                  />
                </div>
              </div>
              <div className="space-y-1">
                <label className="text-white text-xs block">ENDS AT</label>
                <input
                  type="datetime-local"
                  value={formData.endsAt}
                  onChange={(e) => setFormData((f) => ({ ...f, endsAt: e.target.value }))}
                  className="w-full border-4 border-black bg-[#1b1b2f] px-4 py-3 text-white text-sm
                           focus:outline-none focus:border-[#00f5d4]"
                  required
                />
              </div>
              <div className="space-y-1">
                <label className="text-white text-xs block">STATUS</label>
                <select
                  value={formData.status}
                  onChange={(e) =>
                    setFormData((f) => ({ ...f, status: e.target.value as CollectionStatus }))
                  }
                  className="w-full border-4 border-black bg-[#1b1b2f] px-4 py-3 text-white text-sm
                           focus:outline-none focus:border-[#00f5d4]"
                >
                  <option value="active">ACTIVE</option>
                  <option value="closed">CLOSED</option>
                  <option value="cancelled">CANCELLED</option>
                </select>
              </div>
            </div>
            <div className="flex gap-3 pt-4">
              <button
                type="button"
                onClick={resetForm}
                className="flex-1 border-4 border-black bg-[#e71d36] px-6 py-3 text-white text-xs
                         shadow-[4px_4px_0_0_#000] hover:bg-[#ff206e]"
              >
                CANCEL
              </button>
              <button
                type="submit"
                disabled={updateCollection.isPending}
                className="flex-1 border-4 border-black bg-[#2ec4b6] px-6 py-3 text-black text-xs
                         shadow-[4px_4px_0_0_#000] hover:bg-[#00f5d4] disabled:opacity-50"
              >
                UPDATE COLLECTION
              </button>
            </div>
          </form>
        </Modal>

        {/* Delete collection confirmation */}
        <Modal
          isOpen={!!deleteId}
          onClose={() => setDeleteId(null)}
          title="DELETE COLLECTION?"
          showCloseButton
        >
          <p className="text-white text-sm mb-6">
            THIS CANNOT BE UNDONE. THE COLLECTION AND ITS BIDS WILL BE REMOVED.
          </p>
          <div className="flex gap-3">
            <button
              type="button"
              onClick={() => setDeleteId(null)}
              className="flex-1 border-4 border-black bg-[#8b8b9f] px-6 py-3 text-white text-xs
                       shadow-[4px_4px_0_0_#000] hover:bg-[#6b6b7f] hover:shadow-[6px_6px_0_0_#000]
                       hover:translate-x-[-2px] hover:translate-y-[-2px]"
            >
              CANCEL
            </button>
            <button
              type="button"
              onClick={handleDeleteConfirm}
              disabled={deleteCollection.isPending}
              className="flex-1 border-4 border-black bg-[#e71d36] px-6 py-3 text-white text-xs
                       shadow-[4px_4px_0_0_#000] hover:bg-[#ff206e] hover:shadow-[6px_6px_0_0_#000]
                       hover:translate-x-[-2px] hover:translate-y-[-2px] disabled:opacity-50"
            >
              {deleteCollection.isPending ? '…' : 'DELETE'}
            </button>
          </div>
        </Modal>

        {/* Collections list — only collections owned by the current user */}
        <div className="space-y-4">
          <h3 className="text-[#00f5d4] text-sm border-b-2 border-[#00f5d4] pb-2">
            MY COLLECTIONS
          </h3>
          {isLoading && (
            <p className="text-[#8b8b9f] text-xs">LOADING COLLECTIONS...</p>
          )}
          {!isLoading && myCollections.length === 0 && (
            <p className="text-[#8b8b9f] text-xs">YOU HAVE NOT CREATED ANY COLLECTIONS YET.</p>
          )}
          {!isLoading &&
            myCollections.map((c) => (
              <motion.div
                key={c.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                className="border-4 border-black bg-[#0f0f1e] shadow-[6px_6px_0_0_#000]"
              >
                <div className="flex items-center gap-4 p-4 flex-wrap">
                  <div className="size-20 border-2 border-black bg-[#2a2a3e] flex-shrink-0 overflow-hidden">
                    {c.imageUrl ? (
                      <img
                        src={c.imageUrl}
                        alt={c.name}
                        className="size-full object-cover"
                        style={{ imageRendering: 'pixelated' }}
                      />
                    ) : (
                      <div className="size-full flex items-center justify-center text-[#8b8b9f] text-[0.65rem]">
                        —
                      </div>
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <Link
                      to={routes.collectionDetail(c.id)}
                      className="text-[#00f5d4] text-sm mb-2 block hover:text-[#2ec4b6] hover:underline"
                    >
                      {c.name}
                    </Link>
                    <div className="flex flex-wrap gap-4 text-[0.65rem]">
                      <span className="text-[#8b8b9f]">QTY:</span>
                      <span className="text-white">{c.quantity}</span>
                      <span className="text-[#8b8b9f]">START:</span>
                      <span className="text-white">${formatPrice(c.startingPrice)}</span>
                      <span className="text-[#8b8b9f]">CURRENT:</span>
                      <span className="text-[#ffe66d]">${formatPrice(c.currentHighestBid ?? c.startingPrice)}</span>
                      <span className="text-[#8b8b9f]">BIDS:</span>
                      <span className="text-white">{c.bids?.length ?? c.bidCount ?? 0}</span>
                      <StatusBadge status={c.status} />
                    </div>
                  </div>
                  {c.userId === user?.id && (
                    <div className="flex gap-2 flex-shrink-0">
                      <button
                        type="button"
                        onClick={() => handleEdit(c)}
                        className="border-2 border-black bg-[#ffe66d] p-3 text-black
                                 shadow-[2px_2px_0_0_#000] hover:shadow-[4px_4px_0_0_#000]
                                 hover:translate-x-[-2px] hover:translate-y-[-2px]"
                      >
                        <Pencil className="size-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDeleteClick(c.id)}
                        className="border-2 border-black bg-[#e71d36] p-3 text-white
                                 shadow-[2px_2px_0_0_#000] hover:shadow-[4px_4px_0_0_#000]
                                 hover:translate-x-[-2px] hover:translate-y-[-2px]"
                      >
                        <Trash2 className="size-4" />
                      </button>
                    </div>
                  )}
                </div>
              </motion.div>
            ))}
        </div>
      </main>
    </div>
  );
}
