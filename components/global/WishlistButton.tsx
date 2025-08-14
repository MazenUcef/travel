import React, { useState, useEffect } from 'react';
import { TouchableOpacity, ActivityIndicator } from 'react-native';
import { LoveButton } from '@/assets/icons/Home/LoveButton';
import { useDispatch, useSelector } from 'react-redux';
import { AppDispatch, RootState } from '@/redux/store';
import { addToWishlist, removeWishlist } from '@/redux/slices/WishlistSlice';

interface WishlistButtonProps {
  excursionId: number;
  size?: number;
}

const WishlistButton: React.FC<WishlistButtonProps> = ({ excursionId, size = 24 }) => {
  const dispatch = useDispatch<AppDispatch>();
  const { user } = useSelector((state: RootState) => state.auth);
  const { data: wishlistData } = useSelector((state: RootState) => state.wishlists);

  const [isInWishlist, setIsInWishlist] = useState(false);
  const [wishlistId, setWishlistId] = useState<number | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    if (wishlistData?.WishLists) {
      const wishlistItem = wishlistData.WishLists.find(
        (item) => item.Excursion_id === excursionId
      );
      setIsInWishlist(!!wishlistItem);
      setWishlistId(wishlistItem?.id || null);
    }
  }, [wishlistData, excursionId]);

  const handleToggleWishlist = async () => {
    if (!user?.id || isLoading) return;

    setIsLoading(true);

    try {
      if (isInWishlist && wishlistId) {
        await dispatch(removeWishlist(wishlistId)).unwrap();
      } else {
        await dispatch(addToWishlist({
          userId: user.id,
          excursionId
        })).unwrap();
      }
    } catch (error) {
      console.error('Error toggling wishlist:', error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <TouchableOpacity
      onPress={handleToggleWishlist}
      disabled={isLoading}
      style={{ width: size, height: size }}
    >
      {isLoading ? (
        <ActivityIndicator
          size="small"
          color={isInWishlist ? "#EC5655" : "grey"}
          style={{ width: size, height: size }}
        />
      ) : (
        <LoveButton
          heartColor={isInWishlist ? "#EC5655" : 'grey'}
          size={size}
          height={size}
        />
      )}
    </TouchableOpacity>
  );
};

export default WishlistButton;