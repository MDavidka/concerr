import React from 'react';
export default function ProductDetailPage({ params }: { params: { slug: string } }) {
  return (
    <div className="container mx-auto py-8">
      <h1 className="text-3xl font-bold mb-6">Product: {params.slug}</h1>
      <p>This is the product detail page for {params.slug}.</p>
    </div>
  );
}