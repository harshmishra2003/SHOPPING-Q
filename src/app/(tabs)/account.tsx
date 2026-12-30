import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { pushRoute, ShopBackdrop, ShopColors, ShopIcon, type ShopSymbolName } from '@/components/shop-ui';
import { useShop } from '@/components/shop-store';

const menuItems = [
  { title: 'Orders & bookings', detail: 'Track a delivery or revisit a past order', icon: { ios: 'shippingbox', android: 'local_shipping', web: 'local_shipping' }, route: '/order-confirmation' },
  { title: 'Delivery addresses', detail: 'Manage where your good things go', icon: { ios: 'mappin.and.ellipse', android: 'location_on', web: 'location_on' }, route: '/checkout' },
  { title: 'Payment preferences', detail: 'Your saved ways to pay', icon: { ios: 'creditcard', android: 'credit_card', web: 'credit_card' }, route: '/checkout' },
] satisfies { title: string; detail: string; icon: ShopSymbolName; route: string }[];

export default function AccountScreen() {
  const { lastOrder } = useShop();

  return (
    <SafeAreaView edges={['top']} style={styles.safeArea}>
      <ShopBackdrop />
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        <View style={styles.content}>
          <Text style={styles.eyebrow}>YOUR METRICSMART INFOLINE</Text>
          <View style={styles.profile}>
            <View style={styles.avatar}><Text style={styles.avatarText}>MC</Text></View>
            <View style={styles.profileCopy}>
              <Text style={styles.name}>Maya Chen</Text>
              <Text style={styles.email}>maya.chen@email.com</Text>
            </View>
            <Pressable accessibilityLabel="Edit profile" style={styles.editButton}>
              <ShopIcon name={{ ios: 'pencil', android: 'edit', web: 'edit' }} size={17} />
            </Pressable>
          </View>

          <View style={styles.memberStrip}>
            <View>
              <Text style={styles.memberLabel}>THE GOOD COMPANY</Text>
              <Text style={styles.memberTitle}>Member since 2024</Text>
            </View>
            <View style={styles.memberBadge}><Text style={styles.memberBadgeText}>01</Text></View>
          </View>

          {lastOrder ? (
            <Pressable onPress={() => pushRoute('/order-confirmation')} style={styles.orderCard}>
              <View style={styles.orderTop}>
                <Text style={styles.orderEyebrow}>MOST RECENT ORDER</Text>
                <Text style={styles.orderStatus}>ON ITS WAY</Text>
              </View>
              <Text style={styles.orderId}>{lastOrder.orderNumber}</Text>
              <Text style={styles.orderTotal}>{lastOrder.lines.length} pieces · ${lastOrder.total.toFixed(2)}</Text>
            </Pressable>
          ) : null}

          <Text style={styles.sectionTitle}>Your account</Text>
          <View style={styles.menu}>
            {menuItems.map((item) => (
              <Pressable key={item.title} onPress={() => pushRoute(item.route)} style={styles.menuRow}>
                <View style={styles.menuIcon}>
                  <ShopIcon name={item.icon} size={17} color={ShopColors.green} />
                </View>
                <View style={styles.menuCopy}>
                  <Text style={styles.menuTitle}>{item.title}</Text>
                  <Text style={styles.menuDetail}>{item.detail}</Text>
                </View>
                <ShopIcon name={{ ios: 'chevron.right', android: 'chevron_right', web: 'chevron_right' }} size={15} color={ShopColors.muted} />
              </Pressable>
            ))}
          </View>

          <View style={styles.helpBlock}>
            <Text style={styles.helpTitle}>Need a hand?</Text>
            <Text style={styles.helpCopy}>Our team is here for sizing, delivery, or anything in between.</Text>
            <Pressable style={styles.helpLink}>
              <Text style={styles.helpLinkText}>Talk to our team  →</Text>
            </Pressable>
          </View>
          <Text style={styles.version}>METRICSMART INFOLINE  /  VERSION 1.0</Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: ShopColors.paper },
  scrollContent: { paddingBottom: 100 },
  content: { width: '100%', maxWidth: 700, alignSelf: 'center', paddingHorizontal: 18, paddingTop: 22 },
  eyebrow: { color: ShopColors.green, fontSize: 9, fontWeight: '700', letterSpacing: 1.2 },
  profile: { minHeight: 110, flexDirection: 'row', alignItems: 'center', gap: 13, borderBottomWidth: 1, borderBottomColor: ShopColors.line },
  avatar: { width: 58, height: 58, alignItems: 'center', justifyContent: 'center', borderRadius: 29, backgroundColor: '#D7A28D' },
  avatarText: { color: ShopColors.white, fontFamily: 'serif', fontSize: 20 },
  profileCopy: { flex: 1 },
  name: { color: ShopColors.ink, fontFamily: 'serif', fontSize: 24 },
  email: { marginTop: 3, color: ShopColors.muted, fontSize: 12 },
  editButton: { width: 39, height: 39, alignItems: 'center', justifyContent: 'center', backgroundColor: ShopColors.white },
  memberStrip: { minHeight: 84, marginTop: 17, paddingHorizontal: 16, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', backgroundColor: ShopColors.green },
  memberLabel: { color: ShopColors.lime, fontSize: 9, fontWeight: '700', letterSpacing: 1 },
  memberTitle: { marginTop: 5, color: ShopColors.white, fontSize: 13, fontWeight: '600' },
  memberBadge: { width: 40, height: 40, alignItems: 'center', justifyContent: 'center', borderRadius: 20, borderWidth: 1, borderColor: 'rgba(255,255,255,0.5)' },
  memberBadgeText: { color: ShopColors.lime, fontFamily: 'serif', fontSize: 16 },
  orderCard: { marginTop: 17, padding: 15, backgroundColor: ShopColors.white },
  orderTop: { flexDirection: 'row', justifyContent: 'space-between' },
  orderEyebrow: { color: ShopColors.muted, fontSize: 9, fontWeight: '700', letterSpacing: 0.8 },
  orderStatus: { color: ShopColors.green, fontSize: 9, fontWeight: '700' },
  orderId: { marginTop: 9, color: ShopColors.ink, fontSize: 14, fontWeight: '700' },
  orderTotal: { marginTop: 4, color: ShopColors.muted, fontSize: 11 },
  sectionTitle: { marginTop: 29, marginBottom: 8, color: ShopColors.ink, fontFamily: 'serif', fontSize: 23 },
  menu: { backgroundColor: ShopColors.white },
  menuRow: { minHeight: 72, paddingHorizontal: 12, flexDirection: 'row', alignItems: 'center', gap: 11, borderBottomWidth: 1, borderBottomColor: ShopColors.line },
  menuIcon: { width: 36, height: 36, alignItems: 'center', justifyContent: 'center', backgroundColor: ShopColors.paleGreen },
  menuCopy: { flex: 1, minWidth: 0 },
  menuTitle: { color: ShopColors.ink, fontSize: 13, fontWeight: '600' },
  menuDetail: { marginTop: 3, color: ShopColors.muted, fontSize: 10 },
  helpBlock: { marginTop: 20, padding: 17, backgroundColor: ShopColors.paleGreen },
  helpTitle: { color: ShopColors.ink, fontFamily: 'serif', fontSize: 21 },
  helpCopy: { marginTop: 5, color: ShopColors.muted, fontSize: 12, lineHeight: 18 },
  helpLink: { alignSelf: 'flex-start', marginTop: 13 },
  helpLinkText: { color: ShopColors.green, fontSize: 12, fontWeight: '700' },
  version: { paddingVertical: 24, color: ShopColors.muted, textAlign: 'center', fontSize: 8, letterSpacing: 1 },
});