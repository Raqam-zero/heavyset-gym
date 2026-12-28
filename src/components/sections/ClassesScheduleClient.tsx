"use client";

import { useState } from "react";
import * as Tabs from "@radix-ui/react-tabs";
import {
  DndContext,
  closestCenter,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
  type DragEndEvent,
} from "@dnd-kit/core";
import {
  arrayMove,
  SortableContext,
  sortableKeyboardCoordinates,
  useSortable,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import {
  CLASS_SCHEDULES,
  SCHEDULE_TABS,
  type ScheduleClass,
} from "@/data/heavyset";
import { CheckIcon, MenuIcon, PlusIcon } from "@/components/icons";
import { PillButton } from "@/components/PillButton";

const categoryStyles: Record<ScheduleClass["category"], string> = {
  STRENGTH: "bg-[#c6ff00] text-[#0a0a0a]",
  BOXING: "bg-[#ff4f1a] text-[#0a0a0a]",
  HIIT: "bg-[#f5f5f0] text-[#0a0a0a]",
  RECOVERY: "bg-[rgba(245,245,240,0.12)] text-[#f5f5f0]",
  ATHLETIC: "bg-[#c6ff00] text-[#0a0a0a]",
};

function SortableLineupItem({
  item,
  index,
  onRemove,
}: {
  item: ScheduleClass;
  index: number;
  onRemove: (id: string) => void;
}) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: item.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      className={`flex items-center justify-between gap-4 rounded-[16px] border px-4 py-3.5 transition-colors ${
        isDragging
          ? "z-20 border-[#c6ff00] bg-[#202020] shadow-xl"
          : "border-[rgba(245,245,240,0.1)] bg-[#0a0a0a]"
      }`}
    >
      <div className="flex items-center gap-3.5 min-w-0">
        <button
          type="button"
          aria-label={`Drag to reorder ${item.name}`}
          className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-[rgba(245,245,240,0.45)] hover:text-[#c6ff00] cursor-grab active:cursor-grabbing touch-none"
          {...attributes}
          {...listeners}
        >
          <MenuIcon size={16} strokeWidth={1.6} />
        </button>
        <span className="font-mono text-[12px] font-bold text-[#c6ff00] w-5 shrink-0">
          0{index + 1}
        </span>
        <div className="min-w-0">
          <p className="text-[15px] font-semibold text-[#f5f5f0] truncate">
            {item.name}
          </p>
          <p className="font-mono-label text-[rgba(245,245,240,0.5)]">
            {item.time} · {item.coach} · {item.room}
          </p>
        </div>
      </div>

      <button
        type="button"
        onClick={() => onRemove(item.id)}
        aria-label={`Remove ${item.name}`}
        className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[rgba(245,245,240,0.14)] text-[rgba(245,245,240,0.62)] hover:border-[#ff4f1a] hover:text-[#ff4f1a] transition-colors cursor-pointer"
      >
        <PlusIcon size={14} className="rotate-45" />
      </button>
    </div>
  );
}

export function ClassesScheduleClient() {
  const [lineup, setLineup] = useState<ScheduleClass[]>([
    CLASS_SCHEDULES[0],
    CLASS_SCHEDULES[1],
    CLASS_SCHEDULES[2],
  ]);

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 5 } }),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  );

  const toggleClass = (cls: ScheduleClass) => {
    setLineup((prev) =>
      prev.some((i) => i.id === cls.id)
        ? prev.filter((i) => i.id !== cls.id)
        : [...prev, cls]
    );
  };

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    if (!over || active.id === over.id) return;
    setLineup((items) => {
      const oldIndex = items.findIndex((i) => i.id === active.id);
      const newIndex = items.findIndex((i) => i.id === over.id);
      return arrayMove(items, oldIndex, newIndex);
    });
  };

  return (
    <div className="flex flex-col gap-12">
      {/* Schedule Tabs (Radix UI Tabs) */}
      <Tabs.Root defaultValue="power" className="w-full">
        <Tabs.List
          aria-label="Weekly schedule day groups"
          className="grid grid-cols-1 min-[810px]:grid-cols-3 gap-3 mb-8"
        >
          {SCHEDULE_TABS.map((tab) => (
            <Tabs.Trigger
              key={tab.id}
              value={tab.id}
              className="group rounded-[20px] border border-[rgba(245,245,240,0.12)] bg-[#151515] px-6 py-5 text-left transition-all cursor-pointer data-[state=active]:border-[#c6ff00] data-[state=active]:bg-[#c6ff00]"
            >
              <span className="font-mono-label block text-[rgba(245,245,240,0.55)] group-data-[state=active]:text-[rgba(10,10,10,0.7)]">
                {tab.days}
              </span>
              <span className="font-display mt-1 block text-[22px] min-[1200px]:text-[26px] leading-[1.05] font-extrabold uppercase tracking-[-0.03em] text-[#f5f5f0] group-data-[state=active]:text-[#0a0a0a]">
                {tab.label}
              </span>
            </Tabs.Trigger>
          ))}
        </Tabs.List>

        {SCHEDULE_TABS.map((tab) => {
          const rows = CLASS_SCHEDULES.filter((c) => c.dayGroup === tab.id);
          return (
            <Tabs.Content
              key={tab.id}
              value={tab.id}
              className="rounded-[24px] min-[810px]:rounded-[32px] border border-[rgba(245,245,240,0.1)] bg-[#151515] overflow-hidden focus:outline-none"
            >
              <div className="divide-y divide-[rgba(245,245,240,0.1)]">
                {rows.map((cls) => {
                  const isAdded = lineup.some((i) => i.id === cls.id);
                  return (
                    <div
                      key={cls.id}
                      className="grid grid-cols-1 min-[810px]:grid-cols-12 items-center gap-3 min-[810px]:gap-4 px-6 py-5 hover:bg-[rgba(245,245,240,0.03)] transition-colors"
                    >
                      <span className="min-[810px]:col-span-2 font-mono text-[16px] font-medium text-[#c6ff00] tabular-nums">
                        {cls.time}
                      </span>

                      <div className="min-[810px]:col-span-4">
                        <p className="text-[18px] font-semibold text-[#f5f5f0]">
                          {cls.name}
                        </p>
                      </div>

                      <span className="min-[810px]:col-span-2 text-[15px] text-[rgba(245,245,240,0.62)]">
                        {cls.coach}
                      </span>

                      <div className="min-[810px]:col-span-2 flex items-center gap-2">
                        <span
                          className={`rounded-full px-3 py-1 font-mono-label font-bold ${categoryStyles[cls.category]}`}
                        >
                          {cls.category}
                        </span>
                      </div>

                      <div className="min-[810px]:col-span-2 flex items-center justify-between min-[810px]:justify-end gap-4">
                        <span className="font-mono-label text-[rgba(245,245,240,0.5)]">
                          {cls.room}
                        </span>
                        <button
                          type="button"
                          onClick={() => toggleClass(cls)}
                          aria-label={
                            isAdded
                              ? `Remove ${cls.name} from trial lineup`
                              : `Add ${cls.name} to trial lineup`
                          }
                          className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-colors cursor-pointer ${
                            isAdded
                              ? "border-[#c6ff00] bg-[#c6ff00] text-[#0a0a0a]"
                              : "border-[rgba(245,245,240,0.2)] text-[#f5f5f0] hover:border-[#c6ff00] hover:text-[#c6ff00]"
                          }`}
                        >
                          {isAdded ? (
                            <CheckIcon size={15} strokeWidth={2} />
                          ) : (
                            <PlusIcon size={15} strokeWidth={1.8} />
                          )}
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </Tabs.Content>
          );
        })}
      </Tabs.Root>

      {/* Interactive Drag-and-Drop Trial Lineup (@dnd-kit) */}
      <div className="rounded-[24px] min-[810px]:rounded-[32px] border border-[rgba(245,245,240,0.1)] bg-[#151515] p-6 min-[810px]:p-8">
        <div className="flex flex-col min-[810px]:flex-row min-[810px]:items-end justify-between gap-4 mb-6">
          <div>
            <span className="font-mono-label text-[#c6ff00] block mb-2">
              [ BUILD YOUR WEEK ]
            </span>
            <h2 className="font-display text-[clamp(24px,3vw,36px)] leading-[1.0] font-extrabold uppercase tracking-[-0.03em] text-[#f5f5f0]">
              YOUR TRIAL LINEUP
            </h2>
            <p className="mt-2 text-[15px] text-[rgba(245,245,240,0.62)]">
              Add classes from the schedule above and drag rows to prioritize
              your training order.
            </p>
          </div>
          <PillButton href="/contact" variant="volt">
            Lock in lineup
          </PillButton>
        </div>

        {lineup.length === 0 ? (
          <div className="rounded-[16px] border border-dashed border-[rgba(245,245,240,0.18)] p-8 text-center text-[15px] text-[rgba(245,245,240,0.5)]">
            No classes selected yet. Click + on any class above to add it to
            your lineup.
          </div>
        ) : (
          <DndContext
            sensors={sensors}
            collisionDetection={closestCenter}
            onDragEnd={handleDragEnd}
          >
            <SortableContext
              items={lineup.map((i) => i.id)}
              strategy={verticalListSortingStrategy}
            >
              <div className="flex flex-col gap-2.5">
                {lineup.map((item, idx) => (
                  <SortableLineupItem
                    key={item.id}
                    item={item}
                    index={idx}
                    onRemove={(id) =>
                      setLineup((prev) => prev.filter((x) => x.id !== id))
                    }
                  />
                ))}
              </div>
            </SortableContext>
          </DndContext>
        )}
      </div>
    </div>
  );
}
