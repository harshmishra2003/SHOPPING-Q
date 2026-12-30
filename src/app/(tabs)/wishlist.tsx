import { router } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { ProductCard, SectionTitle, ShopBackdrop, ShopColors } from '@/components/shop-ui';
import { products, useShop } from '@/components/shop-store';

export default function WishlistScreen() {
  const { wishlist } = useShop();
  const savedProducts = products.filter((product) => wishlist.includes(product.id));

  return (
    <SafeAreaView edges={['top']} style={styles.safeArea}>
      <ShopBackdrop />
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        <View style={styles.content}>
          <Text style={styles.eyebrow}>YOUR PERSONAL EDIT</Text>
          <View style={styles.titleRow}>
            <Text style={styles.title}>Saved for{ '\n' }later.</Text>
            <Text style={styles.count}>{savedProducts.length.toString().padStart(2, '0')}</Text>
          </View>

          {savedProducts.length ? (
            <>
              <View style={styles.sectionRow}>
                <SectionTitle title="Pieces you love" />
              </View>
              <View style={styles.productGrid}>
                {savedProducts.map((product) => <ProductCard key={product.id} product={product} />)}
              </View>
            </>
          ) : (
            <View style={styles.emptyState}>
              <View style={styles.emptyMark}>
                <Text style={styles.emptyHeart}>♡</Text>
              </View>
              <Text style={styles.emptyTitle}>Your edit is waiting.</Text>
              <Text style={styles.emptyCopy}>Tap the heart on anything that feels like you. We will keep it right here.</Text>
              <Pressable onPress={() => router.push('/explore')} style={styles.shopButton}>
                <Text style={styles.shopButtonText}>Explore the collection</Text>
                <Text style={styles.shopArrow}>→</Text>
              </Pressable>
            </View>
          )}

          <Pressable onPress={() => router.push('/explore')} style={styles.discoverBanner}>
            <Text style={styles.discoverEyebrow}>A GOOD PLACE TO START</Text>
            <Text style={styles.discoverTitle}>New pieces, just in.</Text>
            <Text style={styles.discoverLink}>See what is new  →</Text>
          </Pressable>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: ShopColors.paper },
  scrollContent: { paddingBottom: 100 },
  content: { width: '100%', maxWidth: 760, alignSelf: 'center', paddingHorizontal: 18, paddingTop: 22 },
  eyebrow: { color: ShopColors.green, fontSize: 9, fontWeight: '700', letterSpacing: 1.2 },
  titleRow: { minHeight: 90, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  title: { color: ShopColors.ink, fontFamily: 'serif', fontSize: 34, lineHeight: 37 },
  count: { color: ShopColors.muted, fontSize: 13 },
  sectionRow: { marginTop: 10 },
  productGrid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between' },
  emptyState: { minHeight: 330, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 25 },
  emptyMark: { width: 61, height: 61, alignItems: 'center', justifyContent: 'center', borderRadius: 31, backgroundColor: ShopColors.paleGreen },
  emptyHeart: { color: ShopColors.green, fontSize: 35 },
  emptyTitle: { marginTop: 18, color: ShopColors.ink, fontFamily: 'serif', fontSize: 25 },
  emptyCopy: { maxWidth: 290, marginTop: 7, color: ShopColors.muted, fontSize: 13, lineHeight: 19, textAlign: 'center' },
  shopButton: { minHeight: 48, marginTop: 20, paddingHorizontal: 17, flexDirection: 'row', alignItems: 'center', gap: 16, backgroundColor: ShopColors.green },
  shopButtonText: { color: ShopColors.white, fontSize: 13, fontWeight: '700' },
  shopArrow: { color: ShopColors.lime, fontSize: 18 },
  discoverBanner: { minHeight: 143, marginTop: 16, padding: 18, justifyContent: 'center', backgroundColor: ShopColors.paleGreen },
  discoverEyebrow: { color: ShopColors.green, fontSize: 9, fontWeight: '700', letterSpacing: 1.1 },
  discoverTitle: { marginTop: 9, color: ShopColors.ink, fontFamily: 'serif', fontSize: 24 },
  discoverLink: { marginTop: 9, color: ShopColors.green, fontSize: 12, fontWeight: '700' },
});