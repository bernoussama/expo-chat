import React, { useState, useEffect, useRef } from "react";
import { Text, View, TextInput, TouchableOpacity, ScrollView, FlatList, Platform, KeyboardAvoidingView, Keyboard } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

interface Message {
  id: string;
  text: string;
  isUser: boolean;
  timestamp: Date;
}

interface Conversation {
  id: string;
  title: string;
  lastMessage: string;
  timestamp: Date;
}

export default function Page() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      text: "help answer this question:\nTell us about a time when you \"hacked the system\" to your advantage (Do not use AI / CHATGPT)\n\ngive me hints/examples",
      isUser: true,
      timestamp: new Date(),
    },
    {
      id: "2",
      text: "Below is a quick-fire guide you can use to shape a strong answer to the \"hacked the system\" prompt.\n\nTreat the word hack as a clever, legal shortcut or optimisation that let you get more done, solve a blocker, or improve a process.",
      isUser: false,
      timestamp: new Date(),
    },
  ]);

  const [conversations] = useState<Conversation[]>([
    {
      id: "1",
      title: "Help answer this question: Tell us about a time when you \"hacked the system\" to your advantage (Do not use AI / CHATGPT)",
      lastMessage: "give me hints/examples",
      timestamp: new Date(),
    },
    {
      id: "2",
      title: "Type a question or paste a manual task (e.g., script writing, creating a report, etc.)",
      lastMessage: "Using a hidden feature of a tool to speed up a...",
      timestamp: new Date(),
    },
  ]);

  const [inputText, setInputText] = useState("");
  const [searchText, setSearchText] = useState("");
  const [sidebarVisible, setSidebarVisible] = useState(false);

  const sendMessage = () => {
    if (inputText.trim()) {
      const newMessage: Message = {
        id: Date.now().toString(),
        text: inputText.trim(),
        isUser: true,
        timestamp: new Date(),
      };
      setMessages([...messages, newMessage]);
      setInputText("");
    }
  };

  const renderMessage = ({ item }: { item: Message }) => (
    <View className={`mb-6 ${item.isUser ? "items-end" : "items-start"}`}>
      <View
        className={`max-w-[85%] px-4 py-3 rounded-2xl ${
          item.isUser
            ? "bg-primary-500 rounded-br-md ml-8"
            : "bg-dark-surface-secondary rounded-bl-md mr-8 border border-dark-border"
        }`}
      >
        <Text className={`text-sm leading-6 ${item.isUser ? "text-white" : "text-dark-text-secondary"}`}>
          {item.text}
        </Text>
      </View>
    </View>
  );

  const renderConversation = ({ item }: { item: Conversation }) => (
    <TouchableOpacity className="p-4 border-b border-dark-border hover:bg-dark-surface-tertiary">
      <Text className="text-dark-text text-sm font-medium mb-2 leading-5" numberOfLines={2}>
        {item.title}
      </Text>
      <Text className="text-dark-text-tertiary text-xs leading-4" numberOfLines={1}>
        {item.lastMessage}
      </Text>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView className="flex-1 bg-dark-bg">
      <KeyboardAvoidingView 
        className="flex-1"
        behavior={Platform.OS === 'ios' ? 'padding' : 'padding'}
        // keyboardVerticalOffset={Platform.OS === 'ios' ? 90 : 0}
        enabled={true}
      >
            {/* Header with sidebar toggle */}
            <View className="flex-row items-center px-5 py-4 border-b border-dark-border bg-dark-surface">
              <TouchableOpacity
                onPress={() => setSidebarVisible(!sidebarVisible)}
                className="mr-4 p-3 rounded-xl bg-dark-surface-secondary border border-dark-border"
              >
                <Text className="text-dark-text text-lg">☰</Text>
              </TouchableOpacity>
              <Text className="text-dark-text text-xl font-semibold flex-1">Chat</Text>
            </View>
            
            {/* Chat Messages */}
            <View className="flex-1 px-5 py-4">
              <FlatList
                data={messages}
                renderItem={renderMessage}
                keyExtractor={(item) => item.id}
                className="flex-1"
                showsVerticalScrollIndicator={false}
                maintainVisibleContentPosition={{
                  minIndexForVisible: 0,
                }}
              />
            </View>

            {/* Input Area */}
            <View className="px-5 py-4 bg-dark-surface border-t border-dark-border">
              <View className="flex-row items-end bg-dark-bg-tertiary rounded-2xl p-3 border border-dark-border">
                <TextInput
                  className="flex-1 text-dark-text text-base max-h-32 mr-3 leading-6"
                  placeholder="Type your message..."
                  placeholderTextColor="#737373"
                  value={inputText}
                  onChangeText={setInputText}
                  multiline
                  textAlignVertical="top"
                />
                <TouchableOpacity
                  onPress={sendMessage}
                  className={`px-4 py-2 rounded-xl ${
                    inputText.trim() 
                      ? "bg-primary-500" 
                      : "bg-dark-surface-secondary"
                  }`}
                  disabled={!inputText.trim()}
                >
                  <Text className={`text-sm font-semibold ${
                    inputText.trim() ? "text-white" : "text-dark-text-quaternary"
                  }`}>Send</Text>
                </TouchableOpacity>
              </View>
            </View>

          {/* Sidebar Overlay */}
        {sidebarVisible && (
          <>
            {/* Backdrop */}
            <TouchableOpacity
              className="absolute inset-0 bg-black/80 backdrop-blur-md backdrop-brightness-50 fade-in z-10"
              onPress={() => setSidebarVisible(false)}
              activeOpacity={1}
            />
            
            {/* Sidebar */}
            <View className="absolute slide-right left-0 top-0 bottom-0 w-80 bg-dark-surface border-r border-dark-border z-20">
              {/* Search Header */}
              <View className="p-5 border-b border-dark-border">
                <View className="flex-row items-center bg-dark-bg-tertiary rounded-xl px-4 py-3 border border-dark-border">
                  <Text className="text-dark-text-tertiary mr-3">🔍</Text>
                  <TextInput
                    className="flex-1 text-dark-text text-sm"
                    placeholder="Search conversations..."
                    placeholderTextColor="#737373"
                    value={searchText}
                    onChangeText={setSearchText}
                  />
                </View>
              </View>

              {/* New Chat Button */}
              <View className="px-5 py-4">
                <TouchableOpacity className="bg-primary-500 py-3 px-4 rounded-xl flex-row items-center justify-center">
                  <Text className="text-white text-sm font-semibold">+ New Chat</Text>
                </TouchableOpacity>
              </View>

              {/* Conversations List */}
              <ScrollView className="flex-1">
                <FlatList
                  data={conversations}
                  renderItem={renderConversation}
                  keyExtractor={(item) => item.id}
                  scrollEnabled={false}
                />
              </ScrollView>

              {/* Bottom Section */}
              <View className="p-5 border-t border-dark-border">
                <Text className="text-dark-text-quaternary text-xs font-medium">Reasoning</Text>
              </View>
            </View>
          </>
        )}
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

