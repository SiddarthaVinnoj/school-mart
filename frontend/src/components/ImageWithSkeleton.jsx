import { useState } from 'react';
import { ImageSkeleton } from './Skeleton';
import { FaImage } from 'react-icons/fa';

const DEFAULT_IMAGE_PLACEHOLDER = 'data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI1MCIgaGVpZ2h0PSI1MCIgdmlld0JveD0iMCAwIDUwIDUwIj48cmVjdCB3aWR0aD0iNTAiIGhlaWdodD0iNTAiIGZpbGw9IiNFNUU3RUIiLz48dGV4dCB4PSIyNSIgeT0iMjgiIGZvbnQtZmFtaWx5PSJBcmlhbCwgSGVsdmV0aWNhLCBzYW5zLXNlcmlmIiBmb250LXNpemU9IjEyIiBmaWxsPSIjOThBMzVBIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBkb21pbmFudC1iYXNlbGluZT0ibWlkZGxlIj5JTUw8L3RleHQ+PC9zdmc+';

const ImageWithSkeleton = ({ src, alt, className = '', wrapperClassName = '', skeletonClassName = '' }) => {
  const [isLoading, setIsLoading] = useState(true);
  const [hasError, setHasError] = useState(false);

  const handleLoad = () => {
    setIsLoading(false);
    setHasError(false);
  };

  const handleError = () => {
    setIsLoading(false);
    setHasError(true);
  };

  const wrapperClass = wrapperClassName || 'w-full h-full';
  const imageClass = `absolute inset-0 w-full h-full object-cover ${className}`.trim();
  const skeletonClass = skeletonClassName || wrapperClass;

  // Better fallback with gradient
  const FallbackImage = () => (
    <div className={`${wrapperClass} bg-gradient-to-br from-blue-100 via-purple-100 to-pink-100 flex items-center justify-center`}>
      <div className="text-center">
        <FaImage className="text-6xl text-blue-300 mx-auto mb-2" />
        <p className="text-sm text-gray-500 font-medium">SchoolMart</p>
      </div>
    </div>
  );

  if (hasError) {
    return <FallbackImage />;
  }

  const imageSrc = src || DEFAULT_IMAGE_PLACEHOLDER;

  return (
    <div className={`relative overflow-hidden ${wrapperClass}`}>
      {isLoading && (
        <div className="absolute inset-0">
          <ImageSkeleton className={skeletonClass} />
        </div>
      )}
      <img
        src={imageSrc}
        alt={alt}
        className={`${imageClass} ${isLoading ? 'opacity-0' : 'opacity-100'} transition-opacity duration-300`}
        onLoad={handleLoad}
        onError={handleError}
        loading="lazy"
      />
    </div>
  );
};

export default ImageWithSkeleton;
