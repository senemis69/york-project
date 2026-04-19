import React, { useState, useEffect, useMemo } from 'react';
import { Helmet } from 'react-helmet';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, Plus, Edit, Trash2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Checkbox } from '@/components/ui/checkbox';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { useAdmin } from '@/hooks/useAdmin';
import { toast } from 'sonner';
import pb from '@/lib/pocketbaseClient';
import AdminLayout from "@/components/AdminLayout";


const AdminProductsPage = () => {
  const { createProduct, updateProduct, deleteProduct } = useAdmin();
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);

  const [formData, setFormData] = useState({
    name: '',
    description: '',
    price: '',
    category: '',
    sizes: 'M',
    colors: [],
    stock: '',
    featured: false,
    images: []
  });

  const colorOptions = ['Black', 'White', 'Navy', 'Red', 'Gray', 'Olive', 'Beige'];

  useEffect(() => {
    fetchProducts();
    fetchCategories();
  }, []);

  const fetchProducts = async () => {
    try {
      const results = await pb.collection('products').getFullList({
        expand: 'category',
        sort: '-created',
        $autoCancel: false
      });
      setProducts(results);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching products:', error);
      setLoading(false);
    }
  };

  const fetchCategories = async () => {
    try {
      const results = await pb.collection('categories').getFullList({ $autoCancel: false });
      setCategories(results);
    } catch (error) {
      console.error('Error fetching categories:', error);
    }
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({
      ...formData,
      [name]: type === 'checkbox' ? checked : value
    });
  };

  const handleColorToggle = (color) => {
    setFormData({
      ...formData,
      colors: formData.colors.includes(color)
        ? formData.colors.filter(c => c !== color)
        : [...formData.colors, color]
    });
  };

  const handleFileChange = (e) => {
    setFormData({
      ...formData,
      images: Array.from(e.target.files)
    });
  };

