'use client';

import { useEvents } from "@/hooks/useEvent";
import { useEffect, useRef, useState } from "react";
import { useLogin } from "@/hooks/useLogin";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";

export default function NewEvent() {

    const { addEvent } = useEvents();
    const router = useRouter();
    const { user, isLoading: isSessionLoading } = useLogin();

    useEffect(() => {
        if (!isSessionLoading && !user) router.replace("/login?redirect=%2Fevents%2Fnew");
    }, [isSessionLoading, user, router]);

    const [title, setTitle] = useState('');
    const [category, setCategory] = useState('');
    const [date, setDate] = useState('');
    const timeRef = useRef(null);
    const [location, setLocation] = useState('');
    const [description, setDescription] = useState('');
    const [maxParticipants, setMaxParticipants] = useState('');
    const [image, setImage] = useState('');
    const [errors, setErrors] = useState({});
    const [isSubmitting, setIsSubmitting] = useState(false);

    const validateForm = () => {
        const newErrors = {};

        // Titre: Min 5, max 100 caractères
        if (!title.trim()) {
            newErrors.title = 'Укажите название мероприятия';
        } else if (title.trim().length < 5) {
            newErrors.title = "Название должно содержать не менее 5 символов.";
        } else if (title.trim().length > 100) {
            newErrors.title = "Название не может превышать 100 символов.";
        }

        // Catégorie: Valeur parmi la liste
        if (!category) {
            newErrors.category = "Категория обязательна";
        }

        // Date: Date future uniquement
        if (!date) {
            newErrors.date = 'Укажите дату мероприятия';
        } else {
            const selectedDate = new Date(date);
            const today = new Date();
            today.setHours(0, 0, 0, 0);
            if (selectedDate < today) {
                newErrors.date = "Дата должна быть в будущем";
            }
        }

        // Heure: Format HH:MM
        if (!timeRef.current?.value) {
            newErrors.time = "Укажите время в формате ЧЧ:ММ";
        }

        // Lieu: Min 3, max 150 caractères
        if (!location.trim()) {
            newErrors.location = 'Укажите место проведения';
        } else if (location.trim().length < 5) {
            newErrors.location = "Местоположение должно содержать не менее 5 символов.";
        } else if (location.trim().length > 150) {
            newErrors.location = "Местоположение не может превышать 150 символов.";
        }

        // Description: Min 20, max 2000 caractères
        if (!description.trim()) {
            newErrors.description = 'Добавьте описание мероприятия';
        } else if (description.trim().length < 20) {
            newErrors.description = "Описание должно содержать не менее 20 символов.";
        } else if (description.trim().length > 1000) {
            newErrors.description = "Описание не может превышать 1000 символов.";
        }

        // Capacité max: Entier > 0, max 10000
        const capacity = parseInt(maxParticipants, 10);
        if (!maxParticipants) {
            newErrors.maxParticipants = "Укажите количество участников";
        } else if (isNaN(capacity) || capacity <= 0) {
            newErrors.maxParticipants = "Количество участников должно быть больше нуля.";
        } else if (capacity > 10000) {
            newErrors.maxParticipants = "Количество участников не может превышать 10000";
        }

        // Image URL: URL valide ou vide (optionnel)
        if (image.trim()) {
            try {
                new URL(image);
            } catch {
                newErrors.image = "URL изображения недействителен.";
            }
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = async (event) => {
        event.preventDefault();

        if (!validateForm()) {
            return;
        }

        setIsSubmitting(true);

        try {
            await addEvent({
                title,
                category: Number(category),
                date,
                time: timeRef.current.value,
                location,
                description,
                maxParticipants: Number(maxParticipants),
                image,
            });

            toast.success("Событие успешно создано!", {
                description: 'Открываем список мероприятий...'
            });

            setTimeout(() => {
                router.push('/events');
            }, 1500);
        } catch (error) {
            toast.error(error.message || "Произошла ошибка при создании");
        } finally {
            setIsSubmitting(false);
        }
    };

    if (isSessionLoading || !user) return null;

    return (
        <div className="max-w-2xl mx-auto p-6">
            <Card>
                <CardHeader>
                    <CardTitle className="text-3xl">{"Создать мероприятие"}</CardTitle>
                </CardHeader>
                <CardContent>
                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div className="space-y-2">
                            <Label htmlFor="title">{"Название"}</Label>
                            <Input
                                type="text"
                                id="title"
                                value={title}
                                onChange={e => setTitle(e.target.value)}
                                className={errors.title ? 'border-red-500' : ''}
                                placeholder="Название вашего мероприятия"
                            />
                            {errors.title && <p className="text-red-500 text-sm">{errors.title}</p>}
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="category">{"Категория"}</Label>
                            <Select value={category} onValueChange={setCategory}>
                                <SelectTrigger className={errors.category ? 'border-red-500' : ''}>
                                    <SelectValue placeholder="Выберите категорию" />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="1">{"Мастер-класс"}</SelectItem>
                                    <SelectItem value="2">{"Концерт"}</SelectItem>
                                    <SelectItem value="3">{"Конференция"}</SelectItem>
                                    <SelectItem value="4">{"Прогулка"}</SelectItem>
                                    <SelectItem value="5">{"Спорт"}</SelectItem>
                                </SelectContent>
                            </Select>
                            {errors.category && <p className="text-red-500 text-sm">{errors.category}</p>}
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                            <div className="space-y-2">
                                <Label htmlFor="date">{"Дата"}</Label>
                                <Input
                                    type="date"
                                    id="date"
                                    value={date}
                                    onChange={e => setDate(e.target.value)}
                                    className={errors.date ? 'border-red-500' : ''}
                                />
                                {errors.date && <p className="text-red-500 text-sm">{errors.date}</p>}
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="time">{"Время"}</Label>
                                <Input
                                    type="time"
                                    id="time"
                                    ref={timeRef}
                                    defaultValue="12:00"
                                    className={errors.time ? 'border-red-500' : ''}
                                />
                                {errors.time && <p className="text-red-500 text-sm">{errors.time}</p>}
                            </div>
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="location">{"Место"}</Label>
                            <Input
                                type="text"
                                id="location"
                                value={location}
                                onChange={e => setLocation(e.target.value)}
                                className={errors.location ? 'border-red-500' : ''}
                                placeholder="Адрес или название места"
                            />
                            {errors.location && <p className="text-red-500 text-sm">{errors.location}</p>}
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="description">{"Описание"}</Label>
                            <Textarea
                                id="description"
                                value={description}
                                onChange={e => setDescription(e.target.value)}
                                rows={4}
                                className={errors.description ? 'border-red-500' : ''}
                                placeholder="Опишите ваше мероприятие..."
                            />
                            {errors.description && <p className="text-red-500 text-sm">{errors.description}</p>}
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="maxParticipants">{"Максимум участников"}</Label>
                            <Input
                                type="number"
                                id="maxParticipants"
                                value={maxParticipants}
                                onChange={e => setMaxParticipants(e.target.value)}
                                className={errors.maxParticipants ? 'border-red-500' : ''}
                                placeholder="Количество участников"
                                min="1"
                            />
                            {errors.maxParticipants && <p className="text-red-500 text-sm">{errors.maxParticipants}</p>}
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="image">{"\n                                URL-адрес изображения "}<span className="text-gray-400 font-normal">{"(необязательный)"}</span>
                            </Label>
                            <Input
                                type="text"
                                id="image"
                                value={image}
                                onChange={e => setImage(e.target.value)}
                                className={errors.image ? 'border-red-500' : ''}
                                placeholder="https://exemple.com/image.jpg"
                            />
                            {errors.image && <p className="text-red-500 text-sm">{errors.image}</p>}
                        </div>

                        <Button
                            type="submit"
                            disabled={isSubmitting}
                            className="w-full"
                        >
                            {isSubmitting ? (
                                <>
                                    <svg className="animate-spin h-5 w-5 mr-2" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                    </svg>{"\n                                    Создание в процессе...\n                                "}</>
                            ) : (
                                "Создать событие"
                            )}
                        </Button>
                    </form>
                </CardContent>
            </Card>
        </div>
    );
}