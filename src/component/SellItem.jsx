
import React, { useState } from 'react';
import { Camera } from 'lucide-react';
import api from '../backend/api.js';

const SellItemSection = () => {
  const [images, setImages] = useState([null, null, null, null]);

  const [formData, setFormData] = useState({
    title: '',
    category: 'Textbooks & Study Materials',
    price: '',
    description: ''
  });

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');

  // Handle form input changes
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value
    }));
  };

  // Handle image selection and preview
  const handleImageChange = (e, index) => {
    const file = e.target.files[0];

    if (!file) return;

    // Validate image type
    if (!file.type.startsWith('image/')) {
      setMessage('Please select a valid image.');
      e.target.value = '';
      return;
    }

    // Validate image size (5 MB)
    if (file.size > 5 * 1024 * 1024) {
      setMessage('Each image must be smaller than 5 MB.');
      e.target.value = '';
      return;
    }

    setMessage('');

    const preview = URL.createObjectURL(file);

    setImages((prev) => {
      const updatedImages = [...prev];

      // Remove previous preview URL
      if (updatedImages[index]) {
        URL.revokeObjectURL(updatedImages[index].preview);
      }

      updatedImages[index] = {
        file,
        preview
      };

      return updatedImages;
    });

    // Allow selecting the same file again
    e.target.value = '';
  };

  // Reset image previews and files
  const resetImages = () => {
    images.forEach((image) => {
      if (image) {
        URL.revokeObjectURL(image.preview);
      }
    });

    setImages([null, null, null, null]);
  };

  // Submit product to backend
  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage('');

    if (
      !formData.title.trim() ||
      !formData.description.trim() ||
      formData.price === '' ||
      !Number.isFinite(Number(formData.price)) ||
      Number(formData.price) < 0
    ) {
      setMessage('Please enter valid product details.');
      return;
    }

    try {
      setLoading(true);

      // Create FormData
      const productData = new FormData();

      productData.append('title', formData.title);
      productData.append('category', formData.category);
      productData.append('price', Number(formData.price));
      productData.append('description', formData.description);

      // Add selected images
      images.forEach((image) => {
        if (image) {
          productData.append('images', image.file);
        }
      });

      // Send product and images to backend
      const response = await api.post('/products', productData);

      setMessage(
        response.data.message || 'Product posted successfully!'
      );

      // Reset form after successful submission
      setFormData({
        title: '',
        category: 'Textbooks & Study Materials',
        price: '',
        description: ''
      });

      resetImages();

    } catch (error) {
      console.error('Product submission error:', error);

      setMessage(
        error.response?.data?.message ||
        error.response?.data?.error ||
        'Failed to post product. Please try again.'
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="py-20 bg-gradient-to-br from-orange-50 to-red-50">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Want to <span className="bg-gradient-to-r from-orange-600 to-red-600 bg-clip-text text-transparent">Sell Something?</span>
          </h2>
          <p className="text-xl text-gray-600">
            List your items quickly and reach thousands of students looking for affordable second-hand goods.
          </p>
        </div>

        {/* Sell Form */}
        <div className="bg-white rounded-2xl shadow-lg p-8">
          <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">
            Post Your Item
          </h3>

          <form className="space-y-4" onSubmit={handleSubmit}>

            {/* Image Uploads */}
            <div>
              <label className="block text-gray-700 font-medium mb-2">
                Upload Images (up to 4)
              </label>

              <div className="flex gap-4">
                {images.map((img, idx) => (
                  <label
                    key={idx}
                    className="w-20 h-20 border-2 border-dashed border-gray-300 rounded-lg flex items-center justify-center cursor-pointer overflow-hidden bg-white"
                  >
                    {img ? (
                      <img
                        src={img.preview}
                        alt={`upload-${idx}`}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <Camera className="w-6 h-6 text-gray-400" />
                    )}

                    <input
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={(e) => handleImageChange(e, idx)}
                    />
                  </label>
                ))}
              </div>

              <p className="text-xs text-gray-500 mt-2">
                Maximum 4 images, 5 MB per image.
              </p>
            </div>

            {/* Item Name */}
            <div>
              <label className="block text-gray-700 font-medium mb-1">
                Item Name
              </label>

              <input
                type="text"
                name="title"
                value={formData.title}
                onChange={handleChange}
                placeholder="Enter item name"
                required
                className="w-full border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-orange-400"
              />
            </div>

            {/* Category */}
            <div>
              <label className="block text-gray-700 font-medium mb-1">
                Category
              </label>

              <select
                name="category"
                value={formData.category}
                onChange={handleChange}
                className="w-full border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-orange-400"
              >
                <option>Textbooks & Study Materials</option>
                <option>Electronics & Tech</option>
                <option>Furniture & Decor</option>
                <option>Gaming & Entertainment</option>
                <option>Sports & Fitness</option>
                <option>Photography & Art</option>
                <option>Musical Instruments</option>
                <option>Professional & Career</option>
                <option>Health & Beauty</option>
              </select>
            </div>

            {/* Price */}
            <div>
              <label className="block text-gray-700 font-medium mb-1">
                Price (₹)
              </label>

              <input
                type="number"
                name="price"
                value={formData.price}
                onChange={handleChange}
                placeholder="Enter price"
                min="0"
                step="0.01"
                required
                className="w-full border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-orange-400"
              />
            </div>

            {/* Description */}
            <div>
              <label className="block text-gray-700 font-medium mb-1">
                Description
              </label>

              <textarea
                name="description"
                value={formData.description}
                onChange={handleChange}
                placeholder="Write a short description..."
                required
                className="w-full border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-orange-400 resize-none h-24"
              />
            </div>

            {/* Success / Error Message */}
            {message && (
              <p className="text-center text-sm font-medium text-orange-600">
                {message}
              </p>
            )}

            {/* Submit Button */}
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-gradient-to-r from-orange-500 to-red-500 text-white font-semibold py-3 rounded-xl hover:from-red-500 hover:to-orange-500 transition-all disabled:opacity-60"
            >
              {loading ? 'Posting...' : 'Post Item'}
            </button>

          </form>
        </div>
      </div>
    </section>
  );
};

export default SellItemSection;
