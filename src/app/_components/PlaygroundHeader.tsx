'use client'
import React, { useState } from 'react'
import Image from 'next/image'
import { Button } from "@/components/ui/button"
import Link from 'next/link'
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger
} from "@/components/ui/dropdown-menu"
import { MessageCircle, MoreVertical, Sparkle } from "lucide-react"
import axios from "axios"
import { toast } from "sonner"
import {
    Dialog,
    DialogClose,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogTitle,
    DialogTrigger
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"

type Props = {
    isChatOpen: boolean
    onToggleChat: () => void
    projectId: string
}

const PlaygroundHeader = ({ isChatOpen, onToggleChat, projectId }: Props) => {
    const [apiKey, setApiKey] = useState("")
    const [loading, setLoading] = useState(false)
    const [onOpen, setOnOpen] = useState()
    const updateApiKey = async () => {
        if (!apiKey.trim()) {
            toast.error("Введите API key")
            return
        }

        try {
            setLoading(true)

            await axios.put('/api/projects', {
                projectId,
                apiKey
            })
            setOnOpen(false)
            toast.success("Gemini API key обновлён ✅")
            setApiKey("")
        } catch (error) {
            toast.error("Не удалось обновить API key")
            console.error(error)
        } finally {
            setLoading(false)
        }
    }

    return (
        <div className="px-4 py-2 flex items-center justify-between">
            <div className="flex items-center gap-4">
                <h2 className="font-semibold">Площадка</h2>

                <DropdownMenu open={onOpen} onOpenChange={setOnOpen}>
                    <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon">
                            <MoreVertical />
                        </Button>
                    </DropdownMenuTrigger>

                    <DropdownMenuContent align="end">
                        <DropdownMenuItem onClick={onToggleChat}>
                            <MessageCircle />
                            {isChatOpen ? "Скрыть чат" : "Показать чат"}
                        </DropdownMenuItem>

                        <Dialog>
                            <DialogTrigger asChild>
                                <DropdownMenuItem onSelect={(e) => e.preventDefault()}>
                                    <Sparkle />
                                    Обновить Gemini API Key
                                </DropdownMenuItem>
                            </DialogTrigger>

                            <DialogContent>
                                <DialogTitle>Gemini API Key</DialogTitle>

                                <DialogDescription>
                                    Введите ваш <strong>Gemini API Key</strong>.
                                    Получить ключ можно здесь:
                                    <a
                                        href="https://ai.google.dev"
                                        target="_blank"
                                        className="text-blue-500 block mt-1"
                                    >
                                        https://ai.google.dev
                                    </a>
                                </DialogDescription>

                                <Input
                                    placeholder="AIza..."
                                    value={apiKey}
                                    onChange={(e) => setApiKey(e.target.value)}
                                />

                                <DialogFooter>
                                    <Button onClick={updateApiKey} disabled={loading}>
                                        {loading ? "Сохраняю..." : "Сохранить"}
                                    </Button>

                                    <DialogClose asChild>
                                        <Button variant="outline">Закрыть</Button>
                                    </DialogClose>
                                </DialogFooter>
                            </DialogContent>
                        </Dialog>
                    </DropdownMenuContent>
                </DropdownMenu>
            </div>

            <Link href="/workspace">
                <Image
                    src="/logo.png"
                    alt="logo"
                    className="rounded-xl"
                    width={40}
                    height={30}
                />
            </Link>
        </div>
    )
}

export default PlaygroundHeader
