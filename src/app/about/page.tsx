"use client"
import React from "react"
import { useScroll, useTransform } from "framer-motion"
import { GoogleGeminiEffect } from "@/components/ui/google-gemini-effect"
import { WobbleCard } from "@/components/ui/wobble-card"
import Footer from "@/app/_components/Footer"
import {Tabs, TabsContent, TabsList, TabsTrigger} from "@/components/ui/tabs"
import Navbar from "@/app/_components/Navbar";

const DummyImage = ({ src }: { src: string }) => {
    return (
        <img
            src={src}
            alt="Websity preview"
            width={1000}
            height={1000}
            className="object-cover object-left-top h-[65%] md:h-[90%] absolute -bottom-10 inset-x-0 w-[90%] rounded-xl mx-auto"
        />
    )
}

const AboutPage = () => {
    const ref = React.useRef(null)

    const { scrollYProgress } = useScroll({
        target: ref,
        offset: ["start start", "end start"],
    })

    const pathLengthFirst = useTransform(scrollYProgress, [0, 0.8], [0.2, 1.2])
    const pathLengthSecond = useTransform(scrollYProgress, [0, 0.8], [0.15, 1.2])
    const pathLengthThird = useTransform(scrollYProgress, [0, 0.8], [0.1, 1.2])
    const pathLengthFourth = useTransform(scrollYProgress, [0, 0.8], [0.05, 1.2])
    const pathLengthFifth = useTransform(scrollYProgress, [0, 0.8], [0, 1.2])

    const tabs = [
        {
            title: "Платформа",
            value: "platform",
            content: (
                <div className="w-full h-full rounded-2xl p-10 text-white bg-gradient-to-br from-primary/80 to-primary/40">
                    <p className="text-3xl font-bold mb-4">Websity — AI-платформа</p>
                    <p className="text-lg opacity-90 max-w-xl">
                        Создавайте современные сайты с помощью искусственного интеллекта —
                        от лендингов до сложных интерфейсов.
                    </p>

                </div>
            ),
        },
        {
            title: "Возможности",
            value: "features",
            content: (
                <div className="w-full h-full rounded-2xl p-10 text-white bg-gradient-to-br from-primary/40 to-primary/80">
                    <p className="text-3xl font-bold mb-4">Что умеет Websity</p>
                    <ul className="space-y-3 text-lg opacity-90">
                        <li>• Генерация UI и страниц</li>
                        <li>• Next.js + Tailwind код</li>
                        <li>• Мгновенная выдача source кода</li>
                        <li>• AI-редактирование</li>
                    </ul>
                    <DummyImage src="/images/features.webp" />
                </div>
            ),
        },
        {
            title: "Для кого",
            value: "who",
            content: (
                <div className="w-full h-full rounded-2xl p-10 text-white bg-gradient-to-br from-primary/20 to-primary/50">
                    <p className="text-3xl font-bold mb-4">Для кого Websity</p>
                    <p className="text-lg opacity-90 max-w-xl">
                        Стартапы, разработчики, дизайнеры, фаундеры и все, кому нужно быстро
                        запустить продукт.
                    </p>
                    <DummyImage src="/images/teams.webp" />
                </div>
            ),
        },
    ]

    return (
        <div className="bg-black text-white">

            <Navbar/>
            <div
                ref={ref}
                className="h-[200vh] w-full relative pt-10 overflow-hidden"
            >
                <GoogleGeminiEffect
                    pathLengths={[
                        pathLengthFirst,
                        pathLengthSecond,
                        pathLengthThird,
                        pathLengthFourth,
                        pathLengthFifth,
                    ]}
                />
            </div>

            {/* WOBBLE CARDS */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 max-w-7xl mx-auto px-6 -mt-20 relative z-10">

                <WobbleCard
                    containerClassName="col-span-1 lg:col-span-2 bg-gradient-to-br from-fuchsia-700 to-purple-900 min-h-[420px]"
                >
                    <div className="max-w-md">
                        <h2 className="text-3xl font-semibold mb-4">
                            Создавайте сайты в 10 раз быстрее
                        </h2>
                        <p className="text-neutral-200">
                            Websity использует ИИ для генерации готовых интерфейсов, страниц
                            и кода — без шаблонного мусора.
                        </p>
                    </div>
                    <img
                        src="/images/editor.webp"
                        alt="editor"
                        className="absolute -right-10 -bottom-10 w-[420px] rounded-xl"
                    />
                </WobbleCard>

                <WobbleCard containerClassName="bg-gradient-to-br from-indigo-700 to-blue-900 min-h-[420px]">
                    <h2 className="text-3xl font-semibold mb-4">
                        Мгновенная выдача кода
                    </h2>
                    <p className="text-neutral-200">
                       Вы можете достичь и  скопировать код сгенерируемого сайта!
                    </p>
                </WobbleCard>

                <WobbleCard containerClassName="col-span-1 lg:col-span-3 bg-gradient-to-br from-emerald-700 to-teal-900 min-h-[420px]">
                    <div className="max-w-lg">
                        <h2 className="text-3xl font-semibold mb-4">
                            От идеи до сайта — за минуты
                        </h2>
                        <p className="text-neutral-200">
                            Опишите идею — Websity сгенерирует дизайн, код и структуру проекта.
                        </p>
                    </div>
                    <img
                        src="/images/deploy.webp"
                        alt="deploy"
                        className="absolute -right-10 -bottom-10 w-[460px] rounded-xl"
                    />
                </WobbleCard>

            </div>

            {/* TABS */}
            <div className="h-[12rem] md:h-[20rem] max-w-5xl mx-auto my-40 px-6">
                <Tabs defaultValue={tabs[0].value}>
                    <TabsList>
                        {tabs.map((tab) => (
                            <TabsTrigger key={tab.value} value={tab.value}>
                                {tab.title}
                            </TabsTrigger>
                        ))}
                    </TabsList>

                    {tabs.map((tab) => (
                        <TabsContent key={tab.value} value={tab.value}>
                            {tab.content}
                        </TabsContent>
                    ))}
                </Tabs>
            </div>


            <div className="max-w-4xl mx-auto px-6 py-24">
                <h1 className="text-4xl font-bold mb-6">
                    О платформе Websity
                </h1>

                <p className="text-neutral-400 text-lg mb-10">
                    Websity — это AI-платформа для генерации современных веб-сайтов,
                    интерфейсов и проектов на базе Next.js.
                </p>

                <div className="space-y-8 text-neutral-300 leading-relaxed">
                    <p>
                        Мы создаём инструмент, который убирает рутину из веб-разработки.
                        Вам не нужно начинать с пустого файла — Websity делает основу за вас.
                    </p>

                    <p>
                        Платформа идеально подходит для быстрого MVP, лендингов,
                        маркетинговых сайтов и UI-прототипов.
                    </p>

                    <p>
                        Вы получаете чистый код, современный дизайн и возможность
                        доработки под свои нужды.
                    </p>
                </div>
            </div>
            <div className="max-w-4xl mx-auto px-6 py-24">
                <h1 className="text-4xl font-bold mb-6">
                    Условия использования
                </h1>

                <p className="text-muted-foreground mb-8">
                    Используя сервис Websity, вы соглашаетесь с настоящими
                    условиями использования. Пожалуйста, внимательно ознакомьтесь
                    с ними.
                </p>

                <div className="space-y-8 text-muted-foreground">
                    <section>
                        <h2 className="text-xl font-semibold mb-2">
                            1. Описание сервиса
                        </h2>
                        <p>
                            Websity — это онлайн-платформа, использующая
                            искусственный интеллект для генерации веб-сайтов,
                            пользовательских интерфейсов и связанных материалов.
                            Сервис предоставляется «как есть».
                        </p>
                    </section>

                    <section>
                        <h2 className="text-xl font-semibold mb-2">
                            2. Учётные записи
                        </h2>
                        <p>
                            Вы несёте ответственность за сохранность своей
                            учётной записи и всех действий, совершаемых под ней.
                            Запрещено передавать доступ третьим лицам.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-xl font-semibold mb-2">
                            3. Использование ИИ
                        </h2>
                        <p>
                            Сгенерированный контент создаётся автоматически
                            и может содержать неточности. Пользователь
                            самостоятельно проверяет и несёт ответственность
                            за итоговое использование материалов.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-xl font-semibold mb-2">
                            4. Ограничения
                        </h2>
                        <p>
                            Запрещено использовать Websity для незаконной
                            деятельности, распространения вредоносного кода,
                            нарушения авторских прав и попыток взлома сервиса.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-xl font-semibold mb-2">
                            5. Платные функции
                        </h2>
                        <p>
                            Некоторые функции могут быть доступны только
                            по подписке. Условия оплаты и возвратов
                            описываются отдельно на странице тарифов.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-xl font-semibold mb-2">
                            6. Ограничение ответственности
                        </h2>
                        <p>
                            Websity не несёт ответственности за прямой или
                            косвенный ущерб, возникший в результате использования
                            или невозможности использования сервиса.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-xl font-semibold mb-2">
                            7. Изменения условий
                        </h2>
                        <p>
                            Мы оставляем за собой право обновлять данные
                            условия в любое время. Актуальная версия всегда
                            доступна на этой странице.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-xl font-semibold mb-2">
                            8. Контакты
                        </h2>
                        <p>
                            По всем вопросам вы можете связаться с нами
                            через поддержку Websity.
                        </p>
                    </section>
                </div>

            </div>

            <Footer />
        </div>
    )
}

export default AboutPage
