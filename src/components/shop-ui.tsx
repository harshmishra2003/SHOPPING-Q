import { Image } from 'expo-image';
import { SymbolView, type SymbolViewProps } from 'expo-symbols';
import { router, type Href } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { formatPrice, useShop, type Product } from '@/components/shop-store';

export const ShopColors = {
  paper: '#F7F6F1',
  white: '#FFFFFF',
  ink: '#20251F',
  muted: '#777B73',
  line: '#E8E7E0',
  lime: '#DDF36B',
  green: '#344C3F',
  paleGreen: '#E8EFE5',
  coral: '#C96F58',
  soft: '#F0EFE9',
};

export type ShopSymbolName = SymbolViewProps['name'];

export function pushRoute(href: string) {
  router.push(href as Href);
}

export function replaceRoute(href: string) {
  router.replace(href as Href);
}

export function pushProduct(productId: string) {
  router.push({ pathname: '/product/[id]', params: { id: productId } } as unknown as Href);
}

export function ShopIcon({
  name,
  size = 20,
  color = ShopColors.ink,
}: {
  name: ShopSymbolName;
  size?: number;
  color?: string;
}) {
  return <SymbolView name={name} size={size} tintColor={color} />;
}

export function ShopBackdrop() {
  return (
    <View pointerEvents="none" style={[StyleSheet.absoluteFill, styles.backdrop]}>
      {Array.from({ length: 18 }, (_, index) => (
        <View
          key={`horizontal-${index}`}
          style={[styles.textureLine, styles.textureHorizontal, { top: index * 46 }]}
        />
      ))}
      {Array.from({ length: 12 }, (_, index) => (
        <View
          key={`vertical-${index}`}
          style={[styles.textureLine, styles.textureVertical, { left: index * 42 }]}
        />
      ))}
      <View style={styles.textureCorner}>
        <View style={styles.textureCornerLine} />
        <View style={[styles.textureCornerLine, styles.textureCornerShort]} />
      </View>
    </View>
  );
}

export function IconButton({
  icon,
  label,
  onPress,
  selected = false,
}: {
  icon: ShopSymbolName;
  label: string;
  onPress: () => void;
  selected?: boolean;
}) {
  return (
    <Pressable
      accessibilityLabel={label}
      accessibilityRole="button"
      onPress={onPress}
      style={({ pressed }) => [styles.iconButton, pressed && styles.pressed]}>
      <ShopIcon name={icon} color={selected ? ShopColors.coral : ShopColors.ink} />
    </Pressable>
  );
}

export function ProductCard({ product }: { product: Product }) {
  const { wishlist, toggleFavorite } = useShop();
  const saved = wishlist.includes(product.id);

  return (
    <View style={styles.productCard}>
      <Pressable
        accessibilityRole="button"
        onPress={() => pushProduct(product.id)}
        style={({ pressed }) => [styles.productImageWrap, pressed && styles.pressed]}>
        <Image source={{ uri: product.images[0] }} contentFit="cover" style={styles.productImage} />
        {product.badge ? (
          <View style={styles.productBadge}>
            <Text style={styles.productBadgeText}>{product.badge}</Text>
          </View>
        ) : null}
      </Pressable>
      <Pressable
        accessibilityLabel={saved ? 'Remove from saved items' : 'Save item'}
        accessibilityRole="button"
        onPress={() => toggleFavorite(product.id)}
        style={({ pressed }) => [styles.favoriteButton, pressed && styles.pressed]}>
        <ShopIcon
          name={{
            ios: saved ? 'heart.fill' : 'heart',
            android: saved ? 'favorite' : 'favorite_border',
            web: saved ? 'favorite' : 'favorite_border',
          }}
          size={17}
          color={saved ? ShopColors.coral : ShopColors.ink}
        />
      </Pressable>
      <Pressable
        onPress={() => pushProduct(product.id)}
        style={styles.productMeta}>
        <View style={styles.productNameBlock}>
          <Text numberOfLines={1} style={styles.productName}>
            {product.name}
          </Text>
          <Text numberOfLines={1} style={styles.productBrand}>
            {product.brand}
          </Text>
        </View>
        <Text style={styles.productPrice}>{formatPrice(product.price)}</Text>
      </Pressable>
      <View style={styles.ratingRow}>
        <Text style={styles.ratingStar}>★</Text>
        <Text style={styles.ratingText}>{product.rating}</Text>
        <Text style={styles.reviewText}>({product.reviews})</Text>
      </View>
    </View>
  );
}

export function SectionTitle({
  title,
  action,
  onAction,
}: {
  title: string;
  action?: string;
  onAction?: () => void;
}) {
  return (
    <View style={styles.sectionTitle}>
      <Text style={styles.sectionHeading}>{title}</Text>
      {action && onAction ? (
        <Pressable onPress={onAction} accessibilityRole="button" style={styles.sectionAction}>
          <Text style={styles.sectionActionText}>{action}</Text>
          <ShopIcon
            name={{ ios: 'arrow.right', android: 'arrow_forward', web: 'arrow_forward' }}
            size={14}
            color={ShopColors.green}
          />
        </Pressable>
      ) : null}
    </View>
  );
}

export function FilterPill({
  label,
  selected = false,
  onPress,
}: {
  label: string;
  selected?: boolean;
  onPress: () => void;
}) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ selected }}
      onPress={onPress}
      style={({ pressed }) => [
        styles.filterPill,
        selected && styles.filterPillSelected,
        pressed && styles.pressed,
      ]}>
      <Text style={[styles.filterPillText, selected && styles.filterPillTextSelected]}>{label}</Text>
    </Pressable>
  );
}

