import { Image } from 'expo-image';
import { Platform, StyleSheet, ScrollView, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons, FontAwesome5 } from '@expo/vector-icons';
import { useState } from 'react';

import { HelloWave } from '@/components/hello-wave';
import ParallaxScrollView from '@/components/parallax-scroll-view';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Link } from 'expo-router';

// Mock data for demonstration
const dashboardData = {
  totalProducts: 125,
  totalCustomers: 48,
  totalSuppliers: 12,
  totalOrders: 89,
  ordersByStatus: {
    pending: 15,
    processing: 22,
    shipped: 18,
    completed: 30,
    cancelled: 4
  },
  monthlyRevenue: 12500.00,
  monthlyExpenses: 8200.00,
  monthlyRevenueChange: 5.2,
  monthlyExpenseChange: 2.8,
  recentSales: [
    { id: 1, customer: 'John Doe', date: '2023-05-15', total: 1250.00 },
    { id: 2, customer: 'Jane Smith', date: '2023-05-14', total: 850.00 },
    { id: 3, customer: 'Bob Johnson', date: '2023-05-13', total: 1500.00 },
  ],
  lowStockProducts: [
    { id: 1, name: 'Product A', quantity: 5, unit: 'pcs' },
    { id: 2, name: 'Product B', quantity: 3, unit: 'boxes' },
  ]
};

export default function HomeScreen() {
  const insets = useSafeAreaInsets();
  const [selectedMonth, setSelectedMonth] = useState('May 2023');
  
  // Calculate monthly profit
  const monthlyProfit = dashboardData.monthlyRevenue - dashboardData.monthlyExpenses;
  const profitMargin = (dashboardData.monthlyRevenue > 0) 
    ? (monthlyProfit / dashboardData.monthlyRevenue) * 100 
    : 0;

  return (
    <ParallaxScrollView
      headerBackgroundColor={{ light: '#A1CEDC', dark: '#1D3D47' }}
      >
      <ThemedView style={styles.titleContainer}>
        <ThemedText type="title">Dashboard</ThemedText>
        <HelloWave />
      </ThemedView>

      {/* Stats Cards Row */}
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.statsScrollView}>
        <StatCard 
          title="Products" 
          value={dashboardData.totalProducts} 
          icon="box" 
          color="#4e73df"
        />
        <StatCard 
          title="Customers" 
          value={dashboardData.totalCustomers} 
          icon="users" 
          color="#1cc88a"
        />
        <StatCard 
          title="Suppliers" 
          value={dashboardData.totalSuppliers} 
          icon="truck" 
          color="#36b9cc"
        />
        <StatCard 
          title="Orders" 
          value={dashboardData.totalOrders} 
          icon="shopping-cart" 
          color="#f6c23e"
        />
      </ScrollView>

      {/* Order Status Cards */}
      <ThemedText type="subtitle" style={styles.sectionTitle}>Order Status</ThemedText>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.statsScrollView}>
        <StatusCard title="Pending" value={dashboardData.ordersByStatus.pending} color="#f6c23e" />
        <StatusCard title="Processing" value={dashboardData.ordersByStatus.processing} color="#4e73df" />
        <StatusCard title="Shipped" value={dashboardData.ordersByStatus.shipped} color="#36b9cc" />
        <StatusCard title="Completed" value={dashboardData.ordersByStatus.completed} color="#1cc88a" />
        <StatusCard title="Cancelled" value={dashboardData.ordersByStatus.cancelled} color="#e74a3b" />
      </ScrollView>

      {/* Monthly Financial Overview */}
      <ThemedView style={styles.sectionHeader}>
        <ThemedText type="subtitle">Monthly Financial Overview</ThemedText>
        <ThemedText style={styles.monthSelector}>{selectedMonth} ▼</ThemedText>
      </ThemedView>

      <ThemedView style={styles.financialCard}>
        <ThemedView style={styles.financialRow}>
          <ThemedText>Revenue</ThemedText>
          <ThemedView style={styles.valueContainer}>
            <ThemedText type="defaultSemiBold">${dashboardData.monthlyRevenue.toFixed(2)}</ThemedText>
            <ThemedText style={styles.changePositive}>
              <Ionicons name="arrow-up" size={12} /> {dashboardData.monthlyRevenueChange}%
            </ThemedText>
          </ThemedView>
        </ThemedView>
        
        <ThemedView style={styles.financialRow}>
          <ThemedText>Expenses</ThemedText>
          <ThemedView style={styles.valueContainer}>
            <ThemedText type="defaultSemiBold">${dashboardData.monthlyExpenses.toFixed(2)}</ThemedText>
            <ThemedText style={styles.changeNegative}>
              <Ionicons name="arrow-up" size={12} /> {dashboardData.monthlyExpenseChange}%
            </ThemedText>
          </ThemedView>
        </ThemedView>
        
        <ThemedView style={styles.financialRow}>
          <ThemedText>Net Profit</ThemedText>
          <ThemedView style={styles.valueContainer}>
            <ThemedText type="defaultSemiBold">${monthlyProfit.toFixed(2)}</ThemedText>
            <ThemedText style={monthlyProfit >= 0 ? styles.changePositive : styles.changeNegative}>
              {profitMargin.toFixed(1)}% margin
            </ThemedText>
          </ThemedView>
        </ThemedView>
      </ThemedView>

      {/* Recent Sales */}
      <ThemedText type="subtitle" style={styles.sectionTitle}>Recent Sales</ThemedText>
      <ThemedView style={styles.tableContainer}>
        {dashboardData.recentSales.map((sale, index) => (
          <ThemedView key={index} style={styles.tableRow}>
            <ThemedView style={styles.tableCell}>
              <ThemedText type="defaultSemiBold">#{sale.id}</ThemedText>
              <ThemedText>{sale.date}</ThemedText>
            </ThemedView>
            <ThemedView style={styles.tableCell}>
              <ThemedText>{sale.customer}</ThemedText>
              <ThemedText type="defaultSemiBold">${sale.total.toFixed(2)}</ThemedText>
            </ThemedView>
          </ThemedView>
        ))}
      </ThemedView>

      {/* Low Stock Products */}
      <ThemedText type="subtitle" style={styles.sectionTitle}>Low Stock Products</ThemedText>
      <ThemedView style={styles.tableContainer}>
        {dashboardData.lowStockProducts.map((product, index) => (
          <ThemedView key={index} style={styles.tableRow}>
            <ThemedView style={styles.tableCell}>
              <ThemedText type="defaultSemiBold">{product.name}</ThemedText>
            </ThemedView>
            <ThemedView style={[styles.tableCell, styles.stockCell]}>
              <ThemedView style={styles.stockBadge}>
                <ThemedText style={styles.stockText}>{product.quantity} {product.unit}</ThemedText>
              </ThemedView>
            </ThemedView>
          </ThemedView>
        ))}
      </ThemedView>
    </ParallaxScrollView>
  );
}

