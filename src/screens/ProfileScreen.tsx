import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  Image,
  TextInput,
  TouchableOpacity,
  Switch,
  ScrollView,
  KeyboardAvoidingView,
  SafeAreaView,
  Platform,
  StyleSheet,
  ActivityIndicator,
  Modal,
  Alert,
  StatusBar,
} from 'react-native';

import { useStore } from '../store/useStore';

const PRIMARY_COLOR = '#007AFF'; // iOS blue
const ERROR_COLOR = '#FF3B30';
const SUCCESS_COLOR = '#34C759';
const BORDER_COLOR = '#E5E5EA';

const ProfileScreen = ({ navigation }: any) => {
  const { theme, t, isDarkMode, toggleTheme, language, setLanguage } = useStore();

  // --- Activity Indicator States ---
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);

  // --- Profile Data States ---
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');

  // --- Toggles ---
  const [receiveNotifications, setReceiveNotifications] = useState(true);
  const [publicEmail, setPublicEmail] = useState(false);

  // --- Modal States ---
  const [logoutModalVisible, setLogoutModalVisible] = useState(false);
  const [detailsModalVisible, setDetailsModalVisible] = useState(false);
  const [selectedSetting, setSelectedSetting] = useState({ title: '', description: '' });

  useEffect(() => {
    // Simulate data loading
    setTimeout(() => {
      setName('Phạm Hiệp');
      setEmail('phamhiep@example.com');
      setPhone('0901234567');
      setAddress('Hồ Chí Minh, Việt Nam');
      setIsLoading(false);
    }, 1500);
  }, []);

  // --- Validations --- //
  const validateEmail = (emailText: string) => {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(emailText);
  };

  const validatePhone = (phoneText: string) => {
    const re = /(84|0[3|5|7|8|9])+([0-9]{8})\b/;
    return re.test(phoneText);
  };

  const handleSave = () => {
    if (!name.trim()) {
      Alert.alert('Lỗi', 'Tên không được để trống.');
      return;
    }
    if (!validateEmail(email)) {
      Alert.alert('Lỗi', 'Email không đúng định dạng.');
      return;
    }
    if (!validatePhone(phone)) {
      Alert.alert('Lỗi', 'Số điện thoại không hợp lệ.');
      return;
    }
    if (!address.trim()) {
      Alert.alert('Lỗi', 'Địa chỉ không được để trống.');
      return;
    }

    setIsSaving(true);
    // Simulate API call to save data
    setTimeout(() => {
      setIsSaving(false);
      Alert.alert('Thành công', 'Thông tin profile đã được cập nhật!');
    }, 2000);
  };

  const handleDeleteAccount = () => {
    Alert.alert(
      'Xác nhận xoá tài khoản',
      'Bạn có chắc chắn muốn xoá tài khoản này không? Mọi dữ liệu sẽ bị mất vĩnh viễn.',
      [
        { text: 'Hủy', style: 'cancel' },
        {
          text: 'Xóa',
          style: 'destructive',
          onPress: () => Alert.alert('Thành công', 'Tài khoản đã được xoá.')
        }
      ]
    );
  };

  const handleOpenSettingItem = (title: string, description: string) => {
    if (title === t('orderHistory') || title === 'Lịch sử mua hàng') {
      navigation.navigate('OrderHistory');
    } else if (title === 'Xóa Tài Khoản') {
      handleDeleteAccount();
    } else {
      setSelectedSetting({ title, description });
      setDetailsModalVisible(true);
    }
  };

  // --- 1. Profile Header ---
  const renderHeader = () => (
    <View style={[styles.headerContainer, { backgroundColor: theme.card, borderBottomColor: theme.border }]}>
      <Image
        source={{ uri: 'https://i.pravatar.cc/150?img=11' }}
        style={[styles.avatar, { borderColor: theme.primary }]}
      />
      <Text style={[styles.userName, { color: theme.text }]}>{name || 'Đang tải...'}</Text>
      <Text style={styles.userEmail}>{email}</Text>
      <Text style={styles.userBio}>Mobile App Developer | React Native Enthusiast 🚀</Text>
    </View>
  );

  // --- 2. Information Form ---
  const renderForm = () => (
    <View style={[styles.sectionContainer, { backgroundColor: theme.card }]}>
      <Text style={[styles.sectionTitle, { color: theme.text }]}>Thông tin cá nhân</Text>

      <View style={styles.inputGroup}>
        <Text style={[styles.label, { color: theme.text }]}>Họ và tên *</Text>
        <TextInput
          style={[styles.input, { backgroundColor: theme.background, color: theme.text, borderColor: theme.border }]}
          value={name}
          onChangeText={setName}
          placeholder="Nhập họ và tên"
          placeholderTextColor="#999"
        />
      </View>

      <View style={styles.inputGroup}>
        <Text style={[styles.label, { color: theme.text }]}>Email *</Text>
        <TextInput
          style={[styles.input, { backgroundColor: theme.background, color: theme.text, borderColor: theme.border }]}
          value={email}
          onChangeText={setEmail}
          placeholder="Nhập email"
          placeholderTextColor="#999"
          keyboardType="email-address"
          autoCapitalize="none"
        />
      </View>

      <View style={styles.inputGroup}>
        <Text style={[styles.label, { color: theme.text }]}>Số điện thoại *</Text>
        <TextInput
          style={[styles.input, { backgroundColor: theme.background, color: theme.text, borderColor: theme.border }]}
          value={phone}
          onChangeText={setPhone}
          placeholder="Nhập số điện thoại"
          placeholderTextColor="#999"
          keyboardType="phone-pad"
        />
      </View>

      <View style={styles.inputGroup}>
        <Text style={[styles.label, { color: theme.text }]}>Địa chỉ *</Text>
        <TextInput
          style={[styles.input, { backgroundColor: theme.background, color: theme.text, borderColor: theme.border }]}
          value={address}
          onChangeText={setAddress}
          placeholder="Nhập địa chỉ"
          placeholderTextColor="#999"
        />
      </View>

      <View style={styles.switchRow}>
        <Text style={[styles.switchLabel, { color: theme.text }]}>Nhận thông báo email</Text>
        <Switch
          value={receiveNotifications}
          onValueChange={setReceiveNotifications}
          trackColor={{ false: '#767577', true: theme.primary }}
        />
      </View>
      <View style={styles.switchRow}>
        <Text style={[styles.switchLabel, { color: theme.text }]}>Hiển thị email công khai</Text>
        <Switch
          value={publicEmail}
          onValueChange={setPublicEmail}
          trackColor={{ false: '#767577', true: theme.primary }}
        />
      </View>

      <View style={styles.actionButtonsRow}>
        <TouchableOpacity style={[styles.button, styles.saveButton, { backgroundColor: theme.primary }]} onPress={handleSave} disabled={isSaving}>
          {isSaving ? (
            <ActivityIndicator color="#fff" />
          ) : (
            <Text style={styles.saveButtonText}>Lưu thay đổi</Text>
          )}
        </TouchableOpacity>
        <TouchableOpacity style={[styles.button, styles.cancelButton, { backgroundColor: theme.background }]} onPress={() => Alert.alert('Hủy', 'Các thay đổi đã bị hủy.')}>
          <Text style={[styles.cancelButtonText, { color: theme.text }]}>Hủy</Text>
        </TouchableOpacity>
      </View>

      <TouchableOpacity style={styles.logoutButtonForm} onPress={() => setLogoutModalVisible(true)}>
        <Text style={styles.logoutButtonText}>Đăng xuất</Text>
      </TouchableOpacity>
    </View>
  );

  // --- 3. Settings Section ---
  const settingsItems = [
    { id: '0', title: t('orderHistory'), description: 'Xem lại các đơn hàng đã đặt.', icon: '📦' },
    { id: '1', title: t('settings'), description: 'Quản lý mật khẩu, email, số điện thoại.', icon: '👤' },
    { id: '4', title: t('language'), description: language === 'vi' ? 'Tiếng Việt' : 'English', icon: '🌐', isAction: true, action: () => setLanguage(language === 'vi' ? 'en' : 'vi') },
    { id: '5', title: t('darkMode'), description: isDarkMode ? 'Đang bật' : 'Đang tắt', icon: '🌗', isAction: true, action: toggleTheme },
    { id: '8', title: 'Xóa Tài Khoản', description: 'Xóa vĩnh viễn tài khoản.', icon: '⚠️' }
  ];

  const renderSettings = () => (
    <View style={[styles.sectionContainer, { marginBottom: 40, backgroundColor: theme.card }]}>
      <Text style={[styles.sectionTitle, { color: theme.text }]}>{t('settings')}</Text>
      {settingsItems.map((item) => (
        <TouchableOpacity
          key={item.id}
          style={[styles.settingItem, { borderBottomColor: theme.border }]}
          onPress={() => {
            if (item.isAction && item.action) {
              item.action();
            } else {
              handleOpenSettingItem(item.title, item.description);
            }
          }}
        >
          <Text style={styles.settingIcon}>{item.icon}</Text>
          <View style={styles.settingTextContainer}>
            <Text style={[styles.settingTitle, { color: theme.text }]}>{item.title}</Text>
            <Text style={[styles.settingDesc, { color: theme.textSecondary }]}>{item.description}</Text>
          </View>
          {item.isAction ? null : <Text style={styles.settingArrow}>›</Text>}
        </TouchableOpacity>
      ))}
    </View>
  );

  if (isLoading) {
    return (
      <SafeAreaView style={styles.loadingContainer}>
        <ActivityIndicator size="large" color={PRIMARY_COLOR} />
        <Text style={styles.loadingText}>Đang tải Profile...</Text>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" backgroundColor="#F2F2F7" />
      <KeyboardAvoidingView
        style={styles.container}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
          {renderHeader()}
          {renderForm()}
          {renderSettings()}
        </ScrollView>
      </KeyboardAvoidingView>

      {/* --- 6. Modals --- */}
      {/* Logout Modal */}
      <Modal
        visible={logoutModalVisible}
        transparent={true}
        animationType="fade"
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>Xác nhận</Text>
            <Text style={styles.modalMessage}>Bạn có chắc chắn muốn đăng xuất không?</Text>
            <View style={styles.modalButtonsRow}>
              <TouchableOpacity
                style={[styles.modalButton, styles.modalCancel]}
                onPress={() => setLogoutModalVisible(false)}
              >
                <Text style={styles.modalCancelText}>Hủy</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[styles.modalButton, styles.modalConfirm]}
                onPress={() => {
                  setLogoutModalVisible(false);
                  Alert.alert('Đăng xuất', 'Đăng xuất thành công!');
                }}
              >
                <Text style={styles.modalConfirmText}>Đăng xuất</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>

      {/* Details/Settings Modal */}
      <Modal
        visible={detailsModalVisible}
        transparent={true}
        animationType="slide"
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>{selectedSetting.title}</Text>
            <Text style={styles.modalMessage}>{selectedSetting.description}</Text>
            <TouchableOpacity
              style={[styles.modalButton, { backgroundColor: PRIMARY_COLOR, marginTop: 20 }]}
              onPress={() => setDetailsModalVisible(false)}
            >
              <Text style={styles.modalConfirmText}>Đóng</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>

    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#F2F2F7', // Standard iOS background group color
  },
  container: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: 40,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#fff',
  },
  loadingText: {
    marginTop: 10,
    fontSize: 16,
    color: '#666',
  },
  // Header Styles
  headerContainer: {
    alignItems: 'center',
    paddingVertical: 30,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: BORDER_COLOR,
    marginBottom: 20,
  },
  avatar: {
    width: 100,
    height: 100,
    borderRadius: 50,
    marginBottom: 16,
    borderWidth: 2,
    borderColor: PRIMARY_COLOR,
  },
  userName: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#000',
    marginBottom: 4,
  },
  userEmail: {
    fontSize: 14,
    color: '#666',
    marginBottom: 8,
  },
  userBio: {
    fontSize: 14,
    color: '#888',
    fontStyle: 'italic',
    textAlign: 'center',
    paddingHorizontal: 40,
  },
  // Section Styles
  sectionContainer: {
    backgroundColor: '#fff',
    marginHorizontal: 16,
    marginBottom: 20,
    borderRadius: 12,
    padding: 16,
    // Platform shadow
    ...Platform.select({
      ios: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 4,
      },
      android: {
        elevation: 2,
      },
    }),
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 16,
    color: '#000',
  },
  // Form Styles
  inputGroup: {
    marginBottom: 16,
  },
  label: {
    fontSize: 14,
    color: '#333',
    marginBottom: 6,
    fontWeight: '500',
  },
  input: {
    borderWidth: 1,
    borderColor: BORDER_COLOR,
    borderRadius: 8,
    paddingHorizontal: 16,
    paddingVertical: Platform.OS === 'ios' ? 12 : 10,
    fontSize: 16,
    backgroundColor: '#FAFAFA',
    color: '#000',
  },
  switchRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
    paddingVertical: 4,
  },
  switchLabel: {
    fontSize: 16,
    color: '#333',
  },
  // Buttons
  actionButtonsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 10,
  },
  button: {
    flex: 1,
    paddingVertical: 14,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  saveButton: {
    backgroundColor: PRIMARY_COLOR,
    marginRight: 8,
  },
  saveButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  cancelButton: {
    backgroundColor: '#F2F2F7',
    marginLeft: 8,
  },
  cancelButtonText: {
    color: '#333',
    fontSize: 16,
    fontWeight: '600',
  },
  logoutButtonForm: {
    marginTop: 20,
    paddingVertical: 14,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#FFF0F0',
  },
  logoutButtonText: {
    color: ERROR_COLOR,
    fontSize: 16,
    fontWeight: 'bold',
  },
  // Settings Item
  settingItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 14,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: BORDER_COLOR,
  },
  settingIcon: {
    fontSize: 24,
    marginRight: 12,
  },
  settingTextContainer: {
    flex: 1,
  },
  settingTitle: {
    fontSize: 16,
    color: '#000',
    fontWeight: '500',
  },
  settingDesc: {
    fontSize: 12,
    color: '#666',
    marginTop: 2,
  },
  settingArrow: {
    fontSize: 24,
    color: '#CCC',
  },
  // Modal Styles
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  modalContent: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 24,
    width: '100%',
    maxWidth: 400,
    alignItems: 'center',
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 12,
    color: '#000',
  },
  modalMessage: {
    fontSize: 16,
    color: '#555',
    textAlign: 'center',
    marginBottom: 24,
  },
  modalButtonsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
  },
  modalButton: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  modalCancel: {
    backgroundColor: '#F2F2F7',
    marginRight: 8,
  },
  modalCancelText: {
    color: '#333',
    fontWeight: '600',
    fontSize: 16,
  },
  modalConfirm: {
    backgroundColor: ERROR_COLOR,
    marginLeft: 8,
  },
  modalConfirmText: {
    color: '#fff',
    fontWeight: '600',
    fontSize: 16,
  },
});

export default ProfileScreen;
