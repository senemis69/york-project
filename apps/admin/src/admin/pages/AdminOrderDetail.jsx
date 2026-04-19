import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import AdminLayout from "@/components/AdminLayout";
import pb from "@/lib/pocketbaseClient";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";

const AdminOrderDetail = () => {
  const { id } = useParams();
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);
  const [trackingNumber, setTrackingNumber] = useState("");
  const [showPrint, setShowPrint] = useState(false);

  useEffect(() => {
    fetchOrder();
  }, [id]);

  const fetchOrder = async () => {
    try {
      setLoading(true);
      const result = await pb.collection("orders").getOne(id, {
        expand: "userId"
      });

      setOrder(result);

      // ? TAMBAHAN (ISI RESI DARI DB)
      setTrackingNumber(result.trackingNumber || "");

    } catch {
      toast.error("Failed to fetch order");
    } finally {
      setLoading(false);
    }
  };

  const approvePayment = async () => {
    try {
      await pb.collection("orders").update(id, {
        status: "paid"
      });
      toast.success("Payment approved");
      fetchOrder();
    } catch {
      toast.error("Failed to update");
    }
  };

  // ? TAMBAHAN FUNCTION SIMPAN RESI
  const handleSaveTracking = async () => {
    if (!trackingNumber) {
      toast.error("Isi nomor resi dulu!");
      return;
    }

    try {
      await pb.collection("orders").update(id, {
        trackingNumber: trackingNumber,
        status: "shipped"
      });

      toast.success("Resi berhasil disimpan!");
      fetchOrder();
    } catch (err) {
      console.error(err);
      toast.error("Gagal simpan resi");
    }
  };

  if (loading) return null;
  if (!order) return null;

  return (
    <AdminLayout>
      <div className="p-4 md:p-6">

        {/* ACTION */}
        <div className="flex gap-3 mb-4 no-print">
          <Link to="/admin/orders">? Back</Link>

          <Button onClick={() => setShowPrint(true)}>
            Print
          </Button>

          {order.status === "pending" && (
            <Button onClick={approvePayment}>
              Approve Payment
            </Button>
          )}
        </div>

        {/* ? TAMBAHAN INPUT RESI */}
        <div className="flex gap-2 mb-4 no-print">
          <input
            type="text"
            placeholder="Masukkan nomor resi"
            value={trackingNumber}
            onChange={(e) => setTrackingNumber(e.target.value)}
            className="border px-3 py-2 rounded w-full"
          />

          <Button onClick={handleSaveTracking}>
            Simpan Resi
          </Button>
        </div>

        {/* ?? RESI NORMAL */}
        <Card>
          <CardContent className="p-6 space-y-6 text-sm">

            <h1 className="text-xl font-bold text-center">
              ORDER RECEIPT
            </h1>

            {/* INFO */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <p><b>Order ID:</b> {order.id}</p>
              <p><b>Status:</b> {order.status}</p>

              {/* ? TAMBAHAN TAMPILKAN RESI */}
              <p><b>Resi:</b> {order.trackingNumber || "-"}</p>

              <p><b>Total:</b> Rp {order.total?.toLocaleString("id-ID")}</p>
              <p><b>Customer:</b> {order.expand?.userId?.email || "-"}</p>

              {/* ?? FIX NAMA PENERIMA */}
              <p><b>Penerima:</b> {order.shippingAddress?.name || "-"}</p>

              <p><b>Address:</b> {order.shippingAddress?.address || "-"}</p>
              <p><b>City:</b> {order.shippingAddress?.city || "-"}</p>
              <p><b>Phone:</b> {order.shippingAddress?.phone || "-"}</p>
            </div>

            <hr />

            {/* SHIPPING */}
            <div>
              <p><b>Shipping:</b> {order.shippingMethod || "-"}</p>
              <p><b>Payment:</b> {order.paymentMethod || "-"}</p>
            </div>

            <hr />

            {/* ITEMS */}
            <div>
              <p className="font-semibold mb-2">Items:</p>

              {order.items?.map((item, i) => (
                <div key={i} className="border p-3 rounded mb-2">
                  <p className="font-semibold">{item.name}</p>
                  <p>{item.size} / {item.color}</p>
                  <p>{item.quantity}x</p>
                  <p>Rp {Number(item.price).toLocaleString("id-ID")}</p>
                </div>
              ))}
            </div>

            <hr />

            <p className="font-bold text-lg">
              Total: Rp {order.total?.toLocaleString("id-ID")}
            </p>

            {/* PAYMENT PROOF */}
            {order.payment_proof && (
              <div className="mt-4 no-print">
                <p className="font-semibold mb-2">Payment Proof:</p>
                <img
                  src={pb.files.getURL(order, order.payment_proof)}
                  alt="proof"
                  className="w-full max-w-xs rounded shadow"
                />
              </div>
            )}

          </CardContent>
        </Card>

      </div>

      {/* ?? POPUP PRINT */}
      {showPrint && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 no-print">

          <div className="bg-white p-4 rounded w-[320px]">

            <button
              onClick={() => setShowPrint(false)}
              className="mb-2 text-sm text-gray-500"
            >
              ? Close
            </button>

            {/* ?? PRINT AREA */}
            <div id="print-area" className="print-box mx-auto text-xs">

              <h2 className="text-center font-bold text-base mb-2">
                YORK STORE
              </h2>

              <p>Order: {order.id}</p>
              <p>Status: {order.status}</p>

              {/* ? TAMBAHAN RESI DI PRINT */}
              <p>Resi: {order.trackingNumber || "-"}</p>

              <hr className="my-2 border-dashed" />

              <p className="font-semibold">Penerima:</p>
              <p>{order.shippingAddress?.name || "-"}</p>
              <p>{order.shippingAddress?.phone}</p>
              <p>{order.shippingAddress?.address}</p>
              <p>{order.shippingAddress?.city}</p>

              <hr className="my-2 border-dashed" />

              <p>Shipping: {order.shippingMethod}</p>

              <hr className="my-2 border-dashed" />

              {order.items?.map((item, i) => (
                <div key={i} className="mb-2">
                  <p className="font-semibold">{item.name}</p>
                  <p>{item.size} / {item.color}</p>
                  <p>{item.quantity}x</p>
                </div>
              ))}

              <hr className="my-2 border-dashed" />

              <p className="font-bold text-sm">
                Rp {order.total?.toLocaleString("id-ID")}
              </p>

            </div>

            <button
              onClick={() => window.print()}
              className="mt-3 w-full bg-black text-white py-2"
            >
              Print Sekarang
            </button>

          </div>

        </div>
      )}

      {/* ?? PRINT STYLE */}
      <style>
        {`
        @media print {
          html, body {
            margin: 0;
            padding: 0;
            background: white;
          }

          body * {
            visibility: hidden;
          }

          #print-area, #print-area * {
            visibility: visible;
          }

          #print-area {
            position: absolute;
            top: 0;
            left: 50%;
            transform: translateX(-50%);
          }

          .print-box {
            width: 280px;
            padding: 12px;
            font-size: 12px;
            line-height: 1.4;
          }

          @page {
            size: 80mm auto;
            margin: 5mm;
          }
        }
        `}
      </style>

    </AdminLayout>
  );
};

export default AdminOrderDetail;