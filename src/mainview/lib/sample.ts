import type { IExerciseData, Muscle } from "react-body-highlighter";

export const groups = [
	"Chest",
	"Back",
	"Traps",
	"Legs",
	"Calves",
	"Abs",
	"Biceps",
	"Triceps",
	"Forearms",
	"Shoulders",
] as const;
export type Group = (typeof groups)[number];
export type View = "hits" | "sets";
export type Target = { range: string; unit: "reps" | "seconds" };
export type Exercise = { name: string; target?: Target };
export type ExerciseGroup = { id: string; sets: number; exercises: Exercise[] };

export const weekTarget: Target = { range: "6–10", unit: "reps" };

export const bodyMap: Record<Group, Muscle[]> = {
	Chest: ["chest"],
	Back: ["upper-back", "lower-back"],
	Traps: ["trapezius"],
	Legs: ["quadriceps", "hamstring", "gluteal", "adductor", "abductors"],
	Calves: ["calves"],
	Abs: ["abs", "obliques"],
	Biceps: ["biceps"],
	Triceps: ["triceps"],
	Forearms: ["forearm"],
	Shoulders: ["front-deltoids", "back-deltoids"],
};

const sheetHits: Record<Group, number[]> = {
	Chest: [1, 2, 1, 1],
	Back: [3, 2, 3, 2],
	Traps: [1, 0, 1, 1],
	Legs: [3, 2, 3, 0],
	Calves: [1, 1, 1, 1],
	Abs: [2, 1, 1, 2],
	Biceps: [2, 1, 2, 3],
	Triceps: [1, 3.5, 1.5, 3.5],
	Forearms: [1, 1, 0, 0],
	Shoulders: [1, 2, 2, 1],
};

export const days: ExerciseGroup[][] = [
	[
		{ id: "d1-1", sets: 3, exercises: [{ name: "Pull-ups" }, { name: "Bicep curls" }] },
		{
			id: "d1-2",
			sets: 3,
			exercises: [{ name: "Bent-over barbell rows" }, { name: "Overhead dumbbell triceps extension" }],
		},
		{ id: "d1-3", sets: 3, exercises: [{ name: "Incline curl" }, { name: "Skull crusher" }] },
		{ id: "d1-4", sets: 3, exercises: [{ name: "Incline fly" }, { name: "Shrugs" }] },
		{ id: "d1-5", sets: 3, exercises: [{ name: "Leg press" }, { name: "Heel raise" }] },
		{ id: "d1-6", sets: 3, exercises: [{ name: "Lunges" }, { name: "Lateral dumbbell raise" }] },
		{ id: "d1-7", sets: 3, exercises: [{ name: "Back extension" }, { name: "Ab leg raise" }] },
		{
			id: "d1-8",
			sets: 3,
			exercises: [{ name: "Crunches" }, { name: "Dead hang", target: { range: "30–45", unit: "seconds" } }],
		},
	],
	[
		{ id: "d2-1", sets: 3, exercises: [{ name: "Incline press" }, { name: "Dumbbell tricep extension" }] },
		{ id: "d2-2", sets: 3, exercises: [{ name: "Dips" }, { name: "Shoulder press" }] },
		{ id: "d2-3", sets: 3, exercises: [{ name: "Pull-ups" }, { name: "Bicep curls" }] },
		{ id: "d2-4", sets: 3, exercises: [{ name: "Preacher curls" }, { name: "Barbell row" }] },
		{ id: "d2-5", sets: 3, exercises: [{ name: "Dumbbell lateral raise" }, { name: "Seated calf raise" }] },
		{ id: "d2-6", sets: 3, exercises: [{ name: "Leg press" }, { name: "Heel raise" }] },
		{ id: "d2-7", sets: 3, exercises: [{ name: "Back extension" }, { name: "Ab leg raise" }] },
		{
			id: "d2-8",
			sets: 3,
			exercises: [{ name: "Tricep pushdown" }, { name: "Dead hang", target: { range: "30–45", unit: "seconds" } }],
		},
	],
	[
		{ id: "d3-1", sets: 3, exercises: [{ name: "Pull-ups" }, { name: "Bicep curls" }, { name: "Back squat" }] },
		{ id: "d3-2", sets: 3, exercises: [{ name: "Lunges" }, { name: "Lateral dumbbell raise" }] },
		{ id: "d3-3", sets: 3, exercises: [{ name: "Preacher curls" }, { name: "Barbell row" }] },
		{ id: "d3-4", sets: 3, exercises: [{ name: "Close-grip row" }] },
		{ id: "d3-5", sets: 3, exercises: [{ name: "Dips" }] },
		{ id: "d3-6", sets: 3, exercises: [{ name: "Face pull" }, { name: "Tricep pushdown" }] },
		{ id: "d3-7", sets: 3, exercises: [{ name: "Back extension" }, { name: "Leg raise" }] },
		{ id: "d3-8", sets: 3, exercises: [{ name: "Crunches" }, { name: "Heel raise" }] },
	],
	[
		{
			id: "d4-1",
			sets: 3,
			exercises: [
				{ name: "Behind-the-back cable curl" },
				{ name: "Overhead tricep extension" },
				{ name: "Reverse-grip tricep pushback" },
			],
		},
		{ id: "d4-2", sets: 3, exercises: [{ name: "Preacher curls" }, { name: "Dumbbell lateral raise" }] },
		{ id: "d4-3", sets: 3, exercises: [{ name: "Tricep pushdown" }, { name: "Cable curl" }] },
		{ id: "d4-4", sets: 3, exercises: [{ name: "Close-grip row" }] },
		{ id: "d4-5", sets: 3, exercises: [{ name: "Dips" }, { name: "Heel raise" }] },
		{ id: "d4-6", sets: 3, exercises: [{ name: "Barbell row" }, { name: "Shrugs" }] },
		{ id: "d4-7", sets: 3, exercises: [{ name: "Shoulder press" }] },
		{ id: "d4-8", sets: 3, exercises: [{ name: "Crunches" }, { name: "Leg raise" }] },
	],
];

export function weekTotals(view: View) {
	const factor = view === "sets" ? 3 : 1;
	return groups.map((group) => {
		const days = sheetHits[group].map((hits) => hits * factor);
		return { group, days, total: days.reduce((sum, value) => sum + value, 0) };
	});
}

export function bodyMapData(rows: { group: Group; total: number }[]): IExerciseData[] {
	const most = Math.max(0, ...rows.map((row) => row.total));
	return rows
		.filter((row) => row.total > 0)
		.map((row) => ({
			name: row.group,
			muscles: bodyMap[row.group],
			frequency: Math.ceil((row.total * 5) / most),
		}));
}
