import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { cn } from "cn";
import { GripVertical, Minus, Plus, Trash2 } from "lucide-react";
import { motion } from "motion/react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import type { ExerciseGroup, Target } from "../lib/sample";

export function targetLabel(sets: number, target: Target) {
	return `${sets} × ${target.range}${target.unit === "seconds" ? " s" : ""}`;
}

type Props = {
	group: ExerciseGroup;
	weekTarget: Target;
	onSets: (id: string, sets: number) => void;
	onRemove: (id: string) => void;
};

export function GroupCard({ group, weekTarget, onSets, onRemove }: Props) {
	const { attributes, listeners, setNodeRef, setActivatorNodeRef, transform, transition, isDragging } = useSortable({
		id: group.id,
	});
	const superset = group.exercises.length > 1;
	return (
		<li
			ref={setNodeRef}
			style={{ transform: CSS.Transform.toString(transform), transition }}
			className={cn("list-none", isDragging && "relative z-10 opacity-80")}
		>
			<motion.div
				whileHover={{ y: -2 }}
				transition={{ type: "spring", stiffness: 420, damping: 30 }}
				className="relative overflow-hidden rounded-xl border border-border bg-card p-3 shadow-lg shadow-black/40"
			>
				<span className={cn("absolute inset-y-0 left-0 w-1", superset ? "bg-highlight" : "bg-primary")} />
				<div className="flex items-center justify-between gap-2">
					<Badge
						variant="outline"
						className={superset ? "border-highlight/60 text-highlight" : "border-primary/50 text-primary"}
					>
						{superset ? `Superset · ${group.exercises.length}` : "Single"}
					</Badge>
					<div className="flex items-center">
						<Button
							size="icon"
							variant="ghost"
							aria-label="Fewer sets"
							onClick={() => onSets(group.id, Math.max(1, group.sets - 1))}
						>
							<Minus />
						</Button>
						<span className="w-14 text-center text-sm tabular-nums">{group.sets} sets</span>
						<Button size="icon" variant="ghost" aria-label="More sets" onClick={() => onSets(group.id, group.sets + 1)}>
							<Plus />
						</Button>
						<Button
							ref={setActivatorNodeRef}
							size="icon"
							variant="ghost"
							aria-label="Drag to reorder"
							className="cursor-grab touch-none"
							{...attributes}
							{...listeners}
						>
							<GripVertical />
						</Button>
						<Button size="icon" variant="ghost" aria-label="Remove group" onClick={() => onRemove(group.id)}>
							<Trash2 />
						</Button>
					</div>
				</div>
				<ol className="mt-2 space-y-1.5">
					{group.exercises.map((exercise) => (
						<li
							key={exercise.name}
							className="flex items-center justify-between gap-3 rounded-md bg-background/70 px-2.5 py-1.5 text-sm"
						>
							<span className="truncate">{exercise.name}</span>
							<span className="shrink-0 tabular-nums text-muted-foreground">
								{targetLabel(group.sets, exercise.target ?? weekTarget)}
							</span>
						</li>
					))}
				</ol>
			</motion.div>
		</li>
	);
}
