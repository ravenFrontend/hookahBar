"use client";

import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@/components/ui/drawer";
import { useState, useEffect } from "react";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Calendar } from "@/components/ui/calendar";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { format } from "date-fns";
import { ru } from "date-fns/locale";
import { CalendarIcon } from "lucide-react";
import { cn } from "@/lib/utils";

export default function Card({ id, title, category, capacity, price }) {
  return (
    <CardWithDrawer
      id={id}
      title={title}
      category={category}
      capacity={capacity}
      price={price}
    />
  );
}

function CardWithDrawer({ id, title, category, capacity, price }) {
  const [guestCount, setGuestCount] = useState(1);
  const [date, setDate] = useState();
  const [time, setTime] = useState("");
  const [isOpen, setIsOpen] = useState(false);

  const times = [
    "10:00",
    "11:00",
    "12:00",
    "13:00",
    "14:00",
    "15:00",
    "16:00",
    "17:00",
    "18:00",
    "19:00",
    "20:00",
  ];

  const increment = () => {
    if (guestCount < capacity) setGuestCount(guestCount + 1);
  };

  const decrement = () => {
    if (guestCount > 1) setGuestCount(guestCount - 1);
  };

  // Отключаем вертикальные свайпы Telegram при открытии drawer
  useEffect(() => {
    const tg = window?.Telegram?.WebApp;

    if (isOpen) {
      // Отключаем свайп для закрытия mini app
      tg?.disableVerticalSwipes?.();
      // Фиксируем позицию viewport
      document.body.style.overflow = "hidden";
      document.body.style.position = "fixed";
      document.body.style.width = "100%";
      document.body.style.top = `-${window.scrollY}px`;
    } else {
      // Включаем обратно при закрытии
      tg?.enableVerticalSwipes?.();
      const scrollY = document.body.style.top;
      document.body.style.overflow = "";
      document.body.style.position = "";
      document.body.style.width = "";
      document.body.style.top = "";
      window.scrollTo(0, parseInt(scrollY || "0") * -1);
    }

    return () => {
      tg?.enableVerticalSwipes?.();
      document.body.style.overflow = "";
      document.body.style.position = "";
      document.body.style.width = "";
      document.body.style.top = "";
    };
  }, [isOpen]);

  return (
    <Drawer open={isOpen} onOpenChange={setIsOpen}>
      <DrawerTrigger asChild>
        <article className="bg-[#171717] p-5 rounded-sm cursor-pointer hover:opacity-90 transition-opacity border-l-2 border-[#356fcf]">
          <header className="flex justify-between items-center mb-5">
            <h3 className="text-white font-normal text-[12px] leading-[120%] opacity-[0.4]">
              {category}
            </h3>
            <span className="text-white font-normal text-[12px] leading-[120%] opacity-[0.4]">
              Свободен
            </span>
          </header>
          <span className="flex items-center justify-center mb-5">
            <svg
              width="200"
              height="120"
              viewBox="0 0 200 120"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path d="M65 25 C65 15 85 15 85 25" fill="#334155"></path>
              <rect
                x="62"
                y="15"
                width="26"
                height="15"
                rx="4"
                fill="#334155"
              ></rect>
              <rect
                x="98"
                y="15"
                width="26"
                height="15"
                rx="4"
                fill="#334155"
              ></rect>
              <rect
                x="134"
                y="15"
                width="26"
                height="15"
                rx="4"
                fill="#334155"
              ></rect>
              <rect
                x="62"
                y="90"
                width="26"
                height="15"
                rx="4"
                fill="#334155"
              ></rect>
              <rect
                x="98"
                y="90"
                width="26"
                height="15"
                rx="4"
                fill="#334155"
              ></rect>
              <rect
                x="134"
                y="90"
                width="26"
                height="15"
                rx="4"
                fill="#334155"
              ></rect>
              <rect
                x="50"
                y="35"
                width="122"
                height="50"
                rx="8"
                fill="#475569"
              ></rect>
              <path
                d="M35 45 C25 50 25 70 35 75"
                stroke="#475569"
                strokeWidth="6"
                strokeLinecap="round"
              ></path>
              <path
                d="M187 45 C197 50 197 70 187 75"
                stroke="#475569"
                strokeWidth="6"
                strokeLinecap="round"
              ></path>
              <text
                x="111"
                y="70"
                textAnchor="middle"
                fill="white"
                fontSize="24"
                fontWeight="bold"
                fontFamily="sans-serif"
              >
                2
              </text>
            </svg>
          </span>
          <footer className="flex justify-between items-center">
            <span className="flex flex-col gap-2">
              <p className="text-white font-normal text-[12px] leading-[120%] opacity-[0.4]">
                Стоимость
              </p>
              <p className="text-white">{price}</p>
            </span>
            <span className="flex flex-col gap-2">
              <p className="text-white font-normal text-[12px] leading-[120%] opacity-[0.4]">
                Вместимость
              </p>
              <p className="text-white flex items-center gap-2">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M18 21a8 8 0 0 0-16 0" />
                  <circle cx="10" cy="8" r="5" />
                  <path d="M22 20c0-3.37-2-6.5-4-8a5 5 0 0 0-.45-8.3" />
                </svg>
                до {capacity} человек
              </p>
            </span>
          </footer>
        </article>
      </DrawerTrigger>
      <DrawerContent>
        <div className="mx-auto w-full max-w-sm">
          <DrawerHeader>
            <DrawerTitle>
              {category} #{title}
            </DrawerTitle>
            <DrawerDescription>
              Стоимость: {price}, вместимость до {capacity} человек.
            </DrawerDescription>
          </DrawerHeader>
          <div className="px-4 py-2 space-y-4">
            {/* Date Picker */}
            <div>
              <label className="block text-sm font-medium mb-2">Дата</label>
              <Popover>
                <PopoverTrigger asChild>
                  <Button
                    variant="outline"
                    className={cn(
                      "w-full justify-start text-left font-normal",
                      !date && "text-muted-foreground"
                    )}
                  >
                    <CalendarIcon className="mr-2 h-4 w-4" />
                    {date ? (
                      format(date, "PPP", { locale: ru })
                    ) : (
                      <span>Выберите дату</span>
                    )}
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0" align="start">
                  <Calendar
                    mode="single"
                    selected={date}
                    onSelect={setDate}
                    locale={ru}
                    initialFocus
                  />
                </PopoverContent>
              </Popover>
            </div>
            {/* Выбор времени */}
            <div>
              <label className="block text-sm font-medium mb-2">Время</label>
              <Select onValueChange={setTime}>
                <SelectTrigger>
                  <SelectValue placeholder="Выберите время" />
                </SelectTrigger>
                <SelectContent>
                  {times.map((t) => (
                    <SelectItem key={t} value={t}>
                      {t}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            {/* Количество гостей */}
            <div>
              <label className="block text-sm font-medium mb-2">
                Количество гостей
              </label>
              <div className="flex items-center gap-4">
                <Button
                  variant="outline"
                  size="icon"
                  onClick={decrement}
                  disabled={guestCount <= 1}
                >
                  −
                </Button>
                <span className="text-lg font-medium">{guestCount}</span>
                <Button
                  variant="outline"
                  size="icon"
                  onClick={increment}
                  disabled={guestCount >= capacity}
                >
                  +
                </Button>
              </div>
            </div>
          </div>
          <DrawerFooter>
            <Button className="w-full">Забронировать</Button>
            <DrawerClose asChild>
              <Button variant="outline" className="w-full">
                Отмена
              </Button>
            </DrawerClose>
          </DrawerFooter>
        </div>
      </DrawerContent>
    </Drawer>
  );
}
