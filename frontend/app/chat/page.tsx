"use client";

import Image from "next/image";
import React, { useRef, useEffect, useState } from "react";
import { useAuth } from "@/hooks/use-auth";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Send } from "lucide-react";
import { useMqtt } from "@/hooks/use-mqtt";
import { useUserStore } from "@/store/user";
import { useProfilesStore } from "@/store/profiles";
import { useProfiles } from "@/hooks/use-profiles";

interface message {
  sender_id: number;
  chatroomId: number;
  content: string;
  content_type: string;
  timestamp: string;
}

export default function ChatPage() {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [text, setText] = useState("");
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const topic = 1;
  const { publishMessage } = useMqtt(topic);
  const currentUserProfile = useUserStore((state: any) => state.profile);
  const selectedProfile = useProfilesStore((state: any) => state.selected);
  useAuth();
  useProfiles();

  let messages: message[] = [
    {
      sender_id: 2,
      chatroomId: 1,
      content: "hello world",
      content_type: "text",
      timestamp: "",
    },
    {
      sender_id: 1,
      chatroomId: 1,
      content: "What a wonderful message :)",
      content_type: "text",
      timestamp: "",
    },
    {
      sender_id: 2,
      chatroomId: 1,
      content: "I'm glad you liked it! :)",
      content_type: "text",
      timestamp: "",
    },
  ];

  const handleInput = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const target = e.target;
    setText(target.value);

    // Reset height to calculate correctly
    target.style.height = "auto";

    // Set height to scrollHeight (content height)
    target.style.height = `${target.scrollHeight}px`;
  };

  const handleSend = () => {
    if (!text.trim()) return;

	const data = {
      chatroomId: topic,
      content: text,
      content_type: "text",
      sender_id: currentUserProfile?.userId,
      timestamp: new Date().toISOString(),
    }

    publishMessage(data);
    setText("");
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault(); // Prevent a new line from being added
      handleSend();
    }
  };

  const scrollToBottom = () => {
    // behavior: "smooth" makes it slide; "instant" or "auto" just jumps
    scrollRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    // Whenever the messages array updates, scroll to the bottom
    scrollToBottom();
  }, [messages]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main className="flex max-h-screen w-full max-w-3xl flex-col items-center justify-between gap-6 py-6 px-16 bg-white dark:bg-black sm:items-start">
        <div className="flex flex-col w-full gap-6">
          {/* header */}
          <Card className="w-full">
            <CardHeader className="flex flex-row gap-6 items-center">
              <Avatar>
                <AvatarImage src={selectedProfile?.image || "https://github.com/shadcn.png"} />
                <AvatarFallback>CN</AvatarFallback>
              </Avatar>
              <CardTitle>{selectedProfile?.username || 'Username'}</CardTitle>
            </CardHeader>
          </Card>

          {/* Scroll Area */}
          <ScrollArea className="h-72 w-full rounded-md border">
            <div className="flex flex-col p-4 gap-4">
              {messages.map((content) => (
                <React.Fragment key={content.content}>
                  <div
                    className={`flex flex-row text-sm gap-2 ${content.sender_id === 2 ? "justify-end" : "justify-start"}`}
                  >
                    {content.sender_id === 1 ? (
                      <Avatar>
                        <AvatarImage src="https://github.com/shadcn.png" />
                        <AvatarFallback>CN</AvatarFallback>
                      </Avatar>
                    ) : (
                      <></>
                    )}
                    <div className="flex flex-col w-full max-w-[320px] leading-1.5 p-4 bg-sky-950 rounded-xl">
                      <div className="flex items-center space-x-1.5 rtl:space-x-reverse">
                        <span className="text-sm font-semibold text-heading">
                          Bonnie Green
                        </span>
                        <span className="text-xs font-thin">11:46</span>
                      </div>
                      <p className="text-sm py-2.5 text-body">
                        {content.content}
                      </p>
                      <span className="text-xs font-thin text-body">
                        Delivered
                      </span>
                    </div>
                    {content.sender_id === 2 ? (
                      <Avatar>
                        <AvatarImage src="https://github.com/shadcn.png" />
                        <AvatarFallback>CN</AvatarFallback>
                      </Avatar>
                    ) : (
                      <></>
                    )}
                  </div>
                </React.Fragment>
              ))}
              <div ref={scrollRef} />
            </div>
          </ScrollArea>

          {/* Input */}
          <div className="flex flex-row w-full gap-2">
            <Textarea
              className="resize-none overflow-y-hidden min-h-10 max-h-40"
              ref={textareaRef}
              value={text}
              onChange={handleInput}
              rows={1}
              placeholder="Type your message here."
              onKeyDown={handleKeyDown}
            />
            <Button onClick={handleSend} variant="outline" size="icon">
              <Send />
            </Button>
          </div>
        </div>
      </main>
    </div>
  );
}
