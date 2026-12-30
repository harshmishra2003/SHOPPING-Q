import { Image } from 'expo-image';
import { router } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { PrimaryButton, pushProduct, pushRoute, ShopBackdrop, ShopColors } from '@/components/shop-ui';
import { formatPrice, products, useShop } from '@/components/shop-store';

export default function CartScreen() {
  const { cart, changeQuantity, subtotal } = useShop();
  const delivery = subtotal === 0 || subtotal >= 150 ? 0 : 8;

  return (
    <SafeAreaView edges={['top']} style={styles.safeArea}>
      <ShopBackdrop />
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        <View style={styles.content}>
          <Text style={styles.eyebrow}>METRICSMART INFOLINE</Text>
          <View style={styles.titleRow}>
            <Text style={styles.title}>Your bag.</Text>
            <Text style={styles.itemCount}>{cart.reduce((total, line) => total + line.quantity, 0)} items</Text>
          </View>

          {cart.length ? (
            <>
              <View style={styles.deliveryNotice}>
                <Text style={styles.deliveryMark}>✳</Text>
                <Text style={styles.deliveryText}>
                  {subtotal >= 150 ? 'You have unlocked free delivery.' : `Add ${formatPrice(150 - subtotal)} for free delivery.`}
                </Text>
              </View>

              <View style={styles.cartList}>
                {cart.map((line) => {
                  const product = products.find((item) => item.id === line.productId);
                  if (!product) return null;
                  return (
                    <View key={`${line.productId}-${line.size}-${line.color}`} style={styles.cartItem}>
                      <Pressable onPress={() => pushProduct(product.id)}>
                        <Image source={{ uri: product.images[0] }} contentFit="cover" style={styles.cartImage} />
                      </Pressable>
                      <View style={styles.cartInfo}>
                        <Text style={styles.cartBrand}>{product.brand}</Text>
                        <Text numberOfLines={2} style={styles.cartName}>{product.name}</Text>
                        <Text style={styles.variantText}>{line.color}  /  Size {line.size}</Text>
                        <View style={styles.cartBottom}>
                          <Text style={styles.cartPrice}>{formatPrice(product.price)}</Text>
                          <View style={styles.quantityStepper}>
                            <Pressable
                              accessibilityLabel={`Decrease ${product.name} quantity`}
                              onPress={() => changeQuantity(line, -1)}
                              style={styles.stepButton}>
                              <Text style={styles.stepText}>−</Text>
                            </Pressable>
                            <Text style={styles.quantity}>{line.quantity}</Text>
                            <Pressable
                              accessibilityLabel={`Increase ${product.name} quantity`}
                              onPress={() => changeQuantity(line, 1)}
                              style={styles.stepButton}>
                              <Text style={styles.stepText}>+</Text>
                            </Pressable>
                          </View>
                        </View>
                      </View>
                    </View>
                  );
                })}
              </View>

              <View style={styles.summary}>
                <Text style={styles.summaryTitle}>Order summary</Text>
                <SummaryLine label="Subtotal" value={formatPrice(subtotal)} />
                <SummaryLine label="Delivery" value={delivery === 0 ? 'Free' : formatPrice(delivery)} />
                <View style={styles.summaryDivider} />
                <SummaryLine label="Estimated total" value={formatPrice(subtotal + delivery)} strong />
                <Text style={styles.taxNote}>Taxes included where applicable.</Text>
                <PrimaryButton label="Continue to checkout  ->" onPress={() => pushRoute('/checkout')} />
                <Text style={styles.secureNote}>Secure checkout · Free returns within 30 days</Text>
              </View>
            </>
          ) : (
            <View style={styles.emptyState}>
              <View style={styles.emptyIcon}>
                <Text style={styles.emptyBag}>⌑</Text>
              </View>
              <Text style={styles.emptyTitle}>Nothing in here. Yet.</Text>
              <Text style={styles.emptyCopy}>A good outfit is closer than you think.</Text>
              <View style={styles.emptyButton}>
                <PrimaryButton label="Start exploring" onPress={() => router.push('/explore')} />
              </View>
            </View>
          )}

          <View style={styles.assuranceRow}>
            <Text style={styles.assuranceText}>Easy 30-day returns</Text>
            <View style={styles.assuranceDot} />
            <Text style={styles.assuranceText}>Thoughtful delivery</Text>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

function SummaryLine({ label, value, strong = false }: { label: string; value: string; strong?: boolean }) {
  return (
    <View style={styles.summaryLine}>
      <Text style={[styles.summaryLabel, strong && styles.summaryStrong]}>{label}</Text>
      <Text style={[styles.summaryValue, strong && styles.summaryStrong]}>{value}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: ShopColors.paper },
  scrollContent: { paddingBottom: 100 },
  content: { width: '100%', maxWidth: 700, alignSelf: 'center', paddingHorizontal: 18, paddingTop: 21 },
  eyebrow: { color: ShopColors.green, fontSize: 9, fontWeight: '700', letterSpacing: 1.2 },
  titleRow: { minHeight: 76, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  title: { color: ShopColors.ink, fontFamily: 'serif', fontSize: 35 },
  itemCount: { color: ShopColors.muted, fontSize: 12 },
  deliveryNotice: { minHeight: 43, paddingHorizontal: 12, flexDirection: 'row', alignItems: 'center', gap: 8, backgroundColor: ShopColors.paleGreen },
  deliveryMark: { color: ShopColors.green, fontSize: 17 },
  deliveryText: { color: ShopColors.green, fontSize: 12, fontWeight: '600' },
  cartList: { marginTop: 9 },
  cartItem: { minHeight: 147, paddingVertical: 15, flexDirection: 'row', gap: 14, borderBottomWidth: 1, borderBottomColor: ShopColors.line },
  cartImage: { width: 103, height: 123, backgroundColor: ShopColors.soft },
  cartInfo: { flex: 1, minWidth: 0, justifyContent: 'space-between', paddingVertical: 2 },
  cartBrand: { color: ShopColors.muted, fontSize: 10, fontWeight: '600', letterSpacing: 0.6 },
  cartName: { marginTop: 4, color: ShopColors.ink, fontSize: 14, fontWeight: '600' },
  variantText: { marginTop: 5, color: ShopColors.muted, fontSize: 11 },
  cartBottom: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 7, marginTop: 8 },
  cartPrice: { color: ShopColors.ink, fontSize: 14, fontWeight: '700' },
  quantityStepper: { minHeight: 31, flexDirection: 'row', alignItems: 'center', borderWidth: 1, borderColor: ShopColors.line },
  stepButton: { width: 31, height: 30, alignItems: 'center', justifyContent: 'center' },
  stepText: { color: ShopColors.ink, fontSize: 17 },
  quantity: { minWidth: 20, color: ShopColors.ink, textAlign: 'center', fontSize: 12, fontWeight: '600' },
  summary: { marginTop: 24, padding: 17, backgroundColor: ShopColors.white },
  summaryTitle: { marginBottom: 12, color: ShopColors.ink, fontFamily: 'serif', fontSize: 21 },
  summaryLine: { minHeight: 31, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  summaryLabel: { color: ShopColors.muted, fontSize: 12 },
  summaryValue: { color: ShopColors.ink, fontSize: 12, fontWeight: '600' },
  summaryDivider: { height: 1, marginVertical: 6, backgroundColor: ShopColors.line },
  summaryStrong: { color: ShopColors.ink, fontSize: 14, fontWeight: '700' },
  taxNote: { marginTop: 1, marginBottom: 17, color: ShopColors.muted, fontSize: 10 },
  secureNote: { marginTop: 12, color: ShopColors.muted, textAlign: 'center', fontSize: 10 },
  emptyState: { minHeight: 340, alignItems: 'center', justifyContent: 'center' },
  emptyIcon: { width: 65, height: 65, alignItems: 'center', justifyContent: 'center', backgroundColor: ShopColors.paleGreen },
  emptyBag: { color: ShopColors.green, fontSize: 34 },
  emptyTitle: { marginTop: 18, color: ShopColors.ink, fontFamily: 'serif', fontSize: 25 },
  emptyCopy: { marginTop: 7, color: ShopColors.muted, fontSize: 13 },
  emptyButton: { width: 220, marginTop: 20 },
  assuranceRow: { minHeight: 50, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 9 },
  assuranceText: { color: ShopColors.muted, fontSize: 10 },
  assuranceDot: { width: 3, height: 3, borderRadius: 2, backgroundColor: ShopColors.coral },
});