const handleSubmit = async (e) => {
  e.preventDefault();

  try {
    const form = new FormData();

    Object.keys(formData).forEach((key) => {
      if (key === "images") {
        formData.images.forEach((file) => {
          form.append("images", file);
        });
      } else if (key === "colors") {
        formData.colors.forEach((color) => {
          form.append("colors", color); // tetap ada
        });
      } else {
        form.append(key, formData[key]);
      }
    });

    // =========================
    // ?? FIX TAMBAHAN (TANPA HAPUS)
    // =========================

    // fix number
    form.set("price", parseInt(formData.price) || 0);
    form.set("stock", parseInt(formData.stock) || 0);

    // ? FIX MULTI SELECT
    form.delete("colors");
    form.delete("sizes");

    formData.colors.forEach((color) => {
      form.append("colors", color);
    });

    form.append("sizes", formData.sizes);

    // ?? FIX ISACTIVE (INI YANG LU BUTUH)
    form.set("isActive", true);

    // =========================

    if (!formData.category) {
      throw new Error("Category wajib dipilih");
    }

    if (!formData.colors.length) {
      form.append("colors", "Default");
    }

    console.log("FORM DATA:");
    for (let pair of form.entries()) {
      console.log(pair[0], pair[1]);
    }

    if (editingProduct) {
      await updateProduct(editingProduct.id, form);
      toast.success('Product updated successfully');
    } else {
      await createProduct(form);
      toast.success('Product created successfully');
    }

    setDialogOpen(false);
    resetForm();
    fetchProducts();

  } catch (error) {
    console.error("FULL ERROR:", error);
    console.error("DATA:", error?.data);
    toast.error(error.message || 'Failed to save product');
  }
};
const handleEdit = (product) => {
    setEditingProduct(product);
    setFormData({
      name: product.name,
      description: product.description || '',
      price: product.price?.toString() || '',
      category: product.category || '',
      sizes: product.sizes || 'M',
      colors: product.colors || [],
      stock: product.stock?.toString() || '',
      featured: product.featured || false,
      images: []
    });
    setDialogOpen(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm('Delete this product?')) {
      try {
        await deleteProduct(id);
        toast.success('Product deleted');
        fetchProducts();
      } catch {
        toast.error('Failed to delete');
      }
    }
  };

  const resetForm = () => {
    setEditingProduct(null);
    setFormData({
      name: '',
      description: '',
      price: '',
      category: '',
      sizes: 'M',
      colors: [],
      stock: '',
      featured: false,
      images: []
    });
  };

  return (
    <AdminLayout>
      <Helmet>
        <title>Manage products - Admin panel</title>
      </Helmet>

      <div className="p-4 md:p-6">

        <Link to="/admin" className="inline-flex items-center text-sm mb-6 text-gray-500 hover:text-black">
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back
        </Link>

        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>

          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6">
            <h1 className="text-2xl md:text-3xl font-bold">Products</h1>

            <Dialog open={dialogOpen} onOpenChange={(open) => {
              setDialogOpen(open);
              if (!open) resetForm();
            }}>
              <DialogTrigger asChild>
                <Button>
                  <Plus className="w-4 h-4 mr-2" />
                  Add product
                </Button>
              </DialogTrigger>

              <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
                <DialogHeader>
                  <DialogTitle>
                    {editingProduct ? 'Edit product' : 'Add product'}
                  </DialogTitle>
                </DialogHeader>

                <form onSubmit={handleSubmit} className="space-y-4">

                  <div>
                    <Label>Name</Label>
                    <Input name="name" value={formData.name} onChange={handleChange} required />
                  </div>

                  <div>
                    <Label>Description</Label>
                    <Textarea name="description" value={formData.description} onChange={handleChange} rows={3} />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <Label>Price</Label>
                      <Input name="price" type="number" value={formData.price} onChange={handleChange} required />
                    </div>
                    <div>
                      <Label>Stock</Label>
                      <Input name="stock" type="number" value={formData.stock} onChange={handleChange} required />
                    </div>
                  </div>

                  <div>
                    <Label>Category</Label>
                    <Select value={formData.category} onValueChange={(v) => setFormData({ ...formData, category: v })}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select category" />
                      </SelectTrigger>
                      <SelectContent>
                        {categories.map((cat) => (
                          <SelectItem key={cat.id} value={cat.id}>
                            {cat.name}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <Label>Size</Label>
                    <Select value={formData.sizes} onValueChange={(v) => setFormData({ ...formData, sizes: v })}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {['XS','S','M','L','XL','XXL'].map((s) => (
                          <SelectItem key={s} value={s}>{s}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <Label>Colors</Label>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-2 mt-2">
                      {colorOptions.map((color) => (
                        <div key={color} className="flex items-center gap-2">
                          <Checkbox
                            checked={formData.colors.includes(color)}
                            onCheckedChange={() => handleColorToggle(color)}
                          />
                          <span className="text-sm">{color}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div>
                    <Label>Images</Label>
                    <Input type="file" multiple accept="image/*" onChange={handleFileChange} />
                  </div>

                  <div className="flex items-center gap-2">
                    <Checkbox
                      checked={formData.featured}
                      onCheckedChange={(checked) => setFormData({ ...formData, featured: checked })}
                    />
                    <span className="text-sm">Featured</span>
                  </div>

                  <Button type="submit" className="w-full">
                    {editingProduct ? 'Update product' : 'Create product'}
                  </Button>

                </form>
              </DialogContent>
            </Dialog>
          </div>

          {loading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {[...Array(6)].map((_, i) => (
                <div key={i} className="h-56 bg-gray-200 rounded animate-pulse"></div>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">

              {products.map((product) => {
                const imageUrl = product.images?.[0]
                  ? pb.files.getURL(product, product.images[0], { thumb: '300x300' })
                  : 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=300';

                return (
                  <Card key={product.id}>
                    <CardContent className="p-4">

                      <img
                        src={imageUrl}
                        alt={product.name}
                        className="w-full h-40 md:h-48 object-cover rounded mb-3"
                      />

                      <h3 className="font-semibold text-sm md:text-lg mb-1 truncate">
                        {product.name}
                      </h3>

                      <p className="text-xs md:text-sm text-gray-500 mb-2 line-clamp-2">
                        {product.description}
                      </p>

                      <div className="flex justify-between items-center mb-3">
                        <span className="font-bold text-sm md:text-base">
                          Rp {product.price?.toLocaleString("id-ID")}
                        </span>
                        <span className="text-xs md:text-sm text-gray-500">
                          Stock: {product.stock}
                        </span>
                      </div>

                      <div className="flex gap-2">
                        <Button size="sm" variant="outline" onClick={() => handleEdit(product)} className="flex-1">
                          <Edit className="w-4 h-4 mr-1" />
                          Edit
                        </Button>

                        <Button size="sm" variant="outline" onClick={() => handleDelete(product.id)} className="flex-1 text-red-500">
                          <Trash2 className="w-4 h-4 mr-1" />
                          Delete
                        </Button>
                      </div>

                    </CardContent>
                  </Card>
                );
              })}

            </div>
          )}

        </motion.div>
      </div>
    </AdminLayout>
  );
};

export default AdminProductsPage;