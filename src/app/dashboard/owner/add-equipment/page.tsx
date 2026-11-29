'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { api } from '../../../../services/api';
import { uploadImageToImgBB } from '../../../../utils/imgbb';
import Swal from 'sweetalert2';
import {
  PlusCircle,
  Wrench,
  Tag,
  DollarSign,
  MapPin,
  Layers,
  FileText,
  Image as ImageIcon,
  Upload,
  CheckCircle2,
} from 'lucide-react';

export default function AddEquipmentPage() {
  const router = useRouter();

  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState('Construction Equipment');
  const [location, setLocation] = useState('');
  const [rentalPrice, setRentalPrice] = useState('');
  const [rentalType, setRentalType] = useState('Daily');
  const [availableQuantity, setAvailableQuantity] = useState(1);
  const [condition, setCondition] = useState('Excellent');
  const [brand, setBrand] = useState('');
  const [model, setModel] = useState('');
  const [image, setImage] = useState('');
  const [terms, setTerms] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [uploadingImage, setUploadingImage] = useState(false);

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadingImage(true);
    try {
      const url = await uploadImageToImgBB(file);
      setImage(url);
      Swal.fire({ icon: 'success', title: 'Equipment Image Uploaded', timer: 1500, showConfirmButton: false });
    } catch (err: any) {
      Swal.fire({ icon: 'info', title: 'Upload Notice', text: err.message });
    } finally {
      setUploadingImage(false);
    }
  };

  const categories = [
    'Construction Equipment',
    'Photography Equipment',
    'Vehicles & Transportation',
    'Agriculture Equipment',
    'Electronics',
    'Event Equipment',
    'Heavy Machinery',
    'Audio & Visual',
  ];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!name || !description || !location || !rentalPrice || !image) {
      Swal.fire({
        icon: 'warning',
        title: 'Missing Fields',
        text: 'Please fill out all required equipment details and provide an image link.',
      });
      return;
    }

    setSubmitting(true);
    try {
      const payload = {
        name,
        description,
        category,
        location,
        rentalPrice: Number(rentalPrice),
        rentalType: rentalType as any,
        availableQuantity: Number(availableQuantity),
        condition: condition as any,
        brand: brand || 'Standard',
        model: model || 'Standard Series',
        image,
        terms: terms || 'Standard equipment lease terms apply.',
      };

      const res = await api.createEquipment(payload);
      if (res.success) {
        Swal.fire({
          icon: 'success',
          title: 'Equipment Submitted!',
          text: 'Your equipment listing has been submitted and is currently Pending Admin Review.',
          timer: 2500,
          showConfirmButton: false,
        });
        router.push('/dashboard/owner/my-equipment');
      } else {
        throw new Error(res.message || 'Failed to submit listing');
      }
    } catch (err: any) {
      Swal.fire({
        icon: 'error',
        title: 'Submission Error',
        text: err.message || 'Failed to create listing',
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="max-w-4xl space-y-6">
      <div>
        <span className="text-xs font-bold uppercase tracking-wider text-brand-600 dark:text-brand-400">
          Fleet Expansion
        </span>
        <h1 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white tracking-tight">
          List New Equipment For Rent
        </h1>
        <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
          Provide complete technical specifications, photos, and rental terms. Listings default to Pending status until reviewed by administrators.
        </p>
      </div>

      <div className="p-8 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm">
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Equipment Name */}
          <div>
            <label className="block text-xs font-bold uppercase text-slate-600 dark:text-slate-300 mb-1.5 flex items-center gap-1.5">
              <Wrench className="w-3.5 h-3.5 text-brand-500" />
              Equipment Name *
            </label>
            <input
              type="text"
              required
              placeholder="e.g. Caterpillar 320 Hydraulic Excavator"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white text-sm outline-none focus:ring-2 focus:ring-brand-500"
            />
          </div>

          {/* Description */}
          <div>
            <label className="block text-xs font-bold uppercase text-slate-600 dark:text-slate-300 mb-1.5 flex items-center gap-1.5">
              <FileText className="w-3.5 h-3.5 text-brand-500" />
              Full Technical Description *
            </label>
            <textarea
              required
              rows={4}
              placeholder="Detail horse-power, attachment compatibility, dimensions, fuel specs, operational capabilities..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white text-sm outline-none focus:ring-2 focus:ring-brand-500 resize-none"
            />
          </div>

          {/* Category & Location */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold uppercase text-slate-600 dark:text-slate-300 mb-1.5 flex items-center gap-1.5">
                <Tag className="w-3.5 h-3.5 text-brand-500" />
                Category (Dropdown) *
              </label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white text-sm outline-none focus:ring-2 focus:ring-brand-500"
              >
                {categories.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase text-slate-600 dark:text-slate-300 mb-1.5 flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-brand-500" />
                Location (City, State) *
              </label>
              <input
                type="text"
                required
                placeholder="e.g. Austin, TX"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white text-sm outline-none focus:ring-2 focus:ring-brand-500"
              />
            </div>
          </div>

          {/* Pricing, Rental Type, Available Quantity */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-bold uppercase text-slate-600 dark:text-slate-300 mb-1.5 flex items-center gap-1.5">
                <DollarSign className="w-3.5 h-3.5 text-brand-500" />
                Rental Price ($) *
              </label>
              <input
                type="number"
                required
                min={1}
                placeholder="650"
                value={rentalPrice}
                onChange={(e) => setRentalPrice(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white text-sm outline-none focus:ring-2 focus:ring-brand-500"
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase text-slate-600 dark:text-slate-300 mb-1.5">
                Rental Period Type *
              </label>
              <select
                value={rentalType}
                onChange={(e) => setRentalType(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white text-sm outline-none focus:ring-2 focus:ring-brand-500"
              >
                <option value="Daily">Daily</option>
                <option value="Weekly">Weekly</option>
                <option value="Monthly">Monthly</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase text-slate-600 dark:text-slate-300 mb-1.5 flex items-center gap-1.5">
                <Layers className="w-3.5 h-3.5 text-brand-500" />
                Available Quantity *
              </label>
              <input
                type="number"
                required
                min={1}
                value={availableQuantity}
                onChange={(e) => setAvailableQuantity(Math.max(1, parseInt(e.target.value) || 1))}
                className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white text-sm outline-none focus:ring-2 focus:ring-brand-500"
              />
            </div>
          </div>

          {/* Condition, Brand, Model */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-bold uppercase text-slate-600 dark:text-slate-300 mb-1.5">
                Condition
              </label>
              <select
                value={condition}
                onChange={(e) => setCondition(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white text-sm outline-none focus:ring-2 focus:ring-brand-500"
              >
                <option value="Brand New">Brand New</option>
                <option value="Like New">Like New</option>
                <option value="Excellent">Excellent</option>
                <option value="Good">Good</option>
                <option value="Fair">Fair</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase text-slate-600 dark:text-slate-300 mb-1.5">
                Brand / Manufacturer
              </label>
              <input
                type="text"
                placeholder="e.g. Caterpillar / Sony"
                value={brand}
                onChange={(e) => setBrand(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white text-sm outline-none focus:ring-2 focus:ring-brand-500"
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase text-slate-600 dark:text-slate-300 mb-1.5">
                Model Series
              </label>
              <input
                type="text"
                placeholder="e.g. CAT 320 Next Gen"
                value={model}
                onChange={(e) => setModel(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white text-sm outline-none focus:ring-2 focus:ring-brand-500"
              />
            </div>
          </div>

          {/* Equipment Image URL (Direct link or imgbb) */}
          <div>
            <label className="block text-xs font-bold uppercase text-slate-600 dark:text-slate-300 mb-1.5 flex items-center gap-1.5">
              <ImageIcon className="w-3.5 h-3.5 text-brand-500" />
              Equipment High-Resolution Image (ImgBB Upload or Direct Link) *
            </label>
            <div className="flex flex-col sm:flex-row gap-2">
              <input
                type="url"
                required
                placeholder="https://images.unsplash.com/... or https://i.ibb.co/..."
                value={image}
                onChange={(e) => setImage(e.target.value)}
                className="flex-1 px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white text-sm outline-none focus:ring-2 focus:ring-brand-500"
              />
              <label className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs font-bold text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-700 cursor-pointer transition-colors shrink-0">
                <Upload className="w-4 h-4 text-brand-500" />
                <span>{uploadingImage ? 'Uploading...' : 'Upload to ImgBB'}</span>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleImageUpload}
                  disabled={uploadingImage}
                  className="hidden"
                />
              </label>
            </div>
            {image && (
              <div className="mt-3 w-40 h-24 rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-700 bg-slate-100">
                <img src={image} alt="Preview" className="w-full h-full object-cover" />
              </div>
            )}
          </div>

          {/* Terms and Conditions */}
          <div>
            <label className="block text-xs font-bold uppercase text-slate-600 dark:text-slate-300 mb-1.5">
              Rental Terms & Operational Conditions
            </label>
            <textarea
              rows={3}
              placeholder="License requirements, security deposit, fuel policy, travel radius limits..."
              value={terms}
              onChange={(e) => setTerms(e.target.value)}
              className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white text-sm outline-none focus:ring-2 focus:ring-brand-500 resize-none"
            />
          </div>

          {/* Submit Button */}
          <div className="pt-4 flex justify-end">
            <button
              type="submit"
              disabled={submitting}
              className="inline-flex items-center gap-2 px-8 py-3.5 rounded-2xl font-bold text-white bg-gradient-to-r from-brand-600 to-amber-500 hover:from-brand-500 hover:to-amber-400 shadow-xl shadow-brand-500/25 active:scale-95 transition-all disabled:opacity-50 text-sm"
            >
              <PlusCircle className="w-4 h-4" />
              <span>{submitting ? 'Submitting Equipment...' : 'Submit Equipment For Review'}</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
