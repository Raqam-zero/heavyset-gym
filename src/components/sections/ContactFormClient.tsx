"use client";

import { useState } from "react";
import * as Select from "@radix-ui/react-select";
import { LOCATIONS } from "@/data/heavyset";
import { CheckIcon } from "@/components/icons";

export function ContactFormClient() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [location, setLocation] = useState("Brooklyn");
  const [goal, setGoal] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim()) return;
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="rounded-[24px] min-[810px]:rounded-[32px] bg-[#151515] border border-[rgba(245,245,240,0.1)] p-8 min-[810px]:p-10 flex flex-col justify-center gap-5 min-h-[460px]">
        <span className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-[#c6ff00] text-[#0a0a0a]">
          <CheckIcon size={22} strokeWidth={2.2} />
        </span>
        <span className="font-mono-label text-[#c6ff00]">TRIAL BOOKED</span>
        <h2 className="font-display text-[clamp(28px,3.2vw,42px)] leading-[0.98] font-extrabold uppercase tracking-[-0.03em] text-[#f5f5f0]">
          SEE YOU ON THE FLOOR, {name.split(" ")[0].toUpperCase()}.
        </h2>
        <p className="text-[16px] leading-[1.6] text-[rgba(245,245,240,0.68)] max-w-[460px]">
          A coach from Heavyset {location} will text you within the hour to lock
          in your first free class.
        </p>
        <button
          type="button"
          onClick={() => {
            setSubmitted(false);
            setName("");
            setEmail("");
            setPhone("");
            setGoal("");
          }}
          className="mt-2 self-start rounded-full border border-[rgba(245,245,240,0.2)] px-5 py-2.5 text-[14px] font-medium text-[#f5f5f0] hover:border-[#c6ff00] hover:text-[#c6ff00] transition-colors cursor-pointer"
        >
          Book another trial
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-[24px] min-[810px]:rounded-[32px] bg-[#151515] border border-[rgba(245,245,240,0.08)] p-6 min-[810px]:p-8 flex flex-col gap-5"
    >
      <div className="grid grid-cols-1 min-[640px]:grid-cols-2 gap-4">
        <div className="flex flex-col gap-2">
          <label
            htmlFor="contact-name"
            className="font-mono-label text-[rgba(245,245,240,0.58)]"
          >
            NAME
          </label>
          <input
            id="contact-name"
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Jane Doe"
            className="w-full rounded-[12px] border border-[rgba(245,245,240,0.1)] bg-[#0a0a0a] px-4 py-3.5 text-[15px] text-[#f5f5f0] placeholder:text-[rgba(245,245,240,0.3)] focus:border-[#c6ff00] focus:outline-none"
          />
        </div>

        <div className="flex flex-col gap-2">
          <label
            htmlFor="contact-email"
            className="font-mono-label text-[rgba(245,245,240,0.58)]"
          >
            EMAIL
          </label>
          <input
            id="contact-email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="jane@company.com"
            className="w-full rounded-[12px] border border-[rgba(245,245,240,0.1)] bg-[#0a0a0a] px-4 py-3.5 text-[15px] text-[#f5f5f0] placeholder:text-[rgba(245,245,240,0.3)] focus:border-[#c6ff00] focus:outline-none"
          />
        </div>
      </div>

      <div className="flex flex-col gap-2">
        <label
          htmlFor="contact-phone"
          className="font-mono-label text-[rgba(245,245,240,0.58)]"
        >
          PHONE
        </label>
        <input
          id="contact-phone"
          type="tel"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          placeholder="+1 555 000 0000"
          className="w-full rounded-[12px] border border-[rgba(245,245,240,0.1)] bg-[#0a0a0a] px-4 py-3.5 text-[15px] text-[#f5f5f0] placeholder:text-[rgba(245,245,240,0.3)] focus:border-[#c6ff00] focus:outline-none"
        />
      </div>

      <div className="flex flex-col gap-2">
        <span className="font-mono-label text-[rgba(245,245,240,0.58)]">
          LOCATION
        </span>
        <Select.Root value={location} onValueChange={setLocation}>
          <Select.Trigger
            aria-label="Gym location"
            className="flex w-full items-center justify-between rounded-[12px] border border-[rgba(245,245,240,0.1)] bg-[#0a0a0a] px-4 py-3.5 text-[15px] text-[#f5f5f0] focus:border-[#c6ff00] focus:outline-none cursor-pointer"
          >
            <Select.Value />
            <Select.Icon className="text-[rgba(245,245,240,0.5)] text-[12px]">
              ▾
            </Select.Icon>
          </Select.Trigger>
          <Select.Portal>
            <Select.Content
              position="popper"
              sideOffset={6}
              className="z-50 min-w-[var(--radix-select-trigger-width)] overflow-hidden rounded-[14px] border border-[rgba(245,245,240,0.14)] bg-[#151515] p-1.5 shadow-2xl"
            >
              <Select.Viewport>
                {LOCATIONS.map((loc) => (
                  <Select.Item
                    key={loc.value}
                    value={loc.value}
                    className="flex items-center justify-between rounded-[10px] px-3.5 py-2.5 text-[15px] text-[#f5f5f0] outline-none cursor-pointer data-[highlighted]:bg-[#c6ff00] data-[highlighted]:text-[#0a0a0a]"
                  >
                    <Select.ItemText>{loc.value}</Select.ItemText>
                    <Select.ItemIndicator>
                      <CheckIcon size={15} strokeWidth={2} />
                    </Select.ItemIndicator>
                  </Select.Item>
                ))}
              </Select.Viewport>
            </Select.Content>
          </Select.Portal>
        </Select.Root>
      </div>

      <div className="flex flex-col gap-2">
        <label
          htmlFor="contact-goal"
          className="font-mono-label text-[rgba(245,245,240,0.58)]"
        >
          YOUR GOAL
        </label>
        <textarea
          id="contact-goal"
          rows={4}
          value={goal}
          onChange={(e) => setGoal(e.target.value)}
          placeholder="Get stronger, lose weight, learn to box... tell us what you want"
          className="w-full rounded-[12px] border border-[rgba(245,245,240,0.1)] bg-[#0a0a0a] px-4 py-3.5 text-[15px] text-[#f5f5f0] placeholder:text-[rgba(245,245,240,0.3)] focus:border-[#c6ff00] focus:outline-none resize-y"
        />
      </div>

      <button
        type="submit"
        className="mt-1 w-full rounded-full bg-[#c6ff00] py-4 text-[15px] font-semibold text-[#0a0a0a] hover:bg-[#d2ff33] transition-colors cursor-pointer"
      >
        Book my free trial
      </button>
    </form>
  );
}
