import Link from 'next/link';

export default function LegalNotice() {
    return (
        <div className="max-w-4xl mx-auto px-4 py-12">
            <h1 className="text-4xl font-bold text-gray-900 mb-8">Юридическое уведомление</h1>
            <div className="space-y-8 text-gray-700 leading-relaxed">
                <p>EventHub — учебный проект для знакомства с мероприятиями и записью на них. Указанные организация и контактные данные вымышлены.</p>
                <section>
                    <h2 className="text-2xl font-semibold mb-3">Организатор проекта</h2>
                    <p>Сообщество «Городские встречи»</p>
                    <p>Санкт-Петербург, улица Примерная, дом 12</p>
                    <p>Электронная почта: contact@example.com</p>
                </section>
                <section>
                    <h2 className="text-2xl font-semibold mb-3">Использование сайта</h2>
                    <p>Информация о событиях, пользователях и организаторе приведена для демонстрации. Пожалуйста, используйте вымышленные данные при работе с сайтом.</p>
                </section>
                <section>
                    <h2 className="text-2xl font-semibold mb-3">Обратная связь</h2>
                    <p>Для демонстрации доступна <Link href="/contact" className="text-indigo-600 hover:underline">форма обратной связи</Link>.</p>
                </section>
            </div>
        </div>
    );
}
