'use client'
import React, {useEffect, useRef, useState} from 'react'
import PlaygroundHeader from "@/app/_components/PlaygroundHeader"
import ChatSection from "@/app/_components/ChatSection"
import WebsiteDesign from "@/app/_components/WebsiteDesign"
import { useParams, useSearchParams } from "next/navigation"
import axios from "axios"
import { PROMPT } from "@/app/prompt"
import { toast } from "sonner"

// 🧱 Скелетон загрузки
const SkeletonLoader = () => (
    <div className="flex-1 h-[91vh] border-l flex items-center justify-center bg-background">
        <div
            className="
        w-[90%] h-[85%] rounded-2xl p-6
        flex flex-col gap-4
        animate-pulse
        bg-muted/40
        dark:bg-muted/20
        border border-border
      "
        >

            <div className="w-2/3 h-6 rounded-md bg-muted dark:bg-muted/40" />


            <div className="flex-1 rounded-md bg-muted dark:bg-muted/40" />


            <div className="w-1/2 h-5 rounded-md bg-muted dark:bg-muted/40 self-end" />
        </div>
    </div>
)

export type Frame = {
    projectId: string
    frameId: string
    designCode: string
    chatMessages: { role: string; content: string }[]
}

export type Messages = {
    role: string
    content: string
}

const PlaygroundPage = () => {
    const { projectId } = useParams()
    const params = useSearchParams()
    const frameId = params.get("frameId")
    const [isChatOpen, setIsChatOpen] = useState(true)
    const autoSendRef = useRef(false)
    const [frameDetail, setFrameDetail] = useState<Frame>()
    const [loading, setLoading] = useState(false)
    const [messages, setMessages] = useState<Messages[]>([])
    const [generatedCode, setGeneratedCode] = useState("")
    const [projectDetail, setProjectDetail] = useState<any>()
    useEffect(() => {
        projectId && getProjectDetails()
    }, [projectId]);
    useEffect(() => {
        if (frameId) getFrameDetails()
    }, [frameId])
    useEffect(() => {
        if (!frameId) return
        if (autoSendRef.current) return

        if (messages.length === 1 && !generatedCode && !loading) {
            autoSendRef.current = true
            sendMessage(messages[0].content)
        }
    }, [messages, frameId])

    const getProjectDetails = async () => {
        try {
            const {data} =await axios.get(`/api/projects?projectId=${projectId}`)
            setProjectDetail(data.project)

        } catch (error) {
            toast.error('не удалось получить проект')
            console.log(error)
        }
    }

    const getFrameDetails = async () => {
        const result = await axios.get(`/api/frames?frameId=${frameId}`)

        setFrameDetail(result.data)
        setMessages(result.data?.chatMessages || [])
        console.log('sendMessages')
        const designCode = result.data?.designCode || ""
        if (designCode.includes("```html")) {
            setGeneratedCode(
                designCode.slice(designCode.indexOf("```html") + 7).replace(/```$/, "")
            )
        } else {
            setGeneratedCode(designCode)
        }
    }



    console.log("generateCOde " + generatedCode)
    console.log(loading)
    const sendMessage = async (userInput: string) => {
        if (!userInput.trim()) return
        setLoading(true)
          setMessages((prev) => [...prev, { role: "user", content: userInput }])

        try {
            const creditRes = await axios.post('/api/use-credit');
            toast.success(`1 звезда использована! Осталось: ${creditRes.data.credits}`);

            const response = await fetch("/api/ai-model", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    messages: [
                        ...messages,
                        {
                            role: "user",
                            content: PROMPT.replace("{userInput}", userInput),
                        },
                    ],
                    frameId,
                    apiKey: projectDetail.apiKey
                }),
            });

            const data = await response.json();
            const text = data.content || "";

            let isCode = false;
            let extractedCode = "";

            if (text.includes("```html")) {
                isCode = true;
                const start = text.indexOf("```html") + 7;
                const end = text.lastIndexOf("```");
                extractedCode = text.slice(start, end).trim();
            }
            setGeneratedCode(extractedCode);


            await saveGeneratedCode(text)

            setMessages((prev) => [
                ...prev,
                { role: "assistant", content: text }
            ])

            await axios.put('/api/chats', {
                messages: [...messages, { role: "assistant", content: text }],
                frameId
            })

            window.location.reload()
        }catch (err: any) {
            console.error(err)

            let errorMessage = "⚠️ Ошибка при генерации кода"

            if (err?.response?.data?.error === "REGION_NOT_SUPPORTED") {
                errorMessage =
                    "🚫 AI недоступен в вашем регионе. Попробуйте включить VPN или выбрать другой регион."
            }

            setMessages((prev) => [
                ...prev,
                {
                    role: "assistant",
                    content: errorMessage,
                },
            ])

            toast.error(errorMessage)
        }
    };
    console.log('generatedCode===')
    console.log(generatedCode)
    console.log('frameDetail===')
    console.log(frameDetail)

    const saveMessages = async () => {
        await axios.put('/api/chats', {
            messages,
            frameId
        })
    }

    const saveGeneratedCode = async (designCode: string) => {
        await axios.put('/api/frames', {
            designCode,
            frameId,
            projectId
        })
        toast.success('Вебсайт готов!')
    }

    useEffect(() => {
        if (messages?.length > 0) {
            saveMessages()
        }
    }, [messages])

    console.log('loading===')
    console.log(loading)

    return (
        <div>
            <PlaygroundHeader
                projectId={projectId}

                isChatOpen={isChatOpen}
                onToggleChat={() => setIsChatOpen(prev => !prev)}
            />

            <div className="flex">
                {isChatOpen && (
                    <ChatSection

                        loading={loading}
                        onSend={(input) => sendMessage(input)}
                        chatMessages={messages}
                    />
                )}

                {loading ? (
                    <SkeletonLoader />
                ) : (
                    <WebsiteDesign generatedCode={generatedCode.replace('```', '')} />
                )}
            </div>
        </div>
    )
}

export default PlaygroundPage
