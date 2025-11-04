"use client";
import { useState, useEffect } from "react";
import { Plus, X, Edit2, Trash2, Filter, Search } from "lucide-react";
import axios from "axios";

type Product = {
  id: number;
  name: string;
  tagline: string;
  specialization: string;
  images: string[];
  date?: string;
};

type FormDataType = {
  name: string;
  tagline: string;
  specialization: string;
  images: string[];
};

type AxiosDeleteConfig = {
  data?: unknown;
};

export function Portfolio({
  savedProducts,
  savedProduct,
}: {
  savedProducts?: Product[];
  savedProduct?: Product[];
}) {
  const initialProducts: Product[] = Array.isArray(savedProducts)
    ? savedProducts
    : Array.isArray(savedProduct)
    ? savedProduct
    : [];

  const [products, setProducts] = useState<Product[]>(initialProducts);

  useEffect(() => {
    const next = Array.isArray(savedProducts)
      ? savedProducts
      : Array.isArray(savedProduct)
      ? savedProduct
      : [];
    setProducts(next);
  }, [savedProducts, savedProduct]);

  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState("date-desc");
  const [filterSpec, setFilterSpec] = useState("all");

  const [formData, setFormData] = useState<FormDataType>({
    name: "",
    tagline: "",
    specialization: "Bridal",
    images: [],
  });

  const specializations = ["Bridal", "Indian Wear", "Western", "Fusion"];

  const handleInputChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value } as FormDataType);
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files: File[] = e.target.files ? Array.from(e.target.files) : [];
    const imageUrls = files.map((file) => URL.createObjectURL(file));
    setFormData({ ...formData, images: [...formData.images, ...imageUrls] });
  };

  const removeImage = (index: number) => {
    const newImages = formData.images.filter((_, i) => i !== index);
    setFormData({ ...formData, images: newImages });
  };

  const handleSubmit = async () => {
    if (!formData.name || !formData.tagline || formData.images.length === 0) {
      alert("Please fill in all required fields and add at least one image");
      return;
    }

    if (editingId) {
      setProducts(
        products.map((p) =>
          p.id === editingId ? { ...formData, id: editingId, date: p.date } : p
        )
      );
      setEditingId(null);
    } else {
      const newProduct = {
        ...formData,
        id: Date.now(),
        date: new Date().toISOString().split("T")[0],
      };
      setProducts([newProduct, ...products]);
      await axios.post("/api/product", {
        name: newProduct.name,
        tagline: newProduct.tagline,
        specialization: newProduct.specialization,
        images: newProduct.images,
      });
    }
    resetForm();
  };

  const resetForm = () => {
    setFormData({
      name: "",
      tagline: "",
      specialization: "Bridal",
      images: [],
    });
    setShowForm(false);
    setEditingId(null);
  };

  const handleEdit = (product: Product) => {
    setFormData({
      name: product.name,
      tagline: product.tagline,
      specialization: product.specialization,
      images: product.images,
    });
    setEditingId(product.id);
    setShowForm(true);
  };

  const handleDelete = async (id: number) => {
    console.log(id);
    if (window.confirm("Are you sure you want to delete this product?")) {
      setProducts(products.filter((p) => p.id !== id));
      const previous = products;
      try {
        const config: AxiosDeleteConfig = { data: { id } };
        await axios.delete("/api/product", config as any);
      } catch (err) {
        console.error("Failed to delete product", err);
        setProducts(previous);
        alert("Failed to delete product on server. Please try again.");
      }
    }
  };

  const getFilteredAndSortedProducts = () => {
    let filtered = products;

    if (searchQuery) {
      filtered = filtered.filter(
        (p) =>
          p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          p.tagline.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    if (filterSpec !== "all") {
      filtered = filtered.filter((p) => p.specialization === filterSpec);
    }

    const sorted = [...filtered].sort((a, b) => {
      switch (sortBy) {
        case "date-desc":
          return (
            (b.date ? new Date(b.date).getTime() : 0) -
            (a.date ? new Date(a.date).getTime() : 0)
          );
        case "date-asc":
          return (
            (a.date ? new Date(a.date).getTime() : 0) -
            (b.date ? new Date(b.date).getTime() : 0)
          );
        case "name-asc":
          return a.name.localeCompare(b.name);
        case "name-desc":
          return b.name.localeCompare(a.name);
        case "spec":
          return a.specialization.localeCompare(b.specialization);
        default:
          return 0;
      }
    });

    return sorted;
  };

  const filteredProducts = getFilteredAndSortedProducts();

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <div className="border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-3xl font-light text-black">My Portfolio</h1>
              <p className="text-gray-500 mt-1">
                Manage your design collection
              </p>
            </div>
            <button
              onClick={() => setShowForm(true)}
              className="flex items-center gap-2 bg-black text-white px-6 py-3 hover:bg-gray-800 transition-colors"
            >
              <Plus size={20} />
              Add New Product
            </button>
          </div>
        </div>
      </div>

      {/* Add/Edit Form Modal */}
      {showForm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-light text-black">
                  {editingId ? "Edit Product" : "Add New Product"}
                </h2>
                <button
                  onClick={resetForm}
                  className="text-gray-500 hover:text-black"
                >
                  <X size={24} />
                </button>
              </div>

              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-black mb-2">
                    Product Name *
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 text-gray-800 border border-gray-300 focus:border-black focus:outline-none"
                    placeholder="Enter product name"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-black mb-2">
                    Tagline *
                  </label>
                  <input
                    type="text"
                    name="tagline"
                    value={formData.tagline}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 text-gray-800 border border-gray-300 focus:border-black focus:outline-none"
                    placeholder="Enter a catchy tagline"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-black mb-2">
                    Specialization *
                  </label>
                  <select
                    name="specialization"
                    value={formData.specialization}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 text-gray-800 border border-gray-300 focus:border-black focus:outline-none"
                  >
                    {specializations.map((spec) => (
                      <option key={spec} value={spec}>
                        {spec}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-black mb-2">
                    Product Images *
                  </label>
                  <input
                    type="file"
                    accept="image/*"
                    multiple
                    onChange={handleImageUpload}
                    className="w-full px-4 py-3 text-gray-800 border border-gray-300 focus:border-black focus:outline-none"
                  />
                  {formData.images.length > 0 && (
                    <div className="grid grid-cols-3 gap-4 mt-4">
                      {formData.images.map((img, idx) => (
                        <div key={idx} className="relative group">
                          <img
                            src={img}
                            alt=""
                            className="w-full h-32 object-cover"
                          />
                          <button
                            type="button"
                            onClick={() => removeImage(idx)}
                            className="absolute top-2 right-2 bg-black text-white p-1 opacity-0 group-hover:opacity-100 transition-opacity"
                          >
                            <X size={16} />
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                <div className="flex gap-3 pt-4">
                  <button
                    onClick={handleSubmit}
                    className="flex-1 bg-black text-white py-3 hover:bg-gray-800 transition-colors"
                  >
                    {editingId ? "Update Product" : "Add Product"}
                  </button>
                  <button
                    onClick={resetForm}
                    className="flex-1 text-gray-800 border border-gray-800 py-3 hover:bg-gray-50 transition-colors"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Filters and Search */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="flex flex-col md:flex-row gap-4 items-start md:items-center justify-between">
          <div className="flex items-center gap-2 border border-gray-300 px-4 py-2 w-full md:w-96">
            <Search size={20} className="text-gray-800" />
            <input
              type="text"
              placeholder="Search products..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="flex-1 outline-none text-gray-800"
            />
          </div>

          <div className="flex flex-wrap gap-3">
            <div className="flex items-center gap-2">
              <Filter size={18} className="text-gray-500" />
              <select
                value={filterSpec}
                onChange={(e) => setFilterSpec(e.target.value)}
                className="px-4 py-2 text-gray-800 border border-gray-300 focus:border-black focus:outline-none"
              >
                <option value="all">All Specializations</option>
                {specializations.map((spec) => (
                  <option key={spec} value={spec}>
                    {spec}
                  </option>
                ))}
              </select>
            </div>

            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="px-4 py-2 text-gray-800 border border-gray-300 focus:border-black focus:outline-none"
            >
              <option value="date-desc">Newest First</option>
              <option value="date-asc">Oldest First</option>
              <option value="name-asc">Name (A-Z)</option>
              <option value="name-desc">Name (Z-A)</option>
              <option value="spec">Specialization</option>
            </select>
          </div>
        </div>
      </div>

      {/* Products Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12">
        {filteredProducts.length === 0 ? (
          <div className="text-center py-16">
            <p className="text-gray-500 text-lg">No products found</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProducts.map((product) => (
              <div key={product.id} className="group relative">
                <div className="relative overflow-hidden bg-gray-100 aspect-3/4">
                  <img
                    src={product.images[0]}
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute top-3 right-3 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button
                      onClick={() => handleEdit(product)}
                      className="bg-white p-2 hover:bg-gray-100 transition-colors"
                    >
                      <Edit2 size={18} className="text-black" />
                    </button>
                    <button
                      onClick={() => handleDelete(product.id)}
                      className="bg-white p-2 hover:bg-red-50 transition-colors"
                    >
                      <Trash2 size={18} className="text-red-600" />
                    </button>
                  </div>
                  <div className="absolute bottom-3 left-3">
                    <span className="bg-[#00b67f] text-white px-3 py-1 text-sm">
                      {product.specialization}
                    </span>
                  </div>
                </div>
                <div className="mt-4">
                  <h3 className="text-lg font-medium text-black">
                    {product.name}
                  </h3>
                  <p className="text-gray-600 text-sm mt-1">
                    {product.tagline}
                  </p>
                  <p className="text-gray-400 text-xs mt-2">
                    {product.date
                      ? new Date(product.date).toLocaleDateString("en-US", {
                          year: "numeric",
                          month: "long",
                          day: "numeric",
                        })
                      : ""}
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
