import React, { useState } from 'react';
import { SafeAreaView, KeyboardAvoidingView, Platform } from 'react-native';
// Layouts
import Container from '../components/layout/Container';
import Stack from '../components/layout/Stack';
// Components
import Text from '../components/ui/Text';
import Input from '../components/ui/Input';
import Button from '../components/ui/Button';
import Card from '../components/ui/Card';
import Badge from '../components/ui/Badge';

const LoginScreen = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [loading, setLoading] = useState(false);

    const handleLogin = () => {
        setLoading(true);
        setTimeout(() => setLoading(false), 2000);
    };

    return (
        <SafeAreaView className="flex-1 bg-bg-light dark:bg-bg-dark">
            <KeyboardAvoidingView
                behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
                className="flex-1"
            >
                <Container className="justify-center">

                    <Stack spacing={8}>
                        {/* Header text */}
                        <Stack spacing={2} align="center">
                            <Badge content="Design System V2" variant="success" className="mb-2" />
                            <Text variant="heading1" weight="bold">ShopAI Admin</Text>
                            <Text variant="body" color="neutral" className="text-center">
                                Please login to access your dashboard. Built entirely with NativeWind.
                            </Text>
                        </Stack>

                        {/* Login Form */}
                        <Card variant="elevated" className="mt-4">
                            <Stack spacing={4}>
                                <Input
                                    label="Email Address"
                                    placeholder="Enter your email"
                                    value={email}
                                    onChangeText={setEmail}
                                    keyboardType="email-address"
                                    autoCapitalize="none"
                                />

                                <Input
                                    label="Password"
                                    placeholder="Enter your password"
                                    value={password}
                                    onChangeText={setPassword}
                                    secureTextEntry
                                    helperText="Must be at least 8 characters."
                                />

                                <Button
                                    title="Sign In"
                                    onPress={handleLogin}
                                    loading={loading}
                                    size="large"
                                    className="mt-2"
                                />

                                <Button
                                    title="Forgot password?"
                                    variant="ghost"
                                    onPress={() => { }}
                                />
                            </Stack>
                        </Card>

                    </Stack>

                </Container>
            </KeyboardAvoidingView>
        </SafeAreaView>
    );
};

export default LoginScreen;
