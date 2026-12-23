import { useState } from "react";
import { toast } from "sonner";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { bodyMapData, days, type ExerciseGroup, type View, weekTarget, weekTotals } from "../lib/sample";
import { DayColumn } from "./DayColumn";
import { ExercisePicker } from "./ExercisePicker";
import { MuscleMap } from "./MuscleMap";
import { Totals } from "./Totals";

export function StyleSample() {
	const [plan, setPlan] = useState<ExerciseGroup[][]>(days);
	const [dayIndex, setDayIndex] = useState(0);
	const [view, setView] = useState<View>("hits");
	const dayLabels = plan.map((_, index) => `Day ${index + 1}`);
	const groups = plan[dayIndex];
	const updateDay = (day: number, update: (groups: ExerciseGroup[]) => ExerciseGroup[]) =>
		setPlan((current) => current.map((dayGroups, index) => (index === day ? update(dayGroups) : dayGroups)));
	const setSets = (id: string, sets: number) =>
		updateDay(dayIndex, (current) => current.map((group) => (group.id === id ? { ...group, sets } : group)));
	const removeGroup = (id: string) => {
		const index = groups.findIndex((group) => group.id === id);
		const removed = groups[index];
		if (!removed) return;
		updateDay(dayIndex, (current) => current.filter((group) => group.id !== id));
		toast(`Removed ${removed.exercises.map((exercise) => exercise.name).join(" + ")}`, {
			action: {
				label: "Undo",
				onClick: () => updateDay(dayIndex, (current) => [...current.slice(0, index), removed, ...current.slice(index)]),
			},
		});
	};
	const addGroup = () =>
		updateDay(dayIndex, (current) => [
			...current,
			{ id: `new-${Date.now()}`, sets: 3, exercises: [{ name: "New exercise" }] },
		]);

	return (
		<Tabs defaultValue="a">
			<div className="flex flex-wrap items-center justify-between gap-3">
				<TabsList>
					<TabsTrigger value="a">
						Week A<Badge className="ml-1.5 bg-highlight text-highlight-foreground">This week</Badge>
					</TabsTrigger>
					<TabsTrigger value="b">Week B</TabsTrigger>
				</TabsList>
				<p className="text-sm text-muted-foreground">Reps {weekTarget.range} · 4 days · 3 sets per group</p>
			</div>
			<TabsContent value="a" className="mt-5">
				<Tabs value={dayLabels[dayIndex]} onValueChange={(next) => setDayIndex(dayLabels.indexOf(next))}>
					<TabsList>
						{dayLabels.map((label) => (
							<TabsTrigger key={label} value={label}>
								{label}
							</TabsTrigger>
						))}
					</TabsList>
				</Tabs>
				<div className="mt-5 grid gap-5 lg:grid-cols-[340px_minmax(0,1fr)_300px]">
					<DayColumn
						title={`DAY ${dayIndex + 1}`}
						groups={groups}
						weekTarget={weekTarget}
						onReorder={(next) => updateDay(dayIndex, () => next)}
						onSets={setSets}
						onRemove={removeGroup}
						onAdd={addGroup}
					/>
					<div className="space-y-5">
						<Totals view={view} onView={setView} />
						<Card>
							<CardHeader>
								<CardTitle>Muscle map</CardTitle>
								<CardDescription>Always based on Hits, so both views match. Brightest = most hit.</CardDescription>
							</CardHeader>
							<CardContent>
								<MuscleMap data={bodyMapData(weekTotals("hits"))} />
							</CardContent>
						</Card>
					</div>
					<ExercisePicker />
				</div>
			</TabsContent>
			<TabsContent value="b" className="mt-5 text-muted-foreground">
				Week B uses the same layout with its own rep range.
			</TabsContent>
		</Tabs>
	);
}
