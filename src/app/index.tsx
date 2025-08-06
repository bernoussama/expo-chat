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
  const [keyboardVisible, setKeyboardVisible] = useState(false);
  const flatListRef = useRef<FlatList>(null);

  useEffect(() => {
    const keyboardDidShowListener = Keyboard.addListener('keyboardDidShow', () => {
      setKeyboardVisible(true);
      // Scroll to bottom when keyboard appears
      setTimeout(() => {
        flatListRef.current?.scrollToEnd({ animated: true });
      }, 100);
    });
    const keyboardDidHideListener = Keyboard.addListener('keyboardDidHide', () => {
      setKeyboardVisible(false);
    });

    return () => {
      keyboardDidHideListener?.remove();
      keyboardDidShowListener?.remove();
    };
  }, []);

  // Scroll to bottom when new messages are added
  useEffect(() => {
    setTimeout(() => {
      flatListRef.current?.scrollToEnd({ animated: true });
    }, 100);
  }, [messages]);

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
    <View className={`mb-4 ${item.isUser ? "items-end" : "items-start"}`}>
      <View
        className={`max-w-[85%] p-4 rounded-lg ${
          item.isUser
            ? "bg-blue-600 rounded-br-sm ml-8"
            : "bg-gray-700 rounded-bl-sm mr-8"
        }`}
      >
        <Text className={`text-sm leading-5 ${item.isUser ? "text-white" : "text-gray-100"}`}>
          {item.text}
        </Text>
      </View>
    </View>
  );

  const renderConversation = ({ item }: { item: Conversation }) => (
    <TouchableOpacity className="p-3 border-b border-gray-700 hover:bg-gray-700">
      <Text className="text-white text-sm font-medium mb-1" numberOfLines={2}>
        {item.title}
      </Text>
      <Text className="text-gray-400 text-xs" numberOfLines={1}>
        {item.lastMessage}
      </Text>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView className="flex-1 bg-gray-900">
      <KeyboardAvoidingView 
        className="flex-1"
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        keyboardVerticalOffset={Platform.OS === 'ios' ? 90 : 0}
        enabled={true}
      >
        <View className="flex-1 relative">
          {/* Main Chat Area - Full Width */}
          <View className="flex-1 bg-gray-900">
            {/* Header with sidebar toggle */}
            <View className="flex-row items-center p-4 border-b border-gray-700">
              <TouchableOpacity
                onPress={() => setSidebarVisible(!sidebarVisible)}
                className="mr-4 p-2 rounded-lg bg-gray-800"
              >
                <Text className="text-white text-lg">☰</Text>
              </TouchableOpacity>
              <Text className="text-white text-lg font-medium flex-1">Chat</Text>
            </View>
            
            {/* Chat Messages */}
            <View className="flex-1 p-4">
              <FlatList
                ref={flatListRef}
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
            <View className="p-4 border-t border-gray-700">
              <View className="flex-row items-end bg-gray-800 rounded-lg p-3">
                <TextInput
                  className="flex-1 text-white text-sm max-h-32 min-h-[40px]"
                  placeholder="Type your message..."
                  placeholderTextColor="#9CA3AF"
                  value={inputText}
                  onChangeText={setInputText}
                  multiline
                  textAlignVertical="top"
                />
                <TouchableOpacity
                  onPress={sendMessage}
                  className="ml-3 bg-blue-600 px-4 py-2 rounded-lg"
                  disabled={!inputText.trim()}
                >
                  <Text className="text-white text-sm font-medium">Send</Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>

          {/* Sidebar Overlay */}
        {sidebarVisible && (
          <>
            {/* Backdrop */}
            <TouchableOpacity
              className="absolute inset-0 bg-black/80 backdrop-blur-sm z-10"
              onPress={() => setSidebarVisible(false)}
              activeOpacity={1}
            />
            
            {/* Sidebar */}
            <View className="absolute left-0 top-0 bottom-0 w-80 bg-gray-800 border-r border-gray-700 z-20">
              {/* Search Header */}
              <View className="p-4 border-b border-gray-700">
                <View className="flex-row items-center bg-gray-700 rounded-lg px-3 py-2">
                  <Text className="text-gray-400 mr-2">🔍</Text>
                  <TextInput
                    className="flex-1 text-white text-sm"
                    placeholder="Search conversations..."
                    placeholderTextColor="#9CA3AF"
                    value={searchText}
                    onChangeText={setSearchText}
                  />
                </View>
              </View>

              {/* New Chat Button */}
              <View className="p-4">
                <TouchableOpacity className="bg-gray-700 p-3 rounded-lg flex-row items-center justify-center">
                  <Text className="text-white text-sm font-medium">+ New Chat</Text>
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
              <View className="p-4 border-t border-gray-700">
                <Text className="text-gray-400 text-xs">Reasoning</Text>
              </View>
            </View>
          </>
        )}
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

