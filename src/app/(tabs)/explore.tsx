import { useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import {
  Modal,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import {
  FilterPill,
  IconButton,
  ProductCard,
  pushRoute,
  ShopBackdrop,
  ShopColors,
  ShopIcon,
  shopIcons,
} from '@/components/shop-ui';
import { products, type ShopCategory } from '@/components/shop-store';

const categories = ['All', 'Women', 'Men', 'Kids', 'Girls', 'Shoes', 'Accessories'] as const;
const brands = [...new Set(products.map((product) => product.brand))];
type PriceBand = 'Any price' | 'Under $60' | '$60 - $100' | '$100+';

export default function ExploreScreen() {
  const params = useLocalSearchParams<{ category?: string }>();
  const requestedCategory = Array.isArray(params.category) ? params.category[0] : params.category;
  const [categoryOverride, setCategoryOverride] = useState<{ request: string | undefined; value: string } | null>(null);
  const [search, setSearch] = useState('');
  const [filterOpen, setFilterOpen] = useState(false);
  const [selectedBrands, setSelectedBrands] = useState<string[]>([]);
  const [priceBand, setPriceBand] = useState<PriceBand>('Any price');

  const category =
    categoryOverride && categoryOverride.request === requestedCategory
      ? categoryOverride.value
      : requestedCategory && categories.includes(requestedCategory as (typeof categories)[number])
        ? requestedCategory
        : 'All';

  const filteredProducts = products.filter((product) => {
    const matchesCategory = category === 'All' || product.category === (category as ShopCategory);
    const matchesSearch = `${product.name} ${product.brand} ${product.category}`
      .toLowerCase()
      .includes(search.trim().toLowerCase());
    const matchesBrand = selectedBrands.length === 0 || selectedBrands.includes(product.brand);
    const matchesPrice =
      priceBand === 'Any price' ||
      (priceBand === 'Under $60' && product.price < 60) ||
      (priceBand === '$60 - $100' && product.price >= 60 && product.price <= 100) ||
      (priceBand === '$100+' && product.price > 100);
    return matchesCategory && matchesSearch && matchesBrand && matchesPrice;
  });

  function toggleBrand(brand: string) {
    setSelectedBrands((current) =>
      current.includes(brand) ? current.filter((item) => item !== brand) : [...current, brand]
    );
  }

  function clearFilters() {
    setSelectedBrands([]);
    setPriceBand('Any price');
  }

  return (
    <SafeAreaView edges={['top']} style={styles.safeArea}>
      <ShopBackdrop />
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        <View style={styles.content}>
          <View style={styles.headingRow}>
            <View>
              <Text style={styles.eyebrow}>METRICSMART INFOLINE</Text>
              <Text style={styles.title}>Find your next{ '\n' }favourite.</Text>
            </View>
            <IconButton
              icon={shopIcons.bag}
              label="Open bag"
              onPress={() => pushRoute('/cart')}
            />
          </View>

          <View style={styles.searchBox}>
            <ShopIcon name={shopIcons.search} size={19} color={ShopColors.muted} />
            <TextInput
              accessibilityLabel="Search products and brands"
              value={search}
              onChangeText={setSearch}
              placeholder="Search clothing, shoes, brands..."
              placeholderTextColor={ShopColors.muted}
              returnKeyType="search"
              style={styles.searchInput}
            />
            {search.length > 0 ? (
              <Pressable accessibilityLabel="Clear search" onPress={() => setSearch('')}>
                <ShopIcon name={shopIcons.close} size={17} color={ShopColors.muted} />
              </Pressable>
            ) : null}
          </View>

          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.categoryRow}>
            {categories.map((item) => (
              <FilterPill
                key={item}
                label={item}
                selected={category === item}
                onPress={() => setCategoryOverride({ request: requestedCategory, value: item })}
              />
            ))}
          </ScrollView>

          <View style={styles.resultsRow}>
            <Text style={styles.resultCount}>{filteredProducts.length} pieces to love</Text>
            <Pressable
              accessibilityRole="button"
              onPress={() => setFilterOpen(true)}
              style={({ pressed }) => [styles.filterButton, pressed && styles.pressed]}>
              <ShopIcon name={shopIcons.filter} size={16} />
              <Text style={styles.filterLabel}>Filter</Text>
              {selectedBrands.length + (priceBand === 'Any price' ? 0 : 1) > 0 ? (
                <View style={styles.filterCount}>
                  <Text style={styles.filterCountText}>
                    {selectedBrands.length + (priceBand === 'Any price' ? 0 : 1)}
                  </Text>
                </View>
              ) : null}
            </Pressable>
          </View>

          {filteredProducts.length ? (
            <View style={styles.productGrid}>
              {filteredProducts.map((product) => <ProductCard key={product.id} product={product} />)}
            </View>
          ) : (
            <View style={styles.emptyState}>
              <Text style={styles.emptyTitle}>Nothing in this edit yet.</Text>
              <Text style={styles.emptyCopy}>Try another category or clear your filters.</Text>
              <Pressable onPress={() => { setSearch(''); setCategoryOverride({ request: requestedCategory, value: 'All' }); clearFilters(); }}>
                <Text style={styles.clearText}>Clear all filters</Text>
              </Pressable>
            </View>
          )}
        </View>
      </ScrollView>

      <Modal
        visible={filterOpen}
        animationType="slide"
        transparent
        onRequestClose={() => setFilterOpen(false)}>
        <View style={styles.modalRoot}>
          <Pressable style={styles.modalScrim} onPress={() => setFilterOpen(false)} />
          <View style={styles.filterSheet}>
            <View style={styles.sheetHandle} />
            <View style={styles.sheetHeader}>
              <Text style={styles.sheetTitle}>Refine your edit</Text>
              <Pressable accessibilityLabel="Close filters" onPress={() => setFilterOpen(false)}>
                <ShopIcon name={shopIcons.close} />
              </Pressable>
            </View>
            <Text style={styles.filterHeading}>Price</Text>
            <View style={styles.priceOptions}>
              {(['Any price', 'Under $60', '$60 - $100', '$100+'] as PriceBand[]).map((option) => (
                <FilterPill
                  key={option}
                  label={option}
                  selected={priceBand === option}
                  onPress={() => setPriceBand(option)}
                />
              ))}
            </View>
            <Text style={[styles.filterHeading, styles.brandHeading]}>Brands</Text>
            {brands.map((brand) => {
              const checked = selectedBrands.includes(brand);
              return (
                <Pressable
                  key={brand}
                  accessibilityRole="checkbox"
                  accessibilityState={{ checked }}
                  onPress={() => toggleBrand(brand)}
                  style={styles.brandOption}>
                  <Text style={styles.brandName}>{brand}</Text>
                  <View style={[styles.checkbox, checked && styles.checkboxChecked]}>
                    {checked ? <Text style={styles.checkboxMark}>✓</Text> : null}
                  </View>
                </Pressable>
              );
            })}
            <View style={styles.sheetActions}>
              <Pressable onPress={clearFilters} style={styles.clearButton}>
                <Text style={styles.clearButtonText}>Clear</Text>
              </Pressable>
              <Pressable onPress={() => setFilterOpen(false)} style={styles.applyButton}>
                <Text style={styles.applyButtonText}>Show {filteredProducts.length} items</Text>
              </Pressable>
            </View>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: ShopColors.paper },
  scrollContent: { paddingBottom: 105 },
  content: { width: '100%', maxWidth: 760, alignSelf: 'center', paddingHorizontal: 18 },
  headingRow: { minHeight: 110, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  eyebrow: { color: ShopColors.green, fontSize: 9, fontWeight: '700', letterSpacing: 1.2 },
  title: { marginTop: 5, color: ShopColors.ink, fontFamily: 'serif', fontSize: 31, lineHeight: 34 },
  searchBox: {
    minHeight: 50,
    paddingHorizontal: 13,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 9,
    borderWidth: 1,
    borderColor: ShopColors.line,
    backgroundColor: ShopColors.white,
  },
  searchInput: { flex: 1, minWidth: 0, color: ShopColors.ink, fontSize: 13, paddingVertical: 10 },
  categoryRow: { gap: 8, paddingTop: 16, paddingBottom: 14 },
  resultsRow: { minHeight: 48, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  resultCount: { color: ShopColors.muted, fontSize: 12 },
  filterButton: { minHeight: 38, paddingHorizontal: 12, flexDirection: 'row', alignItems: 'center', gap: 7, backgroundColor: ShopColors.white, borderWidth: 1, borderColor: ShopColors.line },
  filterLabel: { color: ShopColors.ink, fontSize: 12, fontWeight: '600' },
  filterCount: { width: 18, height: 18, alignItems: 'center', justifyContent: 'center', borderRadius: 9, backgroundColor: ShopColors.lime },
  filterCountText: { color: ShopColors.ink, fontSize: 10, fontWeight: '700' },
  productGrid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', paddingTop: 5 },
  emptyState: { minHeight: 310, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 24 },
  emptyTitle: { color: ShopColors.ink, fontFamily: 'serif', fontSize: 24 },
  emptyCopy: { marginTop: 8, color: ShopColors.muted, textAlign: 'center', fontSize: 13, lineHeight: 19 },
  clearText: { marginTop: 16, color: ShopColors.green, fontSize: 13, fontWeight: '700' },
  pressed: { opacity: 0.72 },
  modalRoot: { flex: 1, justifyContent: 'flex-end' },
  modalScrim: { ...StyleSheet.absoluteFill, backgroundColor: 'rgba(22, 27, 24, 0.4)' },
  filterSheet: { paddingTop: 10, paddingHorizontal: 20, paddingBottom: 30, backgroundColor: ShopColors.paper },
  sheetHandle: { width: 36, height: 4, alignSelf: 'center', marginBottom: 17, backgroundColor: '#C8C9C1' },
  sheetHeader: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 24 },
  sheetTitle: { color: ShopColors.ink, fontFamily: 'serif', fontSize: 25 },
  filterHeading: { marginBottom: 12, color: ShopColors.ink, fontSize: 14, fontWeight: '700' },
  priceOptions: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  brandHeading: { marginTop: 25 },
  brandOption: { minHeight: 43, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', borderBottomWidth: 1, borderBottomColor: ShopColors.line },
  brandName: { color: ShopColors.ink, fontSize: 13 },
  checkbox: { width: 21, height: 21, alignItems: 'center', justifyContent: 'center', borderWidth: 1, borderColor: '#AEB1A8' },
  checkboxChecked: { backgroundColor: ShopColors.green, borderColor: ShopColors.green },
  checkboxMark: { color: ShopColors.white, fontSize: 13, fontWeight: '700' },
  sheetActions: { flexDirection: 'row', alignItems: 'center', gap: 12, marginTop: 23 },
  clearButton: { minHeight: 50, minWidth: 74, alignItems: 'center', justifyContent: 'center', borderWidth: 1, borderColor: ShopColors.line },
  clearButtonText: { color: ShopColors.ink, fontSize: 13, fontWeight: '600' },
  applyButton: { flex: 1, minHeight: 50, alignItems: 'center', justifyContent: 'center', backgroundColor: ShopColors.green },
  applyButtonText: { color: ShopColors.white, fontSize: 14, fontWeight: '700' },
});