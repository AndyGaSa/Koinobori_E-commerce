import React from 'react';

export const PLACEHOLDER = '/img/product-placeholder.svg';

// Some upstream (Shopify) product photos are dead (404). Swap any broken or
// missing image for a local placeholder instead of showing a broken icon.
/* eslint-disable react/prop-types */
export default function ProductImage({ src, alt = '', ...props }) {
  return (
    <img
      src={src || PLACEHOLDER}
      alt={alt}
      onError={(event) => {
        const img = event.currentTarget;
        if (!img.src.endsWith(PLACEHOLDER)) img.src = PLACEHOLDER;
      }}
      // eslint-disable-next-line react/jsx-props-no-spreading
      {...props}
    />
  );
}