// Stat Card Component
function StatCard({ title, value, icon, color }) {
  return (
    <ThemedView style={[styles.statCard, { borderLeftColor: color }]}>
      <ThemedView style={styles.statContent}>
        <ThemedText style={styles.statTitle}>{title}</ThemedText>
        <ThemedText type="defaultSemiBold" style={styles.statValue}>{value}</ThemedText>
      </ThemedView>
      <FontAwesome5 name={icon} size={24} color={color} style={styles.statIcon} />
    </ThemedView>
  );
}

// Status Card Component
function StatusCard({ title, value, color }) {
  return (
    <ThemedView style={[styles.statusCard, { backgroundColor: color }]}>
      <ThemedText style={styles.statusTitle}>{title}</ThemedText>
      <ThemedText style={styles.statusValue}>{value}</ThemedText>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  titleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 16,
  },
  reactLogo: {
    height: 178,
    width: 290,
    bottom: 0,
    left: 0,
    position: 'absolute',
  },
  statsScrollView: {
    marginBottom: 16,
  },
  statCard: {
    width: 150,
    height: 100,
    padding: 12,
    marginRight: 12,
    borderRadius: 8,
    borderLeftWidth: 4,
    flexDirection: 'row',
    justifyContent: 'space-between',
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 2,
  },
  statContent: {
    justifyContent: 'space-between',
  },
  statTitle: {
    fontSize: 12,
    textTransform: 'uppercase',
    opacity: 0.7,
  },
  statValue: {
    fontSize: 20,
  },
  statIcon: {
    alignSelf: 'center',
    opacity: 0.3,
  },
  statusCard: {
    width: 110,
    height: 80,
    padding: 12,
    marginRight: 12,
    borderRadius: 8,
    justifyContent: 'space-between',
  },
  statusTitle: {
    fontSize: 12,
    color: 'white',
    textTransform: 'uppercase',
  },
  statusValue: {
    fontSize: 20,
    fontWeight: 'bold',
    color: 'white',
  },
  sectionTitle: {
    marginTop: 8,
    marginBottom: 12,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 16,
    marginBottom: 12,
  },
  monthSelector: {
    fontSize: 14,
    padding: 4,
    paddingHorizontal: 8,
    borderRadius: 4,
    backgroundColor: 'rgba(0,0,0,0.05)',
  },
  financialCard: {
    padding: 16,
    borderRadius: 8,
    marginBottom: 16,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 2,
  },
  financialRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(0,0,0,0.05)',
  },
  valueContainer: {
    alignItems: 'flex-end',
  },
  changePositive: {
    fontSize: 12,
    color: '#1cc88a',
    marginTop: 2,
  },
  changeNegative: {
    fontSize: 12,
    color: '#e74a3b',
    marginTop: 2,
  },
  tableContainer: {
    borderRadius: 8,
    overflow: 'hidden',
    marginBottom: 16,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 2,
  },
  tableRow: {
    flexDirection: 'row',
    padding: 12,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(0,0,0,0.05)',
  },
  tableCell: {
    flex: 1,
  },
  stockCell: {
    alignItems: 'flex-end',
  },
  stockBadge: {
    backgroundColor: '#e74a3b',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  stockText: {
    color: 'white',
    fontSize: 12,
  },
});