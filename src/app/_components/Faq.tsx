'use client'
import { motion } from "framer-motion"

const FAQ = () => {
    const faqs = [
        {
            q: "Нужно ли уметь программировать?",
            a: "Нет. Просто опиши идею — Websity сам создаст сайт."
        },
        {
            q: "Можно ли редактировать сайт?",
            a: "Да, ты можешь менять текст, дизайн и структуру в любое время."
        },
        {
            q: "Это бесплатно?",
            a: "С каждым созданным сайтом ИИ тратится 1 звезда, вы можете приобрести звезды на pricing странице"
        },
        {
            q: "Какие сайты можно создать?",
            a: "Лендинги, портфолио, стартап-сайты, MVP и многое другое."
        }
    ]

    return (
        <section id='faq' className="max-w-4xl mx-auto py-20 px-4">
            <h2 className="text-4xl font-bold text-center mb-12">
                Частые вопросы
            </h2>

            <div className="space-y-6">
                {faqs.map((item, i) => (
                    <motion.div
                        key={i}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.4, delay: i * 0.1 }}
                        viewport={{ once: true }}
                        className="p-6 rounded-2xl border bg-sidebar/50 dark:bg-sidebar/70 backdrop-blur-md"
                    >
                        <h3 className="text-lg font-semibold mb-2">{item.q}</h3>
                        <p className="text-muted-foreground">{item.a}</p>
                    </motion.div>
                ))}
            </div>
        </section>
    )
}

export default FAQ
