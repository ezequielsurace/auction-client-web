import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Logo } from '@/components/Logo';
import { routes } from '@/constants/routes';
import { PixelInput } from '@/components/ui/PixelInput';
import { useCreateCollection } from '../hooks';

export function CreateCollectionPage() {
  const navigate = useNavigate();
  const createMutation = useCreateCollection();
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [imageUrl, setImageUrl] = useState('');
  const [quantity, setQuantity] = useState('');
  const [startingPrice, setStartingPrice] = useState('');
  const [endsAt, setEndsAt] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const qty = parseInt(quantity, 10);
    if (Number.isNaN(qty) || qty < 1) return;
    createMutation.mutate(
      {
        name,
        description: description.trim() || null,
        imageUrl: imageUrl.trim() || null,
        quantity: qty,
        startingPrice,
        endsAt: new Date(endsAt).toISOString(),
      },
      {
        onSuccess: (data) => {
          navigate(routes.collectionDetail(data.id));
        },
      }
    );
  };

  const qtyNum = parseInt(quantity, 10);
  const validQty = !Number.isNaN(qtyNum) && qtyNum >= 1;
  const validEndsAt = endsAt && !Number.isNaN(new Date(endsAt).getTime());
  const canSubmit =
    !createMutation.isPending &&
    !!name.trim() &&
    validQty &&
    !!startingPrice.trim() &&
    validEndsAt;

  return (
    <div className="min-h-screen bg-[#1b1b2f]">
      <header className="border-b-4 border-black bg-[#0f0f1e] p-4">
        <div className="mx-auto max-w-7xl flex items-center justify-between">
          <Logo to={routes.home} />
          <Link to={routes.home}>
            <button
              type="button"
              className="border-4 border-black bg-[#2a2a3e] px-4 py-2 text-white text-xs
                       shadow-[4px_4px_0_0_#000] hover:bg-[#3a3a4e] hover:shadow-[6px_6px_0_0_#000]
                       hover:translate-x-[-2px] hover:translate-y-[-2px]"
            >
              ← BACK
            </button>
          </Link>
        </div>
      </header>

      <main className="mx-auto max-w-lg p-6">
        <div className="border-4 border-black bg-[#0f0f1e] p-6 shadow-[8px_8px_0_0_#000]">
          <h2 className="text-[#00f5d4] text-sm mb-4 border-b-2 border-[#00f5d4] pb-2">
            NEW COLLECTION
          </h2>
          <form onSubmit={handleSubmit} className="space-y-4">
            <PixelInput
              label="Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              placeholder="Collection name"
            />
            <PixelInput
              label="Description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Optional description"
            />
            <PixelInput
              label="Image URL"
              type="url"
              value={imageUrl}
              onChange={(e) => setImageUrl(e.target.value)}
              placeholder="https://..."
            />
            <PixelInput
              label="Quantity"
              type="number"
              min="1"
              value={quantity}
              onChange={(e) => setQuantity(e.target.value)}
              required
              error={quantity && !validQty ? 'Must be at least 1' : undefined}
            />
            <PixelInput
              label="Starting price ($)"
              type="number"
              min="0"
              step="0.01"
              value={startingPrice}
              onChange={(e) => setStartingPrice(e.target.value)}
              required
              placeholder="0.00"
            />
            <PixelInput
              label="Ends at"
              type="datetime-local"
              value={endsAt}
              onChange={(e) => setEndsAt(e.target.value)}
              required
              error={endsAt && !validEndsAt ? 'Invalid date' : undefined}
            />
            <div className="flex gap-3 pt-2">
              <button
                type="submit"
                disabled={!canSubmit}
                className="border-4 border-black bg-[#00f5d4] px-6 py-2 text-black text-xs
                         shadow-[4px_4px_0_0_#000] transition-all duration-75
                         hover:bg-[#2ec4b6] hover:shadow-[6px_6px_0_0_#000] hover:translate-x-[-2px] hover:translate-y-[-2px]
                         active:shadow-[2px_2px_0_0_#000] active:translate-x-[2px] active:translate-y-[2px]
                         disabled:opacity-50 disabled:pointer-events-none disabled:translate-none"
              >
                {createMutation.isPending ? 'CREATING...' : 'CREATE'}
              </button>
              <Link to={routes.home}>
                <button
                  type="button"
                  className="border-4 border-black bg-[#2a2a3e] px-6 py-2 text-white text-xs
                           shadow-[4px_4px_0_0_#000] hover:bg-[#3a3a4e] hover:shadow-[6px_6px_0_0_#000]
                           hover:translate-x-[-2px] hover:translate-y-[-2px]"
                >
                  CANCEL
                </button>
              </Link>
            </div>
          </form>
        </div>
      </main>
    </div>
  );
}
