import { router } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useState } from 'react';

import { BackButton, replaceRoute, ShopBackdrop, ShopColors, ShopIcon, type ShopSymbolName } from '@/components/shop-ui';
import { formatPrice, useShop } from '@/components/shop-store';

const paymentOptions = [
  { name: 'Card ending in 4242', detail: 'Visa / expires 08/28', icon: { ios: 'creditcard', android: 'credit_card', web: 'credit_card' } },
  { name: 'Apple Pay', detail: 'Fast, secure checkout', icon: { ios: 'apple.logo', android: 'payments', web: 'payments' } },
  { name: 'PayPal', detail: 'Pay with your PayPal account', icon: { ios: 'p.circle', android: 'account_balance_wallet', web: 'account_balance_wallet' } },
  { name: 'Pay on delivery', detail: 'Cash or card when it arrives', icon: { ios: 'banknote', android: 'payments', web: 'payments' } },
] satisfies { name: string; detail: string; icon: ShopSymbolName }[];

export default function CheckoutScreen() {
  const { cart, subtotal, paymentMethod, setPaymentMethod, placeOrder } = useShop();
  const [deliveryType, setDeliveryType] = useState<'Standard' | 'Express'>('Standard');
  const [addressVisible, setAddressVisible] = useState(false);
  const delivery = deliveryType === 'Express' ? 14 : subtotal >= 150 ? 0 : 8;
  const total = subtotal + delivery;

  function submitOrder() {
    if (!cart.length) {
      router.replace('/explore');
      return;
    }
    placeOrder(delivery);
    replaceRoute('/order-confirmation');
  }

  return (
    <SafeAreaView edges={['top', 'bottom']} style={styles.safeArea}>
      <ShopBackdrop />
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        <View style={styles.content}>
          <View style={styles.header}>
            <BackButton />
            <Text style={styles.headerTitle}>Checkout</Text>
            <View style={styles.lock}><Text style={styles.lockText}>SECURE</Text></View>
          </View>

          {!cart.length ? (
            <View style={styles.emptyState}>
              <Text style={styles.title}>Your bag is empty.</Text>
              <Pressable onPress={() => router.replace('/explore')} style={styles.backLink}>
                <Text style={styles.backLinkText}>Find something good  →</Text>
              </Pressable>
            </View>
          ) : (
            <>
              <Text style={styles.stepLine}>01  DELIVERY  <Text style={styles.stepDivider}>/</Text>  02  PAYMENT  <Text style={styles.stepDivider}>/</Text>  03  REVIEW</Text>

              <View style={styles.sectionHeader}>
                <Text style={styles.sectionTitle}>Delivery address</Text>
                <Pressable onPress={() => setAddressVisible((visible) => !visible)}>
                  <Text style={styles.changeLink}>{addressVisible ? 'Done' : 'Change'}</Text>
                </Pressable>
              </View>
              <Pressable style={styles.addressCard}>
                <View style={styles.radioOuter}><View style={styles.radioInner} /></View>
                <View style={styles.addressCopy}>
                  <Text style={styles.addressName}>Maya Chen  <Text style={styles.addressTag}>HOME</Text></Text>
                  <Text style={styles.addressText}>14 Garden Street, Apt 3B{ '\n' }Brooklyn, NY 11222</Text>
                  <Text style={styles.addressText}>+1 (917) 555-0182</Text>
                </View>
                <ShopIcon name={{ ios: 'mappin.and.ellipse', android: 'location_on', web: 'location_on' }} size={17} color={ShopColors.green} />
              </Pressable>
              {addressVisible ? (
                <View style={styles.addressAlternate}>
                  <Text style={styles.addressName}>Add another address</Text>
                  <Text style={styles.addressText}>Address management is a local preview.</Text>
                </View>
              ) : null}

              <Text style={[styles.sectionTitle, styles.deliveryTitle]}>Delivery speed</Text>
              <View style={styles.deliveryOptions}>
                <ChoiceRow
                  title="Standard"
                  detail="3–5 business days"
                  value={subtotal >= 150 ? 'Free' : formatPrice(8)}
                  selected={deliveryType === 'Standard'}
                  onPress={() => setDeliveryType('Standard')}
                />
                <ChoiceRow
                  title="Express"
                  detail="1–2 business days"
                  value={formatPrice(14)}
                  selected={deliveryType === 'Express'}
                  onPress={() => setDeliveryType('Express')}
                />
              </View>

              <View style={styles.sectionHeader}>
                <Text style={styles.sectionTitle}>Payment method</Text>
                <Pressable><Text style={styles.changeLink}>Add new</Text></Pressable>
              </View>
              <View style={styles.paymentOptions}>
                {paymentOptions.map((option) => (
                  <Pressable
                    key={option.name}
                    accessibilityRole="radio"
                    accessibilityState={{ selected: paymentMethod === option.name }}
                    onPress={() => setPaymentMethod(option.name)}
                    style={[styles.paymentOption, paymentMethod === option.name && styles.paymentOptionSelected]}>
                    <View style={styles.paymentIcon}>
                      <ShopIcon name={option.icon} size={18} color={ShopColors.green} />
                    </View>
                    <View style={styles.paymentCopy}>
                      <Text style={styles.paymentName}>{option.name}</Text>
                      <Text style={styles.paymentDetail}>{option.detail}</Text>
                    </View>
                    <View style={[styles.radioOuter, paymentMethod === option.name && styles.radioOuterSelected]}>
                      {paymentMethod === option.name ? <View style={styles.radioInner} /> : null}
                    </View>
                  </Pressable>
                ))}
              </View>

              <View style={styles.summary}>
                <Text style={styles.sectionTitle}>Order summary</Text>
                <SummaryLine label={`Items (${cart.reduce((count, line) => count + line.quantity, 0)})`} value={formatPrice(subtotal)} />
                <SummaryLine label={`${deliveryType} delivery`} value={delivery === 0 ? 'Free' : formatPrice(delivery)} />
                <View style={styles.divider} />
                <SummaryLine label="Total" value={formatPrice(total)} strong />
              </View>

              <Text style={styles.demoNote}>Payment selection preview only. No real payment is processed.</Text>
              <Pressable onPress={submitOrder} style={({ pressed }) => [styles.placeButton, pressed && styles.pressed]}>
                <Text style={styles.placeButtonText}>Place order  ·  {formatPrice(total)}</Text>
                <ShopIcon name={{ ios: 'arrow.right', android: 'arrow_forward', web: 'arrow_forward' }} color={ShopColors.ink} size={18} />
              </Pressable>
              <Text style={styles.terms}>By placing your order, you agree to our terms and returns policy.</Text>
            </>
          )}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

function ChoiceRow({
  title,
  detail,
  value,
  selected,
  onPress,
}: {
  title: string;
  detail: string;
  value: string;
  selected: boolean;
  onPress: () => void;
}) {
  return (
    <Pressable onPress={onPress} style={[styles.choiceRow, selected && styles.choiceRowSelected]}>
      <View style={[styles.radioOuter, selected && styles.radioOuterSelected]}>
        {selected ? <View style={styles.radioInner} /> : null}
      </View>
      <View style={styles.choiceCopy}>
        <Text style={styles.choiceTitle}>{title}</Text>
        <Text style={styles.choiceDetail}>{detail}</Text>
      </View>
      <Text style={styles.choiceValue}>{value}</Text>
    </Pressable>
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
  scrollContent: { paddingBottom: 25 },
  content: { width: '100%', maxWidth: 680, alignSelf: 'center', paddingHorizontal: 18 },
  header: { minHeight: 66, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  headerTitle: { color: ShopColors.ink, fontFamily: 'serif', fontSize: 22 },
  lock: { minWidth: 51, minHeight: 28, alignItems: 'center', justifyContent: 'center', backgroundColor: ShopColors.paleGreen },
  lockText: { color: ShopColors.green, fontSize: 8, fontWeight: '800', letterSpacing: 0.7 },
  stepLine: { marginTop: 11, marginBottom: 24, color: ShopColors.green, fontSize: 9, fontWeight: '700', letterSpacing: 0.7 },
  stepDivider: { color: '#B7B8AF' },
  sectionHeader: { minHeight: 35, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  sectionTitle: { color: ShopColors.ink, fontFamily: 'serif', fontSize: 21 },
  changeLink: { color: ShopColors.green, fontSize: 12, fontWeight: '700' },
  addressCard: { minHeight: 106, marginTop: 7, padding: 13, flexDirection: 'row', alignItems: 'flex-start', gap: 11, borderWidth: 1, borderColor: ShopColors.green, backgroundColor: ShopColors.white },
  radioOuter: { width: 19, height: 19, marginTop: 1, alignItems: 'center', justifyContent: 'center', borderWidth: 1, borderColor: '#AEB1A8', borderRadius: 10 },
  radioOuterSelected: { borderColor: ShopColors.green },
  radioInner: { width: 9, height: 9, borderRadius: 5, backgroundColor: ShopColors.green },
  addressCopy: { flex: 1 },
  addressName: { color: ShopColors.ink, fontSize: 12, fontWeight: '700' },
  addressTag: { color: ShopColors.green, fontSize: 8, fontWeight: '700' },
  addressText: { marginTop: 5, color: ShopColors.muted, fontSize: 11, lineHeight: 16 },
  addressAlternate: { minHeight: 58, padding: 13, borderWidth: 1, borderColor: ShopColors.line, backgroundColor: ShopColors.white },
  deliveryTitle: { marginTop: 22, marginBottom: 8 },
  deliveryOptions: { gap: 7 },
  choiceRow: { minHeight: 65, paddingHorizontal: 12, flexDirection: 'row', alignItems: 'center', gap: 10, borderWidth: 1, borderColor: ShopColors.line, backgroundColor: ShopColors.white },
  choiceRowSelected: { borderColor: ShopColors.green },
  choiceCopy: { flex: 1 },
  choiceTitle: { color: ShopColors.ink, fontSize: 12, fontWeight: '700' },
  choiceDetail: { marginTop: 3, color: ShopColors.muted, fontSize: 10 },
  choiceValue: { color: ShopColors.ink, fontSize: 12, fontWeight: '600' },
  paymentOptions: { marginTop: 6, backgroundColor: ShopColors.white },
  paymentOption: { minHeight: 63, paddingHorizontal: 11, flexDirection: 'row', alignItems: 'center', gap: 10, borderBottomWidth: 1, borderBottomColor: ShopColors.line },
  paymentOptionSelected: { backgroundColor: '#F5F8F1' },
  paymentIcon: { width: 34, height: 34, alignItems: 'center', justifyContent: 'center', backgroundColor: ShopColors.paleGreen },
  paymentCopy: { flex: 1 },
  paymentName: { color: ShopColors.ink, fontSize: 12, fontWeight: '600' },
  paymentDetail: { marginTop: 3, color: ShopColors.muted, fontSize: 10 },
  summary: { marginTop: 21, padding: 15, backgroundColor: ShopColors.white },
  summaryLine: { minHeight: 30, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  summaryLabel: { color: ShopColors.muted, fontSize: 12 },
  summaryValue: { color: ShopColors.ink, fontSize: 12, fontWeight: '600' },
  divider: { height: 1, marginVertical: 6, backgroundColor: ShopColors.line },
  summaryStrong: { color: ShopColors.ink, fontSize: 15, fontWeight: '700' },
  demoNote: { marginTop: 13, color: ShopColors.muted, textAlign: 'center', fontSize: 10 },
  placeButton: { minHeight: 54, marginTop: 13, paddingHorizontal: 17, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', backgroundColor: ShopColors.lime },
  placeButtonText: { color: ShopColors.ink, fontSize: 14, fontWeight: '800' },
  pressed: { opacity: 0.75 },
  terms: { marginTop: 10, color: ShopColors.muted, fontSize: 9, lineHeight: 15, textAlign: 'center' },
  emptyState: { minHeight: 360, alignItems: 'center', justifyContent: 'center' },
  title: { color: ShopColors.ink, fontFamily: 'serif', fontSize: 25 },
  backLink: { marginTop: 13 },
  backLinkText: { color: ShopColors.green, fontSize: 13, fontWeight: '700' },
});