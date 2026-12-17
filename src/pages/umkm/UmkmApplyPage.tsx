import { useState, type FormEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, CheckCircle2, HandHelping } from 'lucide-react';
import { UmkmLayout } from '../../components/UmkmLayout';
import { useAuth } from '../../context/AuthContext';
import { usePortalData } from '../../context/PortalDataContext';
import { EXPORT_CHECKLIST_ITEMS } from '../../data/checklist';

export function UmkmApplyPage() {
  const navigate = useNavigate();
  const { currentUmkmId } = useAuth();
  const { umkms, products, submitFacilitationTicket } = usePortalData();

  const umkm = umkms.find((u) => u.id === currentUmkmId) || umkms[0];
  const myProducts = products.filter((p) => p.umkmId === umkm.id);

  const [targetMarket, setTargetMarket] = useState<'Nasional / Luar Kota' | 'Ekspor / Mancanegara'>(
    'Ekspor / Mancanegara'
  );
  const [selectedProductId, setSelectedProductId] = useState<string>(myProducts[0]?.id || '');
  const [notes, setNotes] = useState('');
  const [submittedCode, setSubmittedCode] = useState<string | null>(null);

  const flaggedItems = EXPORT_CHECKLIST_ITEMS.filter((item) =>
    umkm.checklist.facilitationRequestedIds.includes(item.id)
  );

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!selectedProductId) return;

    const created = submitFacilitationTicket({
      umkmId: umkm.id,
      productId: selectedProductId,
      targetMarket,
      requestedChecklistIds: umkm.checklist.facilitationRequestedIds,
      notes,
    });

    if (created) {
      setSubmittedCode(created.ticketCode);
    }
  };

  return (
    <UmkmLayout>
      <div className="mx-auto max-w-3xl space-y-6">
        <Link
          to="/umkm"
          className="inline-flex h-9 items-center gap-1.5 rounded-full border border-[#d8dcd3] bg-white px-4 text-[13px] font-bold text-[#18241f] hover:bg-[#f3f4ef]"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>Kembali ke Dashboard UMKM</span>
        </Link>

        <section className="rounded-[20px] border border-[#e4e7de] bg-white/95 p-4 sm:rounded-[32px] sm:p-8">
          <h1 className="font-display text-[19px] font-bold leading-[1.2] tracking-[-0.4px] text-[#18241f] sm:text-[28px] sm:tracking-[-1.2px]">
            Formulir Pengajuan Fasilitasi Ekspor &amp; Legalitas
          </h1>
          <p className="mt-1.5 text-[13px] leading-[1.45] text-[#38433d] sm:mt-2 sm:text-[15px]">
            Ajukan pendampingan dokumen, peningkatan standar kemasan, atau kurasi produk untuk tayang
            di Katalog B2B Kecamatan Mandiraja.
          </p>

          {submittedCode ? (
            <div className="mt-6 rounded-[16px] bg-[#dcf0e4] p-6 text-[#16422e]">
              <div className="flex items-start gap-3">
                <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0" />
                <div>
                  <h2 className="font-display text-[18px] font-bold">
                    Tiket Pengajuan Berhasil Dikirim ({submittedCode})
                  </h2>
                  <p className="mt-1 text-[14px]">
                    Pengajuan Anda berstatus <strong>Diajukan</strong> dan telah masuk ke antrean
                    Kurator Kecamatan Mandiraja.
                  </p>
                </div>
              </div>

              <div className="mt-5 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => navigate('/umkm')}
                  className="h-10 rounded-[16px] bg-[#235c45] px-4 text-[14px] font-bold text-white hover:bg-[#194734]"
                >
                  Lihat Status Tracker
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setSubmittedCode(null);
                    setNotes('');
                  }}
                  className="h-10 rounded-[16px] bg-white px-4 text-[14px] font-bold text-[#18241f] hover:bg-[#f3f4ef]"
                >
                  Buat Pengajuan Lainnya
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="mt-6 space-y-6">
              <div>
                <span className="mb-2 block text-[14px] font-semibold text-[#18241f]">
                  Target Pasar Pengajuan *
                </span>
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {(
                    ['Nasional / Luar Kota', 'Ekspor / Mancanegara'] as const
                  ).map((market) => (
                    <button
                      key={market}
                      type="button"
                      onClick={() => setTargetMarket(market)}
                      className={`rounded-[16px] p-4 text-left transition-colors ${
                        targetMarket === market
                          ? 'bg-[#172922] text-white'
                          : 'bg-[#f3f4ef] text-[#18241f] hover:bg-[#e4e7de]'
                      }`}
                    >
                      <p className="font-display text-[15px] font-bold">{market}</p>
                      <p
                        className={`mt-1 text-[12px] ${
                          targetMarket === market ? 'text-[#cfd7d1]' : 'text-[#56615b]'
                        }`}
                      >
                        {market === 'Nasional / Luar Kota'
                          ? 'Standarisasi P-IRT, NIB, dan distribusi grosir antar kota.'
                          : 'Kurasi B2B dwibahasa, kemasan kargo, dan konektivitas eksportir.'}
                      </p>
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label
                  htmlFor="apply-product"
                  className="mb-1.5 block text-[14px] font-semibold text-[#18241f]"
                >
                  Pilih Produk yang Diajukan *
                </label>
                <select
                  id="apply-product"
                  value={selectedProductId}
                  onChange={(e) => setSelectedProductId(e.target.value)}
                  className="pin-input h-11 w-full px-4 text-[15px]"
                >
                  {myProducts.map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.name.id} ({p.isPublishedGlobal ? 'Sudah Tayang' : 'Belum Tayang'})
                    </option>
                  ))}
                </select>
              </div>

              <div className="rounded-[16px] border border-[#e4e7de] bg-[#f3f4ef] p-5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <HandHelping className="h-4 w-4 text-[#235c45]" />
                    <h2 className="font-display text-[15px] font-bold text-[#18241f]">
                      Item Checklist yang Membutuhkan Fasilitasi ({flaggedItems.length})
                    </h2>
                  </div>
                  <Link
                    to="/umkm/checklist"
                    className="text-[13px] font-bold text-[#235c45] underline"
                  >
                    Ubah di Checklist
                  </Link>
                </div>

                {flaggedItems.length > 0 ? (
                  <ul className="mt-3 space-y-2">
                    {flaggedItems.map((item) => (
                      <li
                        key={item.id}
                        className="rounded-[16px] bg-white px-4 py-2.5 text-[13px] font-semibold text-[#18241f]"
                      >
                        {item.label.id}
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="mt-2 text-[13px] text-[#56615b]">
                    Tidak ada item bantuan fasilitasi yang dicentang pada checklist. Pengajuan akan
                    diproses langsung untuk kurasi publikasi Katalog B2B.
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="apply-notes"
                  className="mb-1.5 block text-[14px] font-semibold text-[#18241f]"
                >
                  Keterangan Tambahan / Kebutuhan Khusus
                </label>
                <textarea
                  id="apply-notes"
                  rows={4}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Jelaskan kendala spesifik atau kesiapan sampel fisik saat ini..."
                  className="pin-input w-full px-4 py-3 text-[15px] placeholder:text-[#7a847c]"
                />
              </div>

              <div className="flex flex-col-reverse items-stretch justify-end gap-2.5 border-t border-[#d8dcd3] pt-4 sm:flex-row sm:items-center sm:gap-3 sm:pt-5">
                <Link
                  to="/umkm"
                  className="inline-flex h-10 items-center justify-center rounded-[14px] bg-[#e4e7de] px-5 text-[13px] font-bold text-[#18241f] hover:bg-[#ced4c6] sm:rounded-[16px] sm:text-[14px]"
                >
                  Batal
                </Link>
                <button
                  type="submit"
                  className="h-10 rounded-[14px] bg-[#235c45] px-5 text-[13px] font-bold text-white transition-colors hover:bg-[#194734] sm:h-11 sm:rounded-[16px] sm:px-6 sm:text-[14px] pin-focus-ring"
                >
                  Kirim Pengajuan Fasilitasi
                </button>
              </div>
            </form>
          )}
        </section>
      </div>
    </UmkmLayout>
  );
}
