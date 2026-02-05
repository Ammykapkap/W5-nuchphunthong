import AsyncStorage from '@react-native-async-storage/async-storage'
import { useState, useCallback } from 'react' //  เพิ่ม useCallback
import { useFocusEffect } from 'expo-router'  //  เพิ่ม useFocusEffect (ถ้าใช้ React Navigation ให้ import จาก '@react-navigation/native')
import { 
  FlatList, 
  Text, 
  TouchableOpacity, 
  View, 
  StyleSheet, 
  SafeAreaView, 
  Alert 
} from 'react-native'

type Snack = {
  snackName: string,
  snackPrice: string
}

export default function Home() {

  const [allSnack, setAllSnack] = useState<Snack[]>([])

  //  เปลี่ยนจาก useEffect เป็น useFocusEffect
  // โค้ดนี้จะทำงานทุกครั้งที่ "กลับมา" ที่หน้านี้
  useFocusEffect(
    useCallback(() => {
      loadSnack()
    }, [])
  );

  async function loadSnack() {
    try {
      const data = await AsyncStorage.getItem("snack")
      if (data != null) {
        setAllSnack(JSON.parse(data))
      }
    } catch (e) {
      console.error("Error loading snack", e)
    }
  }

  async function removeSnack(index : number) {
    Alert.alert("ยืนยัน", "ต้องการลบรายการนี้ใช่ไหม?", [
      { text: "ยกเลิก", style: "cancel" },
      { 
        text: "ลบ", 
        style: "destructive", 
        onPress: async () => {
          const newSnack = allSnack.filter((_, i) => i != index)
          setAllSnack(newSnack)
          await AsyncStorage.setItem("snack", JSON.stringify(newSnack))
        }
      }
    ])
  }

  const renderSnackItem = ({ item, index }: { item: Snack, index: number }) => (
    <View style={styles.card}>
      <View style={styles.snackInfo}>
        <Text style={styles.snackName}>{item.snackName}</Text>
        <Text style={styles.snackPrice}>{item.snackPrice} บาท</Text>
      </View>
      
      <TouchableOpacity 
        style={styles.deleteButton} 
        onPress={() => removeSnack(index)}
      >
        <Text style={styles.deleteText}>ลบ</Text>
      </TouchableOpacity>
    </View>
  )

  return (
    <SafeAreaView style={styles.container}>
        <View style={styles.headerContainer}>
          <Text style={styles.headerTitle}>🍿 รายการขนม</Text>
          <Text style={styles.headerSubtitle}>ทั้งหมด {allSnack.length} รายการ</Text>
        </View>

        <FlatList
          data={allSnack}
          keyExtractor={(_, i) => i.toString()}
          renderItem={renderSnackItem}
          contentContainerStyle={styles.listContent}
          ListEmptyComponent={
            <View style={styles.emptyContainer}>
              <Text style={styles.emptyText}>ยังไม่มีรายการขนม</Text>
            </View>
          }
        />
    </SafeAreaView>
  )
}


const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F5F7FA' },
  headerContainer: { padding: 20, backgroundColor: '#FFFFFF', borderBottomWidth: 1, borderBottomColor: '#E1E4E8', marginBottom: 10 },
  headerTitle: { fontSize: 28, fontWeight: 'bold', color: '#333' },
  headerSubtitle: { fontSize: 14, color: '#666', marginTop: 4 },
  listContent: { paddingHorizontal: 20, paddingBottom: 40 },
  card: { backgroundColor: '#FFFFFF', borderRadius: 12, padding: 16, marginBottom: 12, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', shadowColor: "#000", shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.1, shadowRadius: 3.84, elevation: 3 },
  snackInfo: { flex: 1 },
  snackName: { fontSize: 18, fontWeight: '600', color: '#2D3748', marginBottom: 4 },
  snackPrice: { fontSize: 16, color: '#48BB78', fontWeight: '500' },
  deleteButton: { backgroundColor: '#FFF5F5', paddingVertical: 8, paddingHorizontal: 16, borderRadius: 8, borderWidth: 1, borderColor: '#FEB2B2' },
  deleteText: { color: '#E53E3E', fontWeight: 'bold', fontSize: 14 },
  emptyContainer: { alignItems: 'center', marginTop: 50 },
  emptyText: { fontSize: 16, color: '#A0AEC0' }
})