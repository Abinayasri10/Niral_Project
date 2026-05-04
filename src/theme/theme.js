import { StyleSheet } from 'react-native';

export const colors = {
  navy: '#071952',
  primary: '#088395',
  accent: '#37B7C3',
  background: '#EBF4F6',
  white: '#FFFFFF',
  success: '#2DC653',
  warning: '#F4A261',
  danger: '#D62828',
  gray: '#CCCCCC',
  text: '#333333',
};

export const globalStyles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  card: {
    backgroundColor: colors.white,
    borderRadius: 12,
    padding: 16,
    marginVertical: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 5,
    elevation: 3,
  },
  buttonPrimary: {
    backgroundColor: colors.primary,
    height: 50,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    marginVertical: 10,
    width: '100%',
  },
  buttonSecondary: {
    backgroundColor: 'transparent',
    borderColor: colors.primary,
    borderWidth: 1,
    height: 50,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    marginVertical: 10,
    width: '100%',
  },
  buttonDanger: {
    backgroundColor: colors.danger,
    height: 50,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    marginVertical: 10,
    width: '100%',
  },
  buttonText: {
    color: colors.white,
    fontWeight: 'bold',
    fontSize: 16,
  },
  buttonSecondaryText: {
    color: colors.primary,
    fontWeight: 'bold',
    fontSize: 16,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: colors.navy,
    marginBottom: 10,
  },
  subtitle: {
    fontSize: 18,
    fontWeight: '600',
    color: colors.primary,
  },
  input: {
    backgroundColor: colors.background,
    borderRadius: 8,
    padding: 12,
    height: 48,
    marginBottom: 15,
    borderWidth: 1,
    borderColor: colors.accent,
    fontSize: 16,
  }
});
