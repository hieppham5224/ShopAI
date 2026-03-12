import React, { useEffect, useRef } from 'react';
import {
    View,
    StyleSheet,
    Modal as RNModal,
    TouchableWithoutFeedback,
    Animated,
    Platform,
    KeyboardAvoidingView,
} from 'react-native';
import { Colors } from '../../constants/colors';

interface ModalProps {
    visible: boolean;
    onClose: () => void;
    children: React.ReactNode;
    position?: 'center' | 'bottom';
}

const Modal = ({ visible, onClose, children, position = 'bottom' }: ModalProps) => {
    const slideAnim = useRef(new Animated.Value(position === 'bottom' ? 300 : 0)).current;
    const opacityAnim = useRef(new Animated.Value(0)).current;

    useEffect(() => {
        if (visible) {
            Animated.parallel([
                Animated.timing(opacityAnim, { toValue: 1, duration: 300, useNativeDriver: true }),
                Animated.spring(slideAnim, { toValue: 0, friction: 8, useNativeDriver: true }),
            ]).start();
        } else {
            Animated.parallel([
                Animated.timing(opacityAnim, { toValue: 0, duration: 250, useNativeDriver: true }),
                Animated.timing(slideAnim, {
                    toValue: position === 'bottom' ? 400 : 50,
                    duration: 250,
                    useNativeDriver: true,
                }),
            ]).start();
        }
    }, [visible, slideAnim, opacityAnim, position]);

    const handleClose = () => {
        Animated.parallel([
            Animated.timing(opacityAnim, { toValue: 0, duration: 250, useNativeDriver: true }),
            Animated.timing(slideAnim, {
                toValue: position === 'bottom' ? 400 : 50,
                duration: 250,
                useNativeDriver: true,
            }),
        ]).start(() => onClose());
    };

    return (
        <RNModal
            transparent
            visible={visible}
            onRequestClose={handleClose}
            animationType="none"
        >
            <KeyboardAvoidingView
                behavior={Platform.OS === 'ios' ? 'padding' : undefined}
                style={styles.keyboardView}
            >
                <TouchableWithoutFeedback onPress={handleClose}>
                    <Animated.View style={[styles.overlay, { opacity: opacityAnim }, position === 'center' ? styles.centerAlign : styles.bottomAlign]}>
                        <TouchableWithoutFeedback>
                            <Animated.View
                                style={[
                                    styles.sheet,
                                    position === 'center' ? styles.centerSheet : styles.bottomSheet,
                                    {
                                        transform: [position === 'bottom' ? { translateY: slideAnim as any } : { scale: opacityAnim.interpolate({ inputRange: [0, 1], outputRange: [0.9, 1] }) }],
                                    },
                                ]}
                            >
                                {position === 'bottom' && <View style={styles.handleIndicator} />}
                                {children}
                            </Animated.View>
                        </TouchableWithoutFeedback>
                    </Animated.View>
                </TouchableWithoutFeedback>
            </KeyboardAvoidingView>
        </RNModal>
    );
};

const styles = StyleSheet.create({
    keyboardView: { flex: 1 },
    overlay: {
        flex: 1,
        backgroundColor: 'rgba(0,0,0,0.5)',
    },
    bottomAlign: { justifyContent: 'flex-end' },
    centerAlign: { justifyContent: 'center', alignItems: 'center' },
    sheet: {
        backgroundColor: Colors.white,
        padding: 20,
        maxHeight: '90%',
    },
    bottomSheet: {
        borderTopLeftRadius: 24,
        borderTopRightRadius: 24,
        width: '100%',
    },
    centerSheet: {
        borderRadius: 16,
        width: '90%',
    },
    handleIndicator: {
        width: 40,
        height: 5,
        backgroundColor: '#DDDDDD',
        borderRadius: 3,
        alignSelf: 'center',
        marginBottom: 15,
    },
});

export default Modal;
