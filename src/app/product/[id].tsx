import { Image } from 'expo-image';
import { useLocalSearchParams } from 'expo-router';
import { useRef, useState, type ComponentRef } from 'react';
import {
  Modal,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
  useWindowDimensions,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { BackButton, IconButton, pushRoute, ShopBackdrop, ShopColors, ShopIcon, shopIcons } from '@/components/shop-ui';
import { formatPrice, products, useShop } from '@/components/shop-store';

export default function ProductDetailScreen() {
  const params = useLocalSearchParams<{ id: string }>();
  const productId = Array.isArray(params.id) ? params.id[0] : params.id;
  const product = products.find((item) => item.id === productId) ?? products[0];
  const { width: screenWidth } = useWindowDimensions();
  const { addToCart, cartCount, toggleFavorite, wishlist } = useShop();
  const [activeImage, setActiveImage] = useState(0);
  const [selectedSize, setSelectedSize] = useState(product.sizes[0]);
  const [selectedColor, setSelectedColor] = useState(product.colors[0]);
  const [sizeGuideOpen, setSizeGuideOpen] = useState(false);
  const [added, setAdded] = useState(false);
  const galleryRef = useRef<ComponentRef<typeof ScrollView>>(null);
  const imageHeight = Math.min(screenWidth * 1.08, 590);
  const saved = wishlist.includes(product.id);

  function addItem() {
    addToCart(product.id, selectedSize, selectedColor.name);
    setAdded(true);
  }

  function buyNow() {
    addToCart(product.id, selectedSize, selectedColor.name);
    pushRoute('/checkout');
  }

  return (
    <SafeAreaView edges={['top', 'bottom']} style={styles.safeArea}>
      <ShopBackdrop />
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        <View style={styles.gallery}>
          <ScrollView
            ref={galleryRef}
            horizontal
            pagingEnabled
            showsHorizontalScrollIndicator={false}
            onMomentumScrollEnd={(event) => {
              const nextIndex = Math.round(event.nativeEvent.contentOffset.x / screenWidth);
              setActiveImage(nextIndex);
            }}>
            {product.images.map((image, index) => (
              <View key={`${product.id}-image-${index}`} style={{ width: screenWidth, height: imageHeight }}>
                <Image source={{ uri: image }} contentFit="cover" style={styles.galleryImage} />
              </View>
            ))}
          </ScrollView>
          <View style={styles.galleryTop}>
            <BackButton />
            <View style={styles.galleryActions}>
              <IconButton
                icon={{
                  ios: saved ? 'heart.fill' : 'heart',
                  android: saved ? 'favorite' : 'favorite_border',
                  web: saved ? 'favorite' : 'favorite_border',
                }}
                label={saved ? 'Remove from saved items' : 'Save this item'}
                selected={saved}
                onPress={() => toggleFavorite(product.id)}
              />
              <View>
                <IconButton icon={shopIcons.bag} label="Open bag" onPress={() => pushRoute('/cart')} />
                {cartCount ? <View style={styles.bagBadge}><Text style={styles.bagBadgeText}>{cartCount}</Text></View> : null}
              </View>
            </View>
          </View>
          <View style={styles.pagination}>
            {product.images.map((_, index) => (
              <Pressable
                key={`dot-${index}`}
                accessibilityLabel={`Show product image ${index + 1}`}
                onPress={() => {
                  setActiveImage(index);
                  galleryRef.current?.scrollTo({ x: index * screenWidth, animated: true });
                }}
                style={[styles.pageDot, activeImage === index && styles.pageDotActive]}
              />
            ))}
          </View>
          {product.badge ? (
            <View style={styles.photoBadge}><Text style={styles.photoBadgeText}>{product.badge}</Text></View>
          ) : null}
        </View>

        <View style={styles.details}>
          <View style={styles.brandRow}>
            <Text style={styles.brand}>{product.brand}</Text>
            <View style={styles.rating}>
              <Text style={styles.star}>★</Text>
              <Text style={styles.ratingText}>{product.rating} ({product.reviews})</Text>
            </View>
          </View>
          <Text style={styles.productName}>{product.name}</Text>
          <View style={styles.priceRow}>
            <Text style={styles.price}>{formatPrice(product.price)}</Text>
            <Text style={styles.originalPrice}>{formatPrice(product.originalPrice)}</Text>
            <Text style={styles.discount}>SAVE {Math.round((1 - product.price / product.originalPrice) * 100)}%</Text>
          </View>
          <Text style={styles.description}>
            Thoughtfully made for everyday. A comfortable, considered piece with the details that make getting dressed feel easy.
          </Text>

          <View style={styles.optionHeader}>
            <Text style={styles.optionTitle}>Color <Text style={styles.optionValue}>/ {selectedColor.name}</Text></Text>
          </View>
          <View style={styles.swatches}>
            {product.colors.map((color) => (
              <Pressable
                key={color.name}
                accessibilityLabel={`Select ${color.name}`}
                accessibilityRole="radio"
                accessibilityState={{ selected: selectedColor.name === color.name }}
                onPress={() => setSelectedColor(color)}
                style={[styles.swatchOuter, selectedColor.name === color.name && styles.swatchOuterSelected]}>
                <View style={[styles.swatch, { backgroundColor: color.value }]} />
              </Pressable>
            ))}
          </View>

          <View style={styles.optionHeader}>
            <Text style={styles.optionTitle}>Choose your size</Text>
            <Pressable onPress={() => setSizeGuideOpen(true)} style={styles.sizeGuideButton}>
              <ShopIcon name={{ ios: 'ruler', android: 'straighten', web: 'straighten' }} size={14} color={ShopColors.green} />
              <Text style={styles.sizeGuideText}>Size guide</Text>
            </Pressable>
          </View>
          <View style={styles.sizeRow}>
            {product.sizes.map((size) => (
              <Pressable
                key={size}
                accessibilityRole="radio"
                accessibilityState={{ selected: selectedSize === size }}
                onPress={() => setSelectedSize(size)}
                style={[styles.sizeChip, selectedSize === size && styles.sizeChipSelected]}>
                <Text style={[styles.sizeText, selectedSize === size && styles.sizeTextSelected]}>{size}</Text>
              </Pressable>
            ))}
          </View>

          <View style={styles.infoRows}>
            <InfoRow title="Materials & care" detail="Made with considered materials. Gentle machine wash cold." />
            <InfoRow title="Delivery & returns" detail="Free delivery over $150. Easy returns within 30 days." />
          </View>
        </View>
      </ScrollView>

      <View style={styles.bottomBar}>
        <Pressable onPress={addItem} style={({ pressed }) => [styles.addButton, pressed && styles.pressed]}>
          <Text style={styles.addButtonText}>{added ? 'Added to bag' : `Add to bag  ·  ${formatPrice(product.price)}`}</Text>
          {added ? <Text style={styles.addCheck}>✓</Text> : null}
        </Pressable>
        <Pressable onPress={buyNow} style={({ pressed }) => [styles.buyButton, pressed && styles.pressed]}>
          <Text style={styles.buyButtonText}>Buy now</Text>
        </Pressable>
      </View>

      <Modal visible={sizeGuideOpen} transparent animationType="slide" onRequestClose={() => setSizeGuideOpen(false)}>
        <View style={styles.modalRoot}>
          <Pressable style={styles.modalScrim} onPress={() => setSizeGuideOpen(false)} />
          <View style={styles.guideSheet}>
            <View style={styles.guideHeader}>
              <Text style={styles.guideTitle}>Find your fit</Text>
              <Pressable accessibilityLabel="Close size guide" onPress={() => setSizeGuideOpen(false)}>
                <ShopIcon name={shopIcons.close} />
              </Pressable>
            </View>
            <Text style={styles.guideCopy}>Between sizes? We recommend sizing up for a relaxed fit.</Text>
            <View style={styles.guideTable}>
              <Text style={styles.guideCellHead}>SIZE</Text>
              <Text style={styles.guideCellHead}>BUST / CHEST</Text>
              <Text style={styles.guideCellHead}>WAIST</Text>
              {['XS', 'S', 'M', 'L', 'XL'].map((size, index) => (
                <View key={size} style={styles.guideRow}>
                  <Text style={styles.guideCell}>{size}</Text>
                  <Text style={styles.guideCell}>{[32, 34, 36, 39, 42][index]} in</Text>
                  <Text style={styles.guideCell}>{[25, 27, 29, 32, 35][index]} in</Text>
                </View>
              ))}
            </View>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}

function InfoRow({ title, detail }: { title: string; detail: string }) {
  const [open, setOpen] = useState(false);
  return (
    <View style={styles.infoRow}>
      <Pressable onPress={() => setOpen((value) => !value)} style={styles.infoHeader}>
        <Text style={styles.infoTitle}>{title}</Text>
        <Text style={styles.infoPlus}>{open ? '−' : '+'}</Text>
      </Pressable>
      {open ? <Text style={styles.infoDetail}>{detail}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: ShopColors.paper },
  scrollContent: { paddingBottom: 100 },
  gallery: { position: 'relative', overflow: 'hidden', backgroundColor: ShopColors.soft },
  galleryImage: { width: '100%', height: '100%' },
  galleryTop: { position: 'absolute', top: 11, left: 15, right: 15, flexDirection: 'row', justifyContent: 'space-between' },
  galleryActions: { flexDirection: 'row', gap: 8 },
  bagBadge: { position: 'absolute', top: 0, right: 0, minWidth: 17, height: 17, alignItems: 'center', justifyContent: 'center', borderRadius: 9, backgroundColor: ShopColors.lime },
  bagBadgeText: { color: ShopColors.ink, fontSize: 9, fontWeight: '700' },
  pagination: { position: 'absolute', bottom: 16, alignSelf: 'center', flexDirection: 'row', gap: 7 },
  pageDot: { width: 6, height: 6, borderRadius: 3, backgroundColor: 'rgba(255,255,255,0.65)' },
  pageDotActive: { width: 20, backgroundColor: ShopColors.white },
  photoBadge: { position: 'absolute', bottom: 13, left: 15, paddingHorizontal: 8, paddingVertical: 6, backgroundColor: ShopColors.lime },
  photoBadgeText: { color: ShopColors.ink, fontSize: 9, fontWeight: '700', letterSpacing: 0.6 },
  details: { width: '100%', maxWidth: 680, alignSelf: 'center', paddingHorizontal: 20, paddingTop: 20 },
  brandRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  brand: { color: ShopColors.green, fontSize: 11, fontWeight: '700', letterSpacing: 0.5 },
  rating: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  star: { color: '#B38132', fontSize: 13 },
  ratingText: { color: ShopColors.muted, fontSize: 11 },
  productName: { marginTop: 5, color: ShopColors.ink, fontFamily: 'serif', fontSize: 29 },
  priceRow: { minHeight: 33, flexDirection: 'row', alignItems: 'center', gap: 9 },
  price: { color: ShopColors.ink, fontSize: 17, fontWeight: '700' },
  originalPrice: { color: ShopColors.muted, fontSize: 12, textDecorationLine: 'line-through' },
  discount: { color: ShopColors.coral, fontSize: 9, fontWeight: '800' },
  description: { marginTop: 10, color: ShopColors.muted, fontSize: 12, lineHeight: 19 },
  optionHeader: { minHeight: 42, marginTop: 18, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  optionTitle: { color: ShopColors.ink, fontSize: 13, fontWeight: '700' },
  optionValue: { color: ShopColors.muted, fontWeight: '400' },
  swatches: { flexDirection: 'row', gap: 10 },
  swatchOuter: { width: 34, height: 34, alignItems: 'center', justifyContent: 'center', borderRadius: 17, borderWidth: 1, borderColor: 'transparent' },
  swatchOuterSelected: { borderColor: ShopColors.ink },
  swatch: { width: 24, height: 24, borderRadius: 12 },
  sizeGuideButton: { flexDirection: 'row', alignItems: 'center', gap: 5 },
  sizeGuideText: { color: ShopColors.green, fontSize: 11, fontWeight: '600' },
  sizeRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  sizeChip: { minWidth: 45, minHeight: 42, paddingHorizontal: 11, alignItems: 'center', justifyContent: 'center', borderWidth: 1, borderColor: ShopColors.line, backgroundColor: ShopColors.white },
  sizeChipSelected: { borderColor: ShopColors.green, backgroundColor: ShopColors.green },
  sizeText: { color: ShopColors.ink, fontSize: 12, fontWeight: '600' },
  sizeTextSelected: { color: ShopColors.white },
  infoRows: { marginTop: 23, borderTopWidth: 1, borderTopColor: ShopColors.line },
  infoRow: { borderBottomWidth: 1, borderBottomColor: ShopColors.line },
  infoHeader: { minHeight: 48, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  infoTitle: { color: ShopColors.ink, fontSize: 12, fontWeight: '600' },
  infoPlus: { color: ShopColors.green, fontSize: 20 },
  infoDetail: { paddingBottom: 13, color: ShopColors.muted, fontSize: 11, lineHeight: 17 },
  bottomBar: { minHeight: 72, paddingHorizontal: 16, paddingVertical: 9, flexDirection: 'row', gap: 9, backgroundColor: ShopColors.white, borderTopWidth: 1, borderTopColor: ShopColors.line },
  addButton: { flex: 1, minHeight: 52, paddingHorizontal: 10, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 7, backgroundColor: ShopColors.green },
  addButtonText: { color: ShopColors.white, fontSize: 12, fontWeight: '700' },
  addCheck: { color: ShopColors.lime, fontSize: 15, fontWeight: '800' },
  buyButton: { minWidth: 112, minHeight: 52, paddingHorizontal: 15, alignItems: 'center', justifyContent: 'center', backgroundColor: ShopColors.lime },
  buyButtonText: { color: ShopColors.ink, fontSize: 12, fontWeight: '700' },
  pressed: { opacity: 0.75 },
  modalRoot: { flex: 1, justifyContent: 'flex-end' },
  modalScrim: { ...StyleSheet.absoluteFill, backgroundColor: 'rgba(22,27,24,0.42)' },
  guideSheet: { paddingHorizontal: 20, paddingTop: 20, paddingBottom: 30, backgroundColor: ShopColors.paper },
  guideHeader: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  guideTitle: { color: ShopColors.ink, fontFamily: 'serif', fontSize: 25 },
  guideCopy: { marginTop: 8, color: ShopColors.muted, fontSize: 12, lineHeight: 18 },
  guideTable: { marginTop: 18 },
  guideCellHead: { color: ShopColors.green, fontSize: 9, fontWeight: '700', letterSpacing: 0.4, flex: 1, textAlign: 'center' },
  guideRow: { minHeight: 38, flexDirection: 'row', alignItems: 'center', borderBottomWidth: 1, borderBottomColor: ShopColors.line },
  guideCell: { flex: 1, color: ShopColors.ink, textAlign: 'center', fontSize: 11 },
});