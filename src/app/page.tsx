'use client'
import React, {useRef} from 'react'

import {Button} from "@/components/ui/button";
import {motion, useScroll, useTransform} from 'framer-motion'
import Navbar from "@/app/_components/Navbar";
import Link from "next/link";
import Hero from "@/app/_components/Hero";
import {ArrowUp, Stars} from "lucide-react";
import Footer from "@/app/_components/Footer";
import {InfiniteMovingCards} from "@/components/ui/infinite-moving-cards";
import FAQ from "@/app/_components/Faq";
import FloatingAssistant from "@/app/_components/FloatingAssistant";
import {Card, CardContent, CardHeader, CardTitle} from "@/components/ui/card";


const HomePage = () => {
    const ctaRef = useRef<HTMLDivElement>(null)

    const { scrollYProgress } = useScroll({
        target: ctaRef,
        offset: ["start end", "end start"],
    })


    const bgY = useTransform(scrollYProgress, [0, 1], ["-20%", "20%"])


    const textY = useTransform(scrollYProgress, [0.25, 0.55], ["80px", "0px"])
    const textOpacity = useTransform(scrollYProgress, [0.25, 0.45], [0, 1])
    const textScale = useTransform(scrollYProgress, [0.25, 0.55], [0.94, 1])
    const testimonials = [
        {
            quote:
                "Это было лучшее из времён, это было худшее из времён. Так же и с технологиями: Websity превращает хаос идей в ясный, красивый сайт — будто волшебство, только с ИИ.",
            name: "Чарльз Диккенс",
            title: "Автор классических историй, вдохновлённых инновациями",
        },
        {
            quote:
                "Быть или не быть онлайн — вот в чём вопрос. Websity делает выбор очевидным: создать сайт проще, чем написать сонет.",
            name: "Уильям Шекспир",
            title: "Драматург цифровой эпохи",
        },
        {
            quote:
                "Всё, что мы видим или представляем, — всего лишь идея, пока Websity не превратит её в настоящий сайт.",
            name: "Эдгар Аллан По",
            title: "Мастер вдохновения и воображения",
        },
        {
            quote:
                "Общеизвестная истина: любой бизнес, обладающий хорошим продуктом, должен иметь сайт — особенно, если он создан с помощью Websity.",
            name: "Джейн Остин",
            title: "Писательница, ценящая гармонию и эстетику",
        },
        {
            quote:
                "Зовите меня Исмаил. Когда-то я искал смысл в безбрежном океане идей. Теперь я просто открываю Websity и создаю сайт, который говорит сам за себя.",
            name: "Герман Мелвилл",
            title: "Путешественник по волнам вдохновения",
        },
    ];
    const creditOptions = [
        { credits: 5, price: 500, variantId: "12345", redirect: () => window.location.href = "https://websity.lemonsqueezy.com/buy/961db7ee-80a9-4e30-8bed-3259ad456476" },
        { credits: 10, price: 900, variantId: "12346", redirect: () => window.location.href = "https://websity.lemonsqueezy.com/buy/655f7132-2f94-425f-9989-4449ee74f84c" },
        { credits: 15, price: 1300, variantId: "12347", redirect: () => window.location.href = "https://websity.lemonsqueezy.com/buy/3d75fc02-c9f4-4bb1-bcf4-a8062893dbb1" },
        { credits: 20, price: 1600, variantId: "12348", redirect: () => window.location.href = "https://websity.lemonsqueezy.com/buy/122afb0b-1501-4e75-9826-b983708e2595" },
    ];

    return (
        <div >
            <div className="relative min-h-screen w-full overflow-hidden ">
                <div className="absolute z-20  h-[500px] w-[500px] bg-primary blur-[140px] rounded-full -top-40 -left-40" />
                <div className="absolute z-20 h-[400px] w-[400px] bg-primary blur-[140px] rounded-full top-20 right-[-200px]" />
                <div className="absolute z-20 h-[500px] w-[500px] bg-primary blur-[140px] rounded-full bottom-[-200px] left-1/3" />
                <div className="absolute z-20 h-[400px] w-[400px] bg-primary blur-[140px] rounded-full top-[300px] left-1/2" />

                <Navbar/>
            <Hero/>
            <div className='flex items-center justify-center w-full mb-4'>
                <Button >
                    <Link className='flex items-center gap-3' href='/workspace'>
                        <ArrowUp/>
                        Начать сейчас
                    </Link>

                </Button>
            </div>
            <motion.div
                className="grid mt-6 grid-cols-1 md:grid-cols-3 gap-6 mt-16 max-w-5xl mx-auto"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1, delay: 2.5 }}
            >
                {[
                    {
                        title: "Мощный ИИ-конструктор",
                        desc: "Создавайте полноценные сайты всего по одному запросу — без кода, без шаблонов.",
                        icon: "🤖",
                    },
                    {
                        title: "Мгновенный запуск",
                        desc: "Проект генерируется за считанные секунды. Вы сразу видите результат в реальном времени.",
                        icon: "⚡",
                    },
                    {
                        title: "Гибкость и стиль",
                        desc: "Настраивайте дизайн, тексты и структуру. Websity подстроится под ваш бренд.",
                        icon: "🎨",
                    },
                ].map((card, i) => (
                    <motion.div
                        key={i}
                        className="p-6 border rounded-2xl bg-sidebar/50 dark:bg-sidebar/70 backdrop-blur-md hover:shadow-lg transition-all"
                        whileHover={{ scale: 1.03, y: -4 }}
                        transition={{ type: "spring", stiffness: 200, damping: 15 }}
                    >
                        <div className="text-4xl mb-4">{card.icon}</div>
                        <h3 className="text-xl font-semibold mb-2 dark:text-primary text-primary">
                            {card.title}
                        </h3>
                        <p className="text-muted-foreground">{card.desc}</p>
                    </motion.div>
                ))}
            </motion.div>


            <section className="py-20 mt-20 max-w-5xl mx-auto text-center">
                <h2 className="text-4xl font-bold mb-20">Как работает Websity</h2>
                <div className="grid mt-8 md:grid-cols-3 gap-8">
                    {[
                        {
                            step: "1",
                            title: "Опиши свою идею",
                            desc: "Напиши, какой сайт тебе нужен — например, лендинг кофейни или портфолио дизайнера.",
                        },
                        {
                            step: "2",
                            title: "ИИ создаёт сайт",
                            desc: "Websity анализирует запрос и генерирует современный адаптивный сайт за секунды.",
                        },
                        {
                            step: "3",
                            title: "Редактируй и публикуй",
                            desc: "Добавь свои тексты, фото и стиль. Готово — сайт уже онлайн!",
                        },
                    ].map((item, i) => (
                        <motion.div
                            key={i}
                            whileHover={{ scale: 1.05 }}
                            className="p-8 rounded-2xl border bg-sidebar/50 dark:bg-sidebar/70 backdrop-blur-md"
                        >
                            <div className="text-4xl font-bold text-primary mb-4">{item.step}</div>
                            <h3 className="text-xl font-semibold mb-2">{item.title}</h3>
                            <p className="text-muted-foreground">{item.desc}</p>
                        </motion.div>
                    ))}
                </div>
            </section>

            <div className="h-[40rem] rounded-md flex flex-col antialiased bg-white dark:bg-black dark:bg-grid-white/[0.05] items-center justify-center relative overflow-hidden">
                <InfiniteMovingCards
                    items={testimonials}
                    direction="right"
                    speed="slow"
                />
            </div>
            <FAQ/>

                <div className="relative min-h-screen bg-background overflow-hidden">

                    <div className="  py-20 px-4">


                        <div className="max-w-5xl mx-auto text-center mb-16">
                            <h1 className="text-4xl md:text-5xl font-bold mb-4 ">
                                Выберите свой <span className="text-primary">план</span>
                            </h1>
                            <p className="text-gray-500 text-lg max-w-2xl mx-auto">
                                Покупайте звезды для создания сайтов с помощью Websity.
                                Больше звезд — выгоднее!
                            </p>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto">
                            {creditOptions.map((plan, i) => (
                                <motion.div
                                    key={plan.credits}
                                    initial={{ opacity: 0, y: 30 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: i * 0.1 }}
                                    whileHover={{ scale: 1.05 }}
                                >
                                    <Card className="border-2 border-transparent hover:border-primary transition-all duration-300 shadow-md hover:shadow-xl rounded-2xl">
                                        <CardHeader className="text-center">
                                            <CardTitle className="text-xl font-semibold flex items-center justify-center gap-2 ">
                                                <Stars className="text-primary" /> {plan.credits} звезд
                                            </CardTitle>
                                        </CardHeader>
                                        <CardContent className="flex flex-col items-center gap-2">
                                            <p className="text-4xl font-bold ">{plan.price} Руб</p>
                                            <p className="text-gray-500 text-sm">
                                                {plan.credits } генераций контента
                                            </p>
                                            <Button
                                                onClick={plan.redirect}
                                            >
                                                Купить
                                            </Button>
                                        </CardContent>
                                    </Card>
                                </motion.div>
                            ))}
                        </div>

                        <div className="mt-20 text-center text-gray-500 text-sm">
                            * 1 кредит = 10 генераций контента. Кредиты не сгорают.
                        </div>
                    </div>
                </div>

            <section
                ref={ctaRef}
                className="relative h-[80vh] flex items-center justify-center overflow-hidden"
            >

                <motion.div
                    style={{ y: bgY }}
                    className="absolute inset-0 bg-gradient-to-br from-primary/30 via-purple-500/20 to-pink-500/30 scale-125"
                />


                <div className="absolute inset-0 bg-black/20 dark:bg-black/40" />


                <motion.div
                    style={{
                        y: textY,
                        opacity: textOpacity,
                        scale: textScale,
                    }}
                    className="relative z-10 text-center max-w-2xl px-6"
                >
                    <h2 className="text-4xl md:text-5xl font-bold mb-6">
                       Готовы сгенерировать сайт за минуту?
                    </h2>

                    <p className="text-lg text-muted-foreground mb-8">
                      Опишите вашу идею и Websity создаст для вас это
                    </p>

                    <Button size="lg">
                        <Link href="/workspace">
                            Начать бесплатно
                        </Link>
                    </Button>
                </motion.div>
            </section>

            <Footer/>
            <FloatingAssistant/>
            </div>
        </div>
    )
}
export default HomePage
