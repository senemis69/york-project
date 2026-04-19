import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import Header from '@/components/Header.jsx';
import Footer from '@/components/Footer.jsx';
import { useAuth } from '@/contexts/AuthContext.jsx';
import { toast } from 'sonner';
import pb from '@/lib/pocketbaseClient';

const CheckoutPage = () => {
  const { cart, currentUser } = useAuth();

  const cartItems = cart?.cartItems || [];

  const [loading, setLoading] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState('qris');
  const [shippingMethod, setShippingMethod] = useState('jne');

  const [showQR, setShowQR] = useState(false);
  const [lastOrder, setLastOrder] = useState(null);
  const [finalTotal, setFinalTotal] = useState(0);

  const [paymentProof, setPaymentProof] = useState(null);

  // ? ONGKIR STATE
  const [provinces, setProvinces] = useState([]);
  const [cities, setCities] = useState([]);
  const [districts, setDistricts] = useState([]);

  const [selectedProvince, setSelectedProvince] = useState("");
  const [selectedCity, setSelectedCity] = useState("");
  const [selectedDistrict, setSelectedDistrict] = useState("");

  const [shippingCost, setShippingCost] = useState(0);

  const [formData, setFormData] = useState({
    name: currentUser?.name || '',
    email: currentUser?.email || '',
    phone: '',
    address: '',
    city: '',
    state: '',
    zip: ''
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // ? FETCH PROVINCE
  useEffect(() => {
    fetch("/api/province")
      .then(res => res.json())
      .then(data => setProvinces(data));
  }, []);

  // ? FETCH CITY
  useEffect(() => {
    if (!selectedProvince) return;
    fetch(`/api/city/${selectedProvince}`)
      .then(res => res.json())
      .then(data => setCities(data));
  }, [selectedProvince]);

  // ? FETCH DISTRICT
  useEffect(() => {
    if (!selectedCity) return;
    fetch(`/api/district/${selectedCity}`)
      .then(res => res.json())
      .then(data => setDistricts(data));
  }, [selectedCity]);

  // ? FETCH ONGKIR
  useEffect(() => {
    if (!selectedDistrict) return;

    const fetchOngkir = async () => {
      try {
        const res = await fetch("/api/ongkir", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            destination: selectedDistrict,
            weight: 1000,
            courier: shippingMethod
          })
        });

        const data = await res.json();
        setShippingCost(data.cost || 0);

      } catch (err) {
        console.error("ONGKIR ERROR:", err);
      }
    };

    fetchOngkir();
  }, [selectedDistrict, shippingMethod]);

  const subtotal = cartItems.reduce((total, item) => {
    const product = item.expand?.productId || item.product;
    const price = Number(product?.price || item.price || 0);
    const qty = Number(item.quantity || 0);
    return total + price * qty;
  }, 0);

  const tax = subtotal * 0.1;

  // ? TOTAL SUDAH INCLUDE ONGKIR
  const total = subtotal + tax + shippingCost;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const orderItems = cartItems.map(item => {
        const product = item.expand?.productId || item.product;

        return {
          productId: product?.id || item.productId || "",
          name: product?.name || item.name || "Unknown Product",
          price: Number(product?.price || item.price || 0),
          quantity: item.quantity || 1,
          size: item.size || item.selectedSize || "-",
          color: item.color || item.selectedColor || "-",
          image: product?.images?.[0] || item.image || ""
        };
      });

      const order = await pb.collection('orders').create({
        userId: currentUser.id,
        items: orderItems,
        subtotal,
        tax,
        total,
        shippingCost, // ? BONUS SIMPAN ONGKIR
        status: 'pending',
        shippingAddress: formData,
        paymentMethod,
        shippingMethod
      });

      setLastOrder(order);
      setFinalTotal(total);
      setShowQR(true);

      toast.success(`Order dibuat! ID: ${order.id}`);

    } catch (error) {
      console.error(error);
      toast.error('Gagal order');
    } finally {
      setLoading(false);
    }
  };

  const handleUploadProof = async () => {
    if (!paymentProof) {
      toast.error("Upload bukti dulu bro");
      return;
    }

    try {
      const form = new FormData();
      form.append("payment_proof", paymentProof, paymentProof.name);

      await pb.collection("orders").update(lastOrder.id, form);

      const message = `
Halo admin YORK

Saya sudah bayar

ID: ${lastOrder.id}
Nama: ${formData.name}

Total: Rp ${finalTotal.toLocaleString()}
`;

      await cart.clearCart();

      window.open(`https://wa.me/62858140201068?text=${encodeURIComponent(message)}`);

      toast.success("Bukti terkirim!");
      setShowQR(false);

    } catch (err) {
      console.error(err);
      toast.error("Gagal upload bukti");
    }
  };

  return (
    <>
      <Helmet>
        <title>Checkout - YORK</title>
      </Helmet>

      <div className="min-h-screen bg-background">
        <Header />

        <div className="max-w-7xl mx-auto px-4 py-20">
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <h1 className="text-4xl font-bold mb-8">Checkout</h1>

            <form onSubmit={handleSubmit}>
              <div className="grid lg:grid-cols-3 gap-8">

                <div className="lg:col-span-2 space-y-6">

                  <Card>
                    <CardHeader>
                      <CardTitle>Shipping information</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <Input name="name" value={formData.name} onChange={handleChange} placeholder="Nama" required />
                      <Input name="email" value={formData.email} onChange={handleChange} placeholder="Email" required />
                      <Input name="phone" value={formData.phone} onChange={handleChange} placeholder="No HP" required />
                      <Input name="address" value={formData.address} onChange={handleChange} placeholder="Alamat" required />

                      {/* ? DROPDOWN ONGKIR */}
                      <div className="grid grid-cols-3 gap-4">
                        <select onChange={(e) => setSelectedProvince(e.target.value)} className="border p-2">
                          <option>Pilih Provinsi</option>
                          {provinces.map(p => (
                            <option key={p.id} value={p.id}>{p.name}</option>
                          ))}
                        </select>

                        <select onChange={(e) => setSelectedCity(e.target.value)} className="border p-2">
                          <option>Pilih Kota</option>
                          {cities.map(c => (
                            <option key={c.id} value={c.id}>{c.name}</option>
                          ))}
                        </select>

                        <select onChange={(e) => setSelectedDistrict(e.target.value)} className="border p-2">
                          <option>Pilih Kecamatan</option>
                          {districts.map(d => (
                            <option key={d.id} value={d.id}>{d.name}</option>
                          ))}
                        </select>
                      </div>

                      <div className="grid grid-cols-3 gap-4">
                        <Input name="city" value={formData.city} onChange={handleChange} placeholder="Kota" required />
                        <Input name="state" value={formData.state} onChange={handleChange} placeholder="Provinsi" required />
                        <Input name="zip" value={formData.zip} onChange={handleChange} placeholder="Kode Pos" required />
                      </div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle>Pengiriman</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <RadioGroup value={shippingMethod} onValueChange={setShippingMethod}>
                        <div className="p-3 border rounded"><RadioGroupItem value="jne" /> JNE</div>
                        <div className="p-3 border rounded"><RadioGroupItem value="jnt" /> J&T</div>
                        <div className="p-3 border rounded"><RadioGroupItem value="sicepat" /> SiCepat</div>
                      </RadioGroup>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle>Pembayaran</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <RadioGroup value={paymentMethod} onValueChange={setPaymentMethod}>
                        <div className="p-3 border rounded"><RadioGroupItem value="qris" /> QRIS</div>
                        <div className="p-3 border rounded"><RadioGroupItem value="cod" /> COD</div>
                      </RadioGroup>
                    </CardContent>
                  </Card>

                </div>

                <div>
                  <Card className="sticky top-24">
                    <CardHeader>
                      <CardTitle>Summary</CardTitle>
                    </CardHeader>
                    <CardContent>

                      {cartItems.map(item => {
                        const product = item.expand?.productId || item.product;
                        const price = Number(product?.price || item.price || 0);
                        const qty = Number(item.quantity || 0);

                        return (
                          <div key={item.id} className="flex justify-between">
                            <span>{product?.name}</span>
                            <span>Rp {(price * qty).toLocaleString()}</span>
                          </div>
                        );
                      })}

                      {/* ? ONGKIR */}
                      <div className="flex justify-between mt-2">
                        <span>Ongkir</span>
                        <span>Rp {shippingCost.toLocaleString()}</span>
                      </div>

                      <div className="mt-4 border-t pt-4">
                        <div className="flex justify-between font-bold">
                          <span>Total</span>
                          <span>Rp {total.toLocaleString()}</span>
                        </div>

                        <p className="text-xs text-gray-500 mt-2">
                          *Ongkir dihitung otomatis
                        </p>
                      </div>

                      <Button type="submit" className="w-full mt-4">
                        {loading ? 'Processing...' : 'Order Sekarang'}
                      </Button>

                    </CardContent>
                  </Card>
                </div>

              </div>
            </form>
          </motion.div>
        </div>

        <Footer />

        {showQR && paymentMethod === 'qris' && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">

            <div className="bg-white p-6 rounded-lg w-[350px] text-center relative">

              <button
                onClick={() => setShowQR(false)}
                className="absolute top-2 right-3 text-gray-500 text-lg"
              >
                ?
              </button>

              <h2 className="font-bold mb-2">Scan QR untuk bayar</h2>

              <img src="/qris.png" className="w-60 mx-auto" />

              <p className="mt-3 font-bold">
                Total: Rp {finalTotal.toLocaleString()}
              </p>

              <p className="text-xs mt-1">
                ID Order: {lastOrder?.id}
              </p>

              <Input
                type="file"
                className="mt-4"
                onChange={(e) => setPaymentProof(e.target.files[0])}
              />

              <button
                className="mt-4 w-full bg-black text-white py-2"
                onClick={handleUploadProof}
              >
                Saya sudah bayar
              </button>

            </div>

          </div>
        )}

      </div>
    </>
  );
};

export default CheckoutPage;