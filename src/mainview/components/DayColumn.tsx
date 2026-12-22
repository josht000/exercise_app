import { closestCenter, DndContext, type DragEndEvent, PointerSensor, useSensor, useSensors } from "@dnd-kit/core";
import { arrayMove, SortableContext, verticalListSortingStrategy } from "@dnd-kit/sortable";
import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ScrollArea } from "@/components/ui/scroll-area";
import type { ExerciseGroup, Target } from "../lib/sample";
import { GroupCard } from "./GroupCard";

type Props = {
	title: string;
	groups: ExerciseGroup[];
	weekTarget: Target;
	onReorder: (groups: ExerciseGroup[]) => void;
	onSets: (id: string, sets: number) => void;
	onRemove: (id: string) => void;
	onAdd: () => void;
};

export function DayColumn({ title, groups, weekTarget, onReorder, onSets, onRemove, onAdd }: Props) {
	const sensors = useSensors(useSensor(PointerSensor, { activationConstraint: { distance: 6 } }));
	const exercises = groups.reduce((sum, group) => sum + group.exercises.length, 0);
	const handleDragEnd = ({ active, over }: DragEndEvent) => {
		if (!over || active.id === over.id) return;
		const from = groups.findIndex((group) => group.id === active.id);
		const to = groups.findIndex((group) => group.id === over.id);
		onReorder(arrayMove(groups, from, to));
	};
	return (
		<Card>
			<CardHeader>
				<CardTitle className="font-marker text-3xl leading-none">{title}</CardTitle>
				<CardDescription>
					{groups.length} groups · {exercises} exercises
				</CardDescription>
			</CardHeader>
			<CardContent className="space-y-3">
				<ScrollArea className="h-[560px] pr-3">
					<DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
						<SortableContext items={groups.map((group) => group.id)} strategy={verticalListSortingStrategy}>
							<ol className="space-y-3 pb-1">
								{groups.map((group) => (
									<GroupCard key={group.id} group={group} weekTarget={weekTarget} onSets={onSets} onRemove={onRemove} />
								))}
							</ol>
						</SortableContext>
					</DndContext>
				</ScrollArea>
				<Button variant="outline" className="w-full border-dashed" onClick={onAdd}>
					<Plus data-icon="inline-start" />
					Add group
				</Button>
			</CardContent>
		</Card>
	);
}
