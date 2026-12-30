import {
  Tabs,
  TabList,
  TabTrigger,
  TabSlot,
  TabTriggerSlotProps,
  TabListProps,
} from 'expo-router/ui';
import type { Href } from 'expo-router';
import { SymbolView } from 'expo-symbols';
import type { ComponentProps } from 'react';
import { Pressable, View, StyleSheet, Text } from 'react-native';

import { ShopColors, shopIcons, type ShopSymbolName } from '@/components/shop-ui';

export default function AppTabs() {
  return (
    <Tabs>
      <TabSlot style={{ height: '100%' }} />
      <TabList asChild>
        <CustomTabList>
          <TabTrigger name="home" href="/" asChild>
            <TabButton label="Home" icon={shopIcons.home} />
          </TabTrigger>
          <TabTrigger name="explore" href="/explore" asChild>
            <TabButton label="Explore" icon={shopIcons.grid} />
          </TabTrigger>
          <TabTrigger name="wishlist" href={'/wishlist' as Href} asChild>
            <TabButton label="Saved" icon={shopIcons.heart} />
          </TabTrigger>
          <TabTrigger name="cart" href={'/cart' as Href} asChild>
            <TabButton label="Bag" icon={shopIcons.bag} />
          </TabTrigger>
          <TabTrigger name="account" href={'/account' as Href} asChild>
            <TabButton label="Account" icon={shopIcons.person} />
          </TabTrigger>
        </CustomTabList>
      </TabList>
    </Tabs>
  );
}

type TabButtonProps = Omit<TabTriggerSlotProps, 'ref'> & Pick<ComponentProps<typeof Pressable>, 'ref'>;

export function TabButton({ label, icon, isFocused, ...props }: TabButtonProps & { label: string; icon: ShopSymbolName }) {
  return (
    <Pressable {...props} style={({ pressed }) => [styles.tabButton, pressed && styles.pressed]}>
      <SymbolView
        tintColor={isFocused ? ShopColors.green : ShopColors.muted}
        name={icon}
        size={19}
      />
      <Text style={[styles.tabLabel, isFocused && styles.tabLabelSelected]}>{label}</Text>
      {isFocused ? <View style={styles.focusMark} /> : null}
    </Pressable>
  );
}

export function CustomTabList(props: TabListProps) {
  return (
    <View {...props} style={styles.tabListContainer}>
      {props.children}
    </View>
  );
}

const styles = StyleSheet.create({
  tabListContainer: {
    position: 'absolute',
    width: '100%',
    bottom: 0,
    paddingHorizontal: 12,
    paddingTop: 8,
    paddingBottom: 20,
    justifyContent: 'center',
    alignItems: 'center',
    flexDirection: 'row',
    backgroundColor: ShopColors.white,
    borderTopWidth: 1,
    borderTopColor: ShopColors.line,
  },
  tabButton: {
    minWidth: 58,
    minHeight: 48,
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 3,
  },
  pressed: {
    opacity: 0.7,
  },
  tabLabel: {
    color: ShopColors.muted,
    fontSize: 10,
  },
  tabLabelSelected: {
    color: ShopColors.green,
    fontWeight: '700',
  },
  focusMark: {
    position: 'absolute',
    bottom: 1,
    width: 16,
    height: 2,
    backgroundColor: ShopColors.lime,
  },
});
