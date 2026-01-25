'use client'
import React, { useState } from 'react'
import { Button } from "@/components/ui/button"
import { Form, FormField } from "@/components/ui/form"
import TextareaAutosize from "react-textarea-autosize"
import { cn, generateRandomFrameNumber } from "@/lib/utils"
import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import { z } from "zod"
import { ArrowUpIcon, Loader2Icon } from "lucide-react"
import axios from "axios"
import { toast } from "sonner"
import { v4 as uuidv4 } from "uuid"
import { useRouter } from "next/navigation"
import { motion } from "framer-motion"

import {
    Popover,
    PopoverContent,
    PopoverTrigger
} from "@/components/ui/popover"
import { useAuth } from "@/context/useAuth"
import { TextGenerateEffect } from "@/components/ui/text-generate-effect"
import { Dialog, DialogTrigger, DialogContent, DialogTitle, DialogDescription, DialogFooter, DialogClose } from "@/components/ui/dialog"

const formSchema = z.object({
    value: z.string().min(1, { message: 'value is required' }).max(10000, { message: 'Value is too long' }),
    apiKey: z.string().min(1, { message: 'API Key is required' }),
})

const Hero = () => {
    const [isFocused, setIsFocused] = useState(false)
    const [isPending, setIsPending] = useState(false)
    const [userInput, setUserInput] = useState('')
    const [showNoCredits, setShowNoCredits] = useState(false)
    const [isApiKeyDialogOpen, setIsApiKeyDialogOpen] = useState(false)
    const { user } = useAuth()
    const router = useRouter()

    const form = useForm<z.infer<typeof formSchema>>({
        resolver: zodResolver(formSchema),
        defaultValues: { value: "", apiKey: "" },
    })

    const onSelect = (value: string) => {
        setUserInput(value)
        form.setValue('value', value)
    }

    const updateApiKeyInProject = async (apiKey: string) => {
        try {
            await axios.put('/api/projects', { apiKey })  // API запрос для обновления API key
            toast.success("API Key обновлен!")
        } catch (error) {
            toast.error("Не удалось обновить API Key")
            console.error(error)
        }
    }

    const createNewProject = async () => {
        if (!userInput.trim()) {
            toast.error("Введите или выберите запрос")
            return
        }
        if (!user) {
            router.replace('/sign-up')
            return
        }
        const apiKey = form.getValues("apiKey")
        // Если API ключ не установлен, запрашиваем его у пользователя
        if (!apiKey) {
            setIsApiKeyDialogOpen(true)
            return
        }

        setIsPending(true)

        try {
            if (user?.credits <= 0) {
                setShowNoCredits(true)
                setIsPending(false)
                return
            }

            const projectId = uuidv4()
            const frameId = generateRandomFrameNumber()
            const messages = [{ role: 'user', content: userInput }]

            await axios.post('/api/projects', { projectId, frameId, messages, userInput, apiKey })
            toast.success('Проект создан!')
            router.push(`/playground/${projectId}?frameId=${frameId}`)
        } catch (error: any) {
            if (error.response?.status === 403) {
                setShowNoCredits(true)
            } else {
                toast.error(error?.response?.data?.error || 'Не удалось создать проект')
            }
            console.error(error)
        } finally {
            setIsPending(false)
        }
    }

    return (
        <section className="space-y-8 py-[16vh] 2xl:py-48 mx-auto">

            <div className="text-center max-w-4xl mx-auto">
                <TextGenerateEffect
                    words="Создавать сайты стало проще с помощью Websity"
                    className="text-4xl md:text-5xl font-bold"
                    duration={0.4}
                    highlightWord="Websity"
                />
                <motion.p
                    className="text-lg md:text-xl text-muted-foreground mt-4"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 1.8 }}
                >
                    Проектируйте сайты за секунды, используя новейшие технологии ИИ
                </motion.p>
            </div>

            <div className="max-w-3xl mx-auto w-full">
                <Form {...form}>
                    <section className="space-y-6">
                        <form
                            onSubmit={(e) => { e.preventDefault(); createNewProject() }}
                            className={cn(
                                'relative border p-4 pt-1 rounded-xl bg-sidebar dark:bg-sidebar transition-all',
                                isFocused && "shadow-xs"
                            )}
                        >
                            <FormField
                                name="value"
                                render={() => (
                                    <TextareaAutosize
                                        disabled={isPending}
                                        value={userInput}
                                        onChange={(e) => {
                                            setUserInput(e.target.value)
                                            form.setValue('value', e.target.value)
                                        }}
                                        onFocus={() => setIsFocused(true)}
                                        onBlur={() => setIsFocused(false)}
                                        minRows={2}
                                        maxRows={8}
                                        className="pt-4 resize-none border-none w-full outline-none bg-transparent"
                                        placeholder="Какой сайт вы бы хотели увидеть"
                                        onKeyDown={(e) => {
                                            if (e.key === 'Enter' && !e.shiftKey) {
                                                e.preventDefault()
                                                if (user?.credits <= 0) {
                                                    setShowNoCredits(true)
                                                } else {
                                                    createNewProject()
                                                }
                                            }
                                        }}
                                    />
                                )}
                            />

                            <div className="flex gap-x-2 items-end justify-between pt-2">
                                <div className="text-[10px] text-muted-foreground font-mono">
                                    <kbd className="ml-auto inline-flex h-5 select-none items-center gap-1 rounded border bg-muted px-1.5 font-mono text-[10px] font-medium text-muted-foreground">
                                        Enter
                                    </kbd>{' '}
                                    для отправки
                                </div>

                                <Popover open={showNoCredits} onOpenChange={setShowNoCredits}>
                                    <PopoverTrigger asChild>
                                        <Button
                                            type="submit"
                                            onClick={(e) => {
                                                e.preventDefault();
                                                if (user?.credits <= 0) {
                                                    setShowNoCredits(true);
                                                } else {
                                                    createNewProject();
                                                }
                                            }}
                                            disabled={isPending}
                                            className={cn('size-8 rounded-full', isPending && 'bg-muted-foreground border')}
                                        >
                                            {isPending ? <Loader2Icon className="size-4 animate-spin" /> : <ArrowUpIcon />}
                                        </Button>
                                    </PopoverTrigger>

                                    <PopoverContent className="w-64">
                                        <p className="text-sm text-center text-red-600 mb-2">
                                            Недостаточно звёзд для создания проекта!
                                        </p>
                                        <Button className="w-full" onClick={() => router.push('/pricing')}>
                                            Купить звёзды
                                        </Button>
                                    </PopoverContent>
                                </Popover>
                            </div>
                        </form>

                        <div className="flex-wrap justify-center gap-2 hidden md:flex max-w-3xl">
                            {[
                                'Создай лэндинговую страницу для стартапа',
                                'Сгенерируй калькулятор приложение',
                                'Сделай портфолио разработчика за 1 минуту'
                            ].map((template, index) => (
                                <Button
                                    key={index}
                                    variant="outline"
                                    size="sm"
                                    className="bg-white flex items-center dark:bg-sidebar"
                                    onClick={() => onSelect(template)}
                                >
                                    {template}
                                </Button>
                            ))}
                        </div>
                    </section>
                </Form>
            </div>

            {/* Dialog for API Key */}
            <Dialog open={isApiKeyDialogOpen} onOpenChange={setIsApiKeyDialogOpen}>
                <DialogTrigger asChild>
                    <Button hidden>Open Dialog</Button>
                </DialogTrigger>

                <DialogContent>
                    <DialogTitle>Введите ваш Gemini API Key</DialogTitle>
                    <DialogDescription>
                        Для создания проекта, вам необходимо ввести свой <strong>Gemini API Key</strong>. Чтобы получить его, посетите:
                        <a href="https://gemini.example.com" target="_blank" className="text-blue-500"> https://ai.google.dev</a>.
                    </DialogDescription>
                    <Form {...form}>
                        <FormField
                            name="apiKey"
                            render={() => (
                                <TextareaAutosize
                                    value={form.getValues("apiKey")}
                                    onChange={(e) => form.setValue('apiKey', e.target.value)}
                                    className="resize-none border p-2 w-full"
                                    placeholder="Введите API Key"
                                />
                            )}
                        />
                        <DialogFooter>
                            <Button
                                onClick={() => {
                                    const apiKey = form.getValues("apiKey")
                                    updateApiKeyInProject(apiKey)
                                    setIsApiKeyDialogOpen(false)
                                }}
                            >
                                Сохранить API Key
                            </Button>
                            <DialogClose asChild>
                                <Button variant="outline">Закрыть</Button>
                            </DialogClose>
                        </DialogFooter>
                    </Form>
                </DialogContent>
            </Dialog>
        </section>
    )
}

export default Hero
