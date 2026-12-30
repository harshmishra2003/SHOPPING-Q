import { Image } from 'expo-image';
import { router } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import {
  IconButton,
  ProductCard,
  pushRoute,
  SectionTitle,
  ShopBackdrop,
  ShopColors,
  shopIcons,
} from '@/components/shop-ui';
import { products, useShop } from '@/components/shop-store';

const categoryTiles = [
  { title: 'Women', image: products[0].images[1] },
  { title: 'Men', image: products[2].images[0] },
  { title: 'Kids', image: products[5].images[0] },
  { title: 'Girls', image: products[6].images[0] },
  { title: 'Shoes', image: products[1].images[0] },
  { title: 'Extras', image: products[3].images[0] },
];

export default function HomeScreen() {
  const { cartCount } = useShop();
  const featured = products.slice(0, 4);

  return (
    <SafeAreaView edges={['top']} style={styles.safeArea}>
      <ShopBackdrop />
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        <View style={styles.content}>
          <View style={styles.header}>
            <View>
              <Text style={styles.brand}>METRICSMART</Text>
              <Text style={styles.brandSub}>INFOLINE / EVERYDAY EDIT</Text>
            </View>
            <View style={styles.headerActions}>
              <IconButton
                icon={shopIcons.search}
                label="Search products"
                onPress={() => router.push('/explore')}
              />
              <View>
                <IconButton
                  icon={shopIcons.bag}
                  label="Open bag"
                  onPress={() => pushRoute('/cart')}
                />
                {cartCount > 0 ? (
                  <View style={styles.bagCount}>
                    <Text style={styles.bagCountText}>{cartCount}</Text>
                  </View>
                ) : null}
              </View>
            </View>
          </View>

          <Pressable
            accessibilityRole="button"
            onPress={() => router.push({ pathname: '/explore', params: { category: 'Women' } })}
            style={({ pressed }) => [styles.hero, pressed && styles.heroPressed]}>
            <Image source={{ uri: products[0].images[0] }} contentFit="cover" style={styles.heroImage} />
            <View style={styles.heroShade} />
            <View style={styles.heroCopy}>
              <Text style={styles.heroEyebrow}>THE EARLY SUMMER EDIT</Text>
              <Text style={styles.heroTitle}>Wear the{ '\n' }feeling.</Text>
              <Text style={styles.heroSub}>Easy layers. Better days. Made to move with you.</Text>
              <View style={styles.heroButton}>
                <Text style={styles.heroButtonText}>Explore the edit</Text>
                <Text style={styles.heroArrow}>→</Text>
              </View>
            </View>
            <View style={styles.heroPage}>
              <Text style={styles.heroPageText}>01 / 03</Text>
            </View>
          </Pressable>

          <View style={styles.categorySection}>
            <SectionTitle title="Find your fit" action="All categories" onAction={() => router.push('/explore')} />
            <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.categoryRow}>
              {categoryTiles.map((category) => (
                <Pressable
                  key={category.title}
                  accessibilityRole="button"
                  onPress={() =>
                    router.push({
                      pathname: '/explore',
                      params: { category: category.title === 'Extras' ? 'Accessories' : category.title },
                    })
                  }
                  style={({ pressed }) => [styles.categoryTile, pressed && styles.heroPressed]}>
                  <Image source={{ uri: category.image }} contentFit="cover" style={styles.categoryImage} />
                  <Text style={styles.categoryName}>{category.title}</Text>
                </Pressable>
              ))}
            </ScrollView>
          </View>

          <View style={styles.productsSection}>
            <SectionTitle title="The good stuff" action="Shop all" onAction={() => router.push('/explore')} />
            <View style={styles.productGrid}>
              {featured.map((product) => <ProductCard key={product.id} product={product} />)}
            </View>
          </View>

          <Pressable onPress={() => router.push('/explore')} style={styles.noteBanner}>
            <View style={styles.noteMark}>
              <Text style={styles.noteMarkText}>M</Text>
            </View>
            <View style={styles.noteCopy}>
              <Text style={styles.noteTitle}>Good things, made to last.</Text>
              <Text style={styles.noteSub}>Thoughtful materials. Fair prices. Free delivery over $150.</Text>
            </View>
            <Text style={styles.noteArrow}>→</Text>
          </Pressable>

          <Text style={styles.footer}>A little more considered. Metricsmart Infoline.</Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: ShopColors.paper },
  scrollContent: { paddingBottom: 100 },
  content: { width: '100%', maxWidth: 760, alignSelf: 'center', paddingHorizontal: 18 },
  header: { minHeight: 72, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  brand: { color: ShopColors.ink, fontSize: 17, fontWeight: '800', letterSpacing: 1.1 },
  brandSub: { marginTop: 3, color: ShopColors.muted, fontSize: 9, fontWeight: '600', letterSpacing: 1.1 },
  headerActions: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  bagCount: {
    position: 'absolute',
    top: 0,
    right: 0,
    minWidth: 17,
    height: 17,
    paddingHorizontal: 4,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 9,
    backgroundColor: ShopColors.lime,
  },
  bagCountText: { color: ShopColors.ink, fontSize: 9, fontWeight: '800' },
  hero: { height: 365, width: '100%', overflow: 'hidden', backgroundColor: ShopColors.green },
  heroPressed: { opacity: 0.87 },
  heroImage: { ...StyleSheet.absoluteFill, width: '100%', height: '100%' },
  heroShade: { ...StyleSheet.absoluteFill, backgroundColor: 'rgba(22, 31, 27, 0.27)' },
  heroCopy: { position: 'absolute', left: 22, right: 20, bottom: 25, alignItems: 'flex-start' },
  heroEyebrow: { color: ShopColors.lime, fontSize: 10, fontWeight: '700', letterSpacing: 1.2 },
  heroTitle: { marginTop: 9, color: ShopColors.white, fontSize: 43, lineHeight: 47, fontFamily: 'serif' },
  heroSub: { maxWidth: 250, marginTop: 8, color: ShopColors.white, fontSize: 13, lineHeight: 19 },
  heroButton: {
    minHeight: 43,
    marginTop: 18,
    paddingHorizontal: 15,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 13,
    backgroundColor: ShopColors.lime,
  },
  heroButtonText: { color: ShopColors.ink, fontSize: 13, fontWeight: '700' },
  heroArrow: { color: ShopColors.ink, fontSize: 19 },
  heroPage: { position: 'absolute', top: 18, right: 17, paddingHorizontal: 10, paddingVertical: 7, backgroundColor: 'rgba(255,255,255,0.88)' },
  heroPageText: { color: ShopColors.ink, fontSize: 10, fontWeight: '700' },
  categorySection: { marginTop: 29 },
  categoryRow: { gap: 14, paddingBottom: 3 },
  categoryTile: { width: 76, alignItems: 'center', gap: 8 },
  categoryImage: { width: 68, height: 68, borderRadius: 34, backgroundColor: ShopColors.soft },
  categoryName: { color: ShopColors.ink, fontSize: 12, fontWeight: '500' },
  productsSection: { marginTop: 27 },
  productGrid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between' },
  noteBanner: { minHeight: 100, marginTop: 4, padding: 15, flexDirection: 'row', alignItems: 'center', gap: 12, backgroundColor: ShopColors.paleGreen },
  noteMark: { width: 42, height: 42, alignItems: 'center', justifyContent: 'center', backgroundColor: ShopColors.lime },
  noteMarkText: { color: ShopColors.green, fontFamily: 'serif', fontSize: 24, fontWeight: '700' },
  noteCopy: { flex: 1 },
  noteTitle: { color: ShopColors.green, fontSize: 14, fontWeight: '700' },
  noteSub: { marginTop: 4, color: ShopColors.muted, fontSize: 11, lineHeight: 16 },
  noteArrow: { color: ShopColors.green, fontSize: 21 },
  footer: { paddingVertical: 25, color: ShopColors.muted, textAlign: 'center', fontSize: 11 },
});