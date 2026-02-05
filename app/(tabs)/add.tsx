import AsyncStorage from "@react-native-async-storage/async-storage";
import { useEffect, useState } from "react";
import { 
  StyleSheet, 
  Text, 
  TextInput, 
  TouchableOpacity, 
  View, 
  SafeAreaView,
  KeyboardAvoidingView,
  Platform,
  Alert 
} from "react-native";

export default function Add() {
  // ประกาศตัวแปร
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  
  // ต้องเริ่มด้วย [] (Array ว่าง) ไม่งั้นตอนกดบันทึกจะ Error
  const [allSnack, setAllSnack] = useState<any[]>([]); 

  // ใส่ [] เพื่อให้โหลดแค่ครั้งแรก (ป้องกัน Loop)
  useEffect(() => {
    loadSnack();
  }, []); 

  async function loadSnack() {
    const data = await AsyncStorage.getItem("snack");
    if (data != null) {
      setAllSnack(JSON.parse(data));
    }
  }

  async function addSnack() {
    // เพิ่ม Validated นิดหน่อย: ถ้าไม่กรอกอะไรเลยให้เตือน
    if (!name || !price) {
      Alert.alert("แจ้งเตือน", "กรุณากรอกชื่อและราคาให้ครบ");
      return;
    }

    // เก็บข้อมูล
    const snack = {
      snackName: name,
      snackPrice: price,
    };

    // ทดสอบ
    console.log(snack);

    const newSnack = [...allSnack, snack];
    await AsyncStorage.setItem("snack", JSON.stringify(newSnack));

    // อัปเดต state ทันทีเพื่อให้กดเพิ่มต่อได้เลยโดยไม่ต้องโหลดใหม่
    setAllSnack(newSnack); 

    setName("");
    setPrice("");
    Alert.alert("สำเร็จ", "บันทึกข้อมูลเรียบร้อย");
  }

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView 
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        style={{ flex: 1 }}
      >
        <View style={styles.content}>
          
          <View style={styles.header}>
            <Text style={styles.title}>เพิ่มรายการใหม่ ✨</Text>
            <Text style={styles.subtitle}>กรอกรายละเอียดขนมที่ต้องการขาย</Text>
          </View>

          {/* Card ฟอร์มกรอกข้อมูล */}
          <View style={styles.formCard}>
            
            <Text style={styles.label}>ชื่อขนม</Text>
            <TextInput 
              style={styles.input} 
              value={name} 
              onChangeText={setName} 
              placeholder="เช่น เลย์ รสโนริสาหร่าย"
              placeholderTextColor="#A0AEC0"
            />

            <Text style={styles.label}>ราคา (บาท)</Text>
            <TextInput 
              style={styles.input} 
              value={price} 
              onChangeText={setPrice} 
              placeholder="เช่น 20"
              keyboardType="numeric" // ให้เด้งแป้นตัวเลข
              placeholderTextColor="#A0AEC0"
            />

            <TouchableOpacity 
              style={styles.saveButton} 
              onPress={addSnack}
              activeOpacity={0.8}
            >
              <Text style={styles.saveButtonText}>บันทึกข้อมูล</Text>
            </TouchableOpacity>

          </View>

          {/* แสดงผลตัวอย่าง Realtime (ตามโค้ดเดิม) */}
          <View style={styles.previewContainer}>
            <Text style={styles.previewText}>
              กำลังพิมพ์: {name} {price ? `(${price} บาท)` : ""}
            </Text>
          </View>

        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F7FA', // สีพื้นหลังเทาอ่อน
  },
  content: {
    flex: 1,
    padding: 24,
    justifyContent: 'center',
  },
  header: {
    marginBottom: 30,
    alignItems: 'center',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#2D3748',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: '#718096',
  },
  formCard: {
    backgroundColor: 'white',
    borderRadius: 16,
    padding: 24,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 10,
    elevation: 5, // เงา Android
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
    color: '#4A5568',
    marginBottom: 8,
    marginTop: 4,
  },
  input: {
    height: 50,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    borderRadius: 8,
    paddingHorizontal: 16,
    backgroundColor: '#F7FAFC',
    fontSize: 16,
    marginBottom: 16,
    color: '#2D3748',
  },
  saveButton: {
    backgroundColor: '#4299E1', // สีฟ้าสวยๆ
    height: 50,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 10,
    shadowColor: "#4299E1",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
  },
  saveButtonText: {
    color: 'white',
    fontSize: 18,
    fontWeight: 'bold',
  },
  previewContainer: {
    marginTop: 20,
    alignItems: 'center',
  },
  previewText: {
    color: '#A0AEC0',
    fontSize: 14,
  }
});