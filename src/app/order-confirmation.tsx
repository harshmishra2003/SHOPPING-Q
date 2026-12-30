import { router } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { replaceRoute, ShopBackdrop, ShopColors } from '@/components/shop-ui';
import { formatPrice, products, useShop } from '@/components/shop-store';

export default function OrderConfirmationScreen() {
  const { lastOrder } = useShop();

  return (
    <SafeAreaView edges={['top', 'bottom']} style={styles.safeArea}>
      <ShopBackdrop />
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.content}>
          <View style={styles.confirmMark}><Text style={styles.check}>✓</Text></View>
          <Text style={styles.eyebrow}>A VERY GOOD CHOICE</Text>
          <Text style={styles.title}>{lastOrder ? 'It is officially yours.' : 'Your next favourite is out there.'}</Text>
          <Text style={styles.copy}>
            {lastOrder
              ? 'We have your order. A confirmation is on its way, and your pieces will be with you soon.'
              : 'Take a look through the edit and find something made for you.'}
          </Text>

          {lastOrder ? (
            <View style={styles.receipt}>
              <View style={styles.receiptHead}>
                <Text style={styles.receiptLabel}>ORDER NUMBER</Text>
                <Text style={styles.orderNumber}>{lastOrder.orderNumber}</Text>
              </View>
              {lastOrder.lines.map((line) => {
                const product = products.find((item) => item.id === line.productId);
                if (!product) return null;
                return (
                  <View key={`${line.productId}-${line.size}-${line.color}`} style={styles.receiptLine}>
                    <View style={styles.receiptProduct}>
                      <Text style={styles.itemName}>{product.name}  × {line.quantity}</Text>
                      <Text style={styles.itemVariant}>{line.color} / Size {line.size}</Text>
                    </View>
                    <Text style={styles.itemPrice}>{formatPrice(product.price * line.quantity)}</Text>
                  </View>
                );
              })}
              <View style={styles.receiptLine}>
                <Text style={styles.summaryLabel}>Delivery</Text>
                <Text style={styles.summaryValue}>{lastOrder.delivery ? formatPrice(lastOrder.delivery) : 'Free'}</Text>
              </View>
              <View style={styles.receiptLine}>
                <Text style={styles.summaryLabel}>Paid with</Text>
                <Text style={styles.summaryValue}>{lastOrder.paymentMethod}</Text>
              </View>
              <View style={styles.divider} />
              <View style={styles.receiptLine}>
                <Text style={styles.totalLabel}>Order total</Text>
                <Text style={styles.totalValue}>{formatPrice(lastOrder.total)}</Text>
              </View>
              <View style={styles.deliveryNote}>
                <Text style={styles.deliveryTitle}>Estimated delivery</Text>
                <Text style={styles.deliveryDate}>3–5 business days</Text>
              </View>
            </View>
          ) : null}

          <Pressable onPress={() => router.replace('/explore')} style={styles.continueButton}>
            <Text style={styles.continueText}>Continue exploring</Text>
            <Text style={styles.continueArrow}>→</Text>
          </Pressable>
          {lastOrder ? (
            <Pressable onPress={() => replaceRoute('/account')} style={styles.secondaryButton}>
              <Text style={styles.secondaryText}>View your account</Text>
            </Pressable>
          ) : null}
          <Text style={styles.brand}>METRICSMART INFOLINE</Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: ShopColors.paper },
  scrollContent: { flexGrow: 1, justifyContent: 'center', paddingVertical: 25 },
  content: { width: '100%', maxWidth: 560, alignSelf: 'center', alignItems: 'center', paddingHorizontal: 22 },
  confirmMark: { width: 58, height: 58, alignItems: 'center', justifyContent: 'center', borderRadius: 29, backgroundColor: ShopColors.lime },
  check: { color: ShopColors.green, fontSize: 29, fontWeight: '500' },
  eyebrow: { marginTop: 19, color: ShopColors.green, fontSize: 9, fontWeight: '700', letterSpacing: 1.3 },
  title: { maxWidth: 360, marginTop: 8, color: ShopColors.ink, textAlign: 'center', fontFamily: 'serif', fontSize: 32, lineHeight: 37 },
  copy: { maxWidth: 350, marginTop: 9, color: ShopColors.muted, textAlign: 'center', fontSize: 13, lineHeight: 20 },
  receipt: { width: '100%', marginTop: 23, padding: 17, backgroundColor: ShopColors.white },
  receiptHead: { paddingBottom: 12, borderBottomWidth: 1, borderBottomColor: ShopColors.line },
  receiptLabel: { color: ShopColors.muted, fontSize: 9, fontWeight: '700', letterSpacing: 1 },
  orderNumber: { marginTop: 4, color: ShopColors.ink, fontSize: 14, fontWeight: '700' },
  receiptLine: { minHeight: 42, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 10 },
  receiptProduct: { flex: 1, paddingVertical: 8 },
  itemName: { color: ShopColors.ink, fontSize: 11, fontWeight: '600' },
  itemVariant: { marginTop: 3, color: ShopColors.muted, fontSize: 10 },
  itemPrice: { color: ShopColors.ink, fontSize: 11, fontWeight: '600' },
  summaryLabel: { color: ShopColors.muted, fontSize: 11 },
  summaryValue: { color: ShopColors.ink, fontSize: 10, fontWeight: '600' },
  divider: { height: 1, marginTop: 5, backgroundColor: ShopColors.line },
  totalLabel: { color: ShopColors.ink, fontSize: 13, fontWeight: '700' },
  totalValue: { color: ShopColors.ink, fontSize: 15, fontWeight: '700' },
  deliveryNote: { minHeight: 60, marginTop: 8, paddingHorizontal: 11, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', backgroundColor: ShopColors.paleGreen },
  deliveryTitle: { color: ShopColors.green, fontSize: 11, fontWeight: '600' },
  deliveryDate: { color: ShopColors.green, fontSize: 10 },
  continueButton: { width: '100%', minHeight: 52, marginTop: 17, paddingHorizontal: 17, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', backgroundColor: ShopColors.green },
  continueText: { color: ShopColors.white, fontSize: 13, fontWeight: '700' },
  continueArrow: { color: ShopColors.lime, fontSize: 19 },
  secondaryButton: { minHeight: 43, justifyContent: 'center' },
  secondaryText: { color: ShopColors.green, fontSize: 12, fontWeight: '700' },
  brand: { marginTop: 18, color: ShopColors.muted, fontSize: 8, fontWeight: '700', letterSpacing: 1.3 },
});