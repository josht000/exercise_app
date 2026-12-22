import Model, { type IExerciseData } from "react-body-highlighter";

export const heatPalette = ["#2b5a70", "#4f9fc4", "#7dd3fc", "#b6f36a", "#c8ff1a"];

export function MuscleMap({ data }: { data: IExerciseData[] }) {
	return (
		<div className="flex justify-center gap-6">
			{(["anterior", "posterior"] as const).map((type) => (
				<figure key={type} className="w-40 text-center">
					<Model
						type={type}
						data={data}
						bodyColor="#2a3441"
						highlightedColors={heatPalette}
						style={{ width: "100%" }}
					/>
					<figcaption className="mt-1 text-xs uppercase tracking-widest text-muted-foreground">
						{type === "anterior" ? "Front" : "Back"}
					</figcaption>
				</figure>
			))}
		</div>
	);
}
