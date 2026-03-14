import React, { useState, useRef } from 'react';
import {
  StyleSheet,
  View,
  Text,
  TextInput,
  TouchableOpacity,
  FlatList,
  KeyboardAvoidingView,
  Platform,
  SafeAreaView
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import { colors, spacing, borderRadius, typography } from '../../theme/theme';

interface Message {
  id: string;
  text: string;
  sender: 'user' | 'ai';
}

const ChatScreen = () => {
  const navigation = useNavigation();
  const [inputText, setInputText] = useState('');
  const [language, setLanguage] = useState<'EN' | 'NP'>('EN');
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      text: 'Hello! I am your AI assistant. How can I help you today? \nनमस्ते! म तपाईंको एआई सहायक हुँ। म तपाईंलाई कसरी मद्दत गर्न सक्छु?',
      sender: 'ai',
    }
  ]);

  const flatListRef = useRef<FlatList>(null);

  const sendMessage = () => {
    if (inputText.trim() === '') return;

    const newUserMsg: Message = {
      id: Date.now().toString(),
      text: inputText,
      sender: 'user',
    };

    setMessages(prev => [...prev, newUserMsg]);
    setInputText('');

    // Simulate AI response
    setTimeout(() => {
      const responseText = language === 'EN'
        ? "I understand. I'm here to assist you with your mission."
        : "मैले बुझें। म तपाईंलाई तपाईंको मिशनमा मद्दत गर्न यहाँ छु।";

      const newAiMsg: Message = {
        id: (Date.now() + 1).toString(),
        text: responseText,
        sender: 'ai',
      };
      setMessages(prev => [...prev, newAiMsg]);
    }, 1000);
  };

  const toggleLanguage = () => {
    setLanguage(prev => prev === 'EN' ? 'NP' : 'EN');
  };

  const renderMessage = ({ item }: { item: Message }) => {
    const isUser = item.sender === 'user';
    return (
      <View style={[
        styles.messageBubble,
        isUser ? styles.messageUser : styles.messageAi
      ]}>
        <Text style={[
          styles.messageText,
          isUser ? styles.messageTextUser : styles.messageTextAi
        ]}>
          {item.text}
        </Text>
      </View>
    );
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <KeyboardAvoidingView
        style={styles.container}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity onPress={() => navigation.goBack()} style={styles.iconButton}>
            <Ionicons name="chevron-down" size={28} color={colors.text} />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>AI Assistant</Text>
          <TouchableOpacity onPress={toggleLanguage} style={styles.langToggle}>
            <Text style={styles.langToggleText}>{language}</Text>
          </TouchableOpacity>
        </View>

        {/* Chat List */}
        <FlatList
          ref={flatListRef}
          data={messages}
          keyExtractor={(item) => item.id}
          renderItem={renderMessage}
          contentContainerStyle={styles.chatList}
          onContentSizeChange={() => flatListRef.current?.scrollToEnd({ animated: true })}
        />

        {/* Input Area */}
        <View style={styles.inputContainer}>
          <TextInput
            style={styles.textInput}
            placeholder={language === 'EN' ? "Type a message..." : "सन्देश लेख्नुहोस्..."}
            placeholderTextColor={colors.textSecondary}
            value={inputText}
            onChangeText={setInputText}
            multiline
          />
          <TouchableOpacity
            style={[styles.sendButton, inputText.trim() === '' && styles.sendButtonDisabled]}
            onPress={sendMessage}
            disabled={inputText.trim() === ''}
          >
            <Ionicons name="send" size={20} color={colors.background} />
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.background,
  },
  container: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.m,
    paddingVertical: spacing.m,
    borderBottomWidth: 1,
    borderBottomColor: colors.surfaceLight,
  },
  iconButton: {
    padding: spacing.xs,
  },
  headerTitle: {
    ...typography.h3,
  },
  langToggle: {
    backgroundColor: colors.surface,
    paddingHorizontal: spacing.m,
    paddingVertical: spacing.s,
    borderRadius: borderRadius.round,
    borderWidth: 1,
    borderColor: colors.primary,
  },
  langToggleText: {
    color: colors.primary,
    fontWeight: 'bold',
    fontSize: 14,
  },
  chatList: {
    padding: spacing.m,
  },
  messageBubble: {
    maxWidth: '80%',
    padding: spacing.m,
    borderRadius: borderRadius.m,
    marginBottom: spacing.m,
  },
  messageUser: {
    alignSelf: 'flex-end',
    backgroundColor: colors.primary,
    borderBottomRightRadius: 4,
  },
  messageAi: {
    alignSelf: 'flex-start',
    backgroundColor: colors.surface,
    borderBottomLeftRadius: 4,
  },
  messageText: {
    ...typography.body,
    lineHeight: 22,
  },
  messageTextUser: {
    color: colors.background,
  },
  messageTextAi: {
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    padding: spacing.m,
    backgroundColor: colors.surface,
    borderTopWidth: 1,
    borderTopColor: colors.surfaceLight,
  },
  textInput: {
    flex: 1,
    backgroundColor: colors.surfaceLight,
    borderRadius: borderRadius.m,
    paddingHorizontal: spacing.m,
    paddingTop: 12,
    paddingBottom: 12,
    minHeight: 48,
    maxHeight: 120,
    ...typography.body,
  },
  sendButton: {
    backgroundColor: colors.primary,
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: spacing.s,
  },
  sendButtonDisabled: {
    backgroundColor: colors.textSecondary,
  },
});

export default ChatScreen;