export function PrimaryButton({
  label,
  onPress,
  disabled = false,
}: {
  label: string;
  onPress: () => void;
  disabled?: boolean;
}) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ disabled }}
      disabled={disabled}
      onPress={onPress}
      style={({ pressed }) => [
        styles.primaryButton,
        disabled && styles.disabledButton,
        pressed && !disabled && styles.pressed,
      ]}>
      <Text style={styles.primaryButtonText}>{label}</Text>
    </Pressable>
  );
}

export function BackButton({ onPress }: { onPress?: () => void }) {
  return (
    <Pressable
      accessibilityLabel="Go back"
      accessibilityRole="button"
      onPress={() => (onPress ? onPress() : router.back())}
      style={({ pressed }) => [styles.backButton, pressed && styles.pressed]}>
      <ShopIcon
        name={{ ios: 'chevron.left', android: 'arrow_back', web: 'arrow_back' }}
        size={19}
      />
    </Pressable>
  );
}

export const shopIcons = {
  search: { ios: 'magnifyingglass', android: 'search', web: 'search' },
  bag: { ios: 'bag', android: 'shopping_bag', web: 'shopping_bag' },
  heart: { ios: 'heart', android: 'favorite_border', web: 'favorite_border' },
  home: { ios: 'house', android: 'home', web: 'home' },
  grid: { ios: 'square.grid.2x2', android: 'grid_view', web: 'grid_view' },
  person: { ios: 'person.crop.circle', android: 'person', web: 'person' },
  filter: { ios: 'slider.horizontal.3', android: 'tune', web: 'tune' },
  close: { ios: 'xmark', android: 'close', web: 'close' },
} as const satisfies Record<string, ShopSymbolName>;

const styles = StyleSheet.create({
  backdrop: {
    overflow: 'hidden',
    opacity: 0.42,
  },
  textureLine: {
    position: 'absolute',
    backgroundColor: 'rgba(52, 76, 63, 0.10)',
  },
  textureHorizontal: {
    left: 0,
    right: 0,
    height: 1,
  },
  textureVertical: {
    top: 0,
    bottom: 0,
    width: 1,
  },
  textureCorner: {
    position: 'absolute',
    top: 22,
    right: 19,
    width: 37,
    height: 37,
    justifyContent: 'space-between',
    borderTopWidth: 1,
    borderRightWidth: 1,
    borderColor: 'rgba(52, 76, 63, 0.22)',
  },
  textureCornerLine: {
    width: 24,
    height: 1,
    backgroundColor: 'rgba(52, 76, 63, 0.22)',
  },
  textureCornerShort: {
    width: 12,
    alignSelf: 'flex-end',
  },
  iconButton: {
    width: 44,
    height: 44,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 22,
    backgroundColor: ShopColors.white,
  },
  pressed: {
    opacity: 0.72,
    transform: [{ scale: 0.98 }],
  },
  productCard: {
    width: '48.5%',
    marginBottom: 22,
    position: 'relative',
  },
  productImageWrap: {
    width: '100%',
    aspectRatio: 0.77,
    overflow: 'hidden',
    borderRadius: 5,
    backgroundColor: ShopColors.soft,
  },
  productImage: {
    width: '100%',
    height: '100%',
  },
  productBadge: {
    position: 'absolute',
    left: 9,
    top: 9,
    paddingHorizontal: 8,
    paddingVertical: 5,
    backgroundColor: ShopColors.lime,
  },
  productBadgeText: {
    color: ShopColors.ink,
    fontSize: 9,
    fontWeight: '700',
    letterSpacing: 0.5,
  },
  favoriteButton: {
    position: 'absolute',
    right: 9,
    top: 9,
    width: 34,
    height: 34,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 17,
    backgroundColor: ShopColors.white,
  },
  productMeta: {
    marginTop: 10,
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    gap: 6,
  },
  productNameBlock: {
    flex: 1,
  },
  productName: {
    color: ShopColors.ink,
    fontSize: 14,
    fontWeight: '600',
  },
  productBrand: {
    marginTop: 3,
    color: ShopColors.muted,
    fontSize: 12,
  },
  productPrice: {
    color: ShopColors.ink,
    fontSize: 13,
    fontWeight: '600',
  },
  ratingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    marginTop: 7,
  },
  ratingStar: {
    color: '#B38132',
    fontSize: 12,
  },
  ratingText: {
    color: ShopColors.ink,
    fontSize: 11,
    fontWeight: '600',
  },
  reviewText: {
    color: ShopColors.muted,
    fontSize: 11,
  },
  sectionTitle: {
    minHeight: 32,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 14,
  },
  sectionHeading: {
    color: ShopColors.ink,
    fontSize: 23,
    fontFamily: 'serif',
  },
  sectionAction: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  sectionActionText: {
    color: ShopColors.green,
    fontSize: 12,
    fontWeight: '600',
  },
  filterPill: {
    minHeight: 38,
    paddingHorizontal: 15,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 20,
    borderWidth: 1,
    borderColor: ShopColors.line,
    backgroundColor: ShopColors.white,
  },
  filterPillSelected: {
    borderColor: ShopColors.green,
    backgroundColor: ShopColors.green,
  },
  filterPillText: {
    color: ShopColors.ink,
    fontSize: 13,
    fontWeight: '500',
  },
  filterPillTextSelected: {
    color: ShopColors.white,
  },
  primaryButton: {
    minHeight: 54,
    paddingHorizontal: 20,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: ShopColors.green,
  },
  primaryButtonText: {
    color: ShopColors.white,
    fontSize: 15,
    fontWeight: '700',
  },
  disabledButton: {
    backgroundColor: '#A6ADA5',
  },
  backButton: {
    width: 42,
    height: 42,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: ShopColors.white,
  },
});