import React from 'react';
import { useForm, useFieldArray } from 'react-hook-form';
import { axiosInstance } from '../config/axiosInstance';
import { toast } from 'react-toastify';


const defaultUserId = '69415c12755430957f8f7576';

export default function CreateProduct() {
  const {
    register,
    control,
    handleSubmit,
    reset,
    formState: { isSubmitting },
  } = useForm({
    defaultValues: {
      productName: '',
      description: '',
      currency: 'INR',
      amount: '',
      category: 'KIDS',
      sizes: ['L'],
      colors: [''],
      images: [''],
      user_id: defaultUserId,
    },
  });

  const {
    fields: sizeFields,
    append: appendSize,
  } = useFieldArray({
    control,
    name: 'sizes',
  });

  const {
    fields: colorFields,
    append: appendColor,
  } = useFieldArray({
    control,
    name: 'colors',
  });

  const {
    fields: imageFields,
    append: appendImage,
  } = useFieldArray({
    control,
    name: 'images',
  });

  const onSubmit = async (data) => {
    
    try {
      let res = await axiosInstance.post("products/create", data, {
        withCredentials: true,
      })
      if(res){
        toast.success("Product Created Successfully");
        console.log(res);
        reset();
      }
    } catch (err) {
      console.error(err);
      toast.error('Error in creating product');
      alert('Error: ' + (err.response?.data?.message || err.message));
    }
  };

  return (
    <div className="max-w-2xl mx-auto mt-10 bg-white shadow-lg rounded-lg p-8">
      <h1 className="text-2xl font-bold mb-6 text-center">Create Product</h1>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        {/* Product name */}
        <div>
          <label className="block text-sm font-medium mb-1">Product Name</label>
          <input
            type="text"
            {...register('productName', { required: true })}
            className="w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 outline-none"
          />
        </div>

        {/* Description */}
        <div>
          <label className="block text-sm font-medium mb-1">Description</label>
          <textarea
            rows={3}
            {...register('description', { required: true })}
            className="w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 outline-none"
          />
        </div>

        {/* Price */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium mb-1">Amount</label>
            <input
              type="number"
              step="0.01"
              {...register('amount', { required: true })}
              className="w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 outline-none"
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Currency</label>
            <select
              {...register('currency')}
              className="w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 outline-none"
            >
              <option value="INR">INR</option>
              <option value="USD">USD</option>
            </select>
          </div>
        </div>

        {/* Category */}
        <div>
          <label className="block text-sm font-medium mb-1">Category</label>
          <select
            {...register('category')}
            className="w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 outline-none"
          >
            <option value="MENS">MENS</option>
            <option value="WOMENS">WOMENS</option>
            <option value="KIDS">KIDS</option>
          </select>
        </div>

        {/* Sizes */}
        <div>
          <label className="block text-sm font-medium mb-1">Sizes</label>
          {sizeFields.map((field, index) => (
            <div key={field.id} className="mb-2">
              <select
                {...register(`sizes.${index}`)}
                className="w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 outline-none"
              >
                <option value="XS">XS</option>
                <option value="S">S</option>
                <option value="M">M</option>
                <option value="L">L</option>
                <option value="XL">XL</option>
                <option value="XXL">XXL</option>
              </select>
            </div>
          ))}
          <button
            type="button"
            onClick={() => appendSize('L')}
            className="text-sm text-blue-600 hover:underline"
          >
            + Add size
          </button>
        </div>

        {/* Colors */}
        <div>
          <label className="block text-sm font-medium mb-1">Colors</label>
          {colorFields.map((field, index) => (
            <div key={field.id} className="mb-2">
              <input
                type="text"
                placeholder="Red"
                {...register(`colors.${index}`, { required: true })}
                className="w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 outline-none"
              />
            </div>
          ))}
          <button
            type="button"
            onClick={() => appendColor('')}
            className="text-sm text-blue-600 hover:underline"
          >
            + Add color
          </button>
        </div>

        {/* Images */}
        <div>
          <label className="block text-sm font-medium mb-1">Images (URLs)</label>
          {imageFields.map((field, index) => (
            <div key={field.id} className="mb-2">
              <input
                type="url"
                placeholder="https://example.com/image.jpg"
                {...register(`images.${index}`, { required: true })}
                className="w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 outline-none"
              />
            </div>
          ))}
          <button
            type="button"
            onClick={() => appendImage('')}
            className="text-sm text-blue-600 hover:underline"
          >
            + Add image
          </button>
        </div>

        {/* Hidden user id */}
        <input type="hidden" {...register('user_id')} value={defaultUserId} />

        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full bg-blue-600 text-white font-semibold py-2 rounded-lg hover:bg-blue-700 disabled:opacity-50 transition"
        >
          {isSubmitting ? 'Creating...' : 'Create Product'}
        </button>
      </form>
    </div>
  );
}
