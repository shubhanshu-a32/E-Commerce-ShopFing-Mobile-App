import React, { useRef } from 'react';
import { ActivityIndicator, Animated, Pressable, Text } from 'react-native';
import styled from 'styled-components/native';
import { colors } from '../utils/theme';

const StyledButton = styled(Pressable)<{ variant?: 'primary' | 'outline' | 'danger'; disabled?: boolean }>`
  background-color: ${({ variant }: { variant?: string }) =>
    variant === 'outline' ? 'transparent' : variant === 'danger' ? colors.danger : colors.primary};
  border-width: ${({ variant }: { variant?: string }) => (variant === 'outline' ? '1.5px' : '0px')};
  border-color: ${colors.primary};
  border-radius: 14px;
  padding: 14px 18px;
  align-items: center;
  justify-content: center;
  opacity: ${({ disabled }: { disabled?: boolean }) => (disabled ? 0.6 : 1)};
`;

interface Props {
  title: string;
  onPress: () => void;
  loading?: boolean;
  disabled?: boolean;
  variant?: 'primary' | 'outline' | 'danger';
}

export const Button: React.FC<Props> = ({ title, onPress, loading, disabled, variant = 'primary' }) => {
  const scale = useRef(new Animated.Value(1)).current;

  const animate = (toValue: number) =>
    Animated.spring(scale, { toValue, useNativeDriver: true, friction: 6 }).start();

  return (
    <Animated.View style={{ transform: [{ scale }] }}>
      <StyledButton
        variant={variant}
        disabled={disabled || loading}
        onPress={onPress}
        onPressIn={() => animate(0.97)}
        onPressOut={() => animate(1)}
      >
        {loading ? (
          <ActivityIndicator color={variant === 'outline' ? colors.primary : '#FFF'} />
        ) : (
          <Text
            style={{
              color: variant === 'outline' ? colors.primary : '#FFF',
              fontSize: 15,
              fontWeight: '700'
            }}
          >
            {title}
          </Text>
        )}
      </StyledButton>
    </Animated.View>
  );
};
