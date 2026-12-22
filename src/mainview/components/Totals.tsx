import NumberFlow from "@number-flow/react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableFooter, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import { type View, weekTotals } from "../lib/sample";

const format = { maximumFractionDigits: 1 } as const;
const dayNumbers = [1, 2, 3, 4];

export function Totals({ view, onView }: { view: View; onView: (view: View) => void }) {
	const rows = weekTotals(view);
	const dayTotals = dayNumbers.map((day) => rows.reduce((sum, row) => sum + (row.days[day - 1] ?? 0), 0));
	const weekTotal = dayTotals.reduce((sum, value) => sum + value, 0);
	return (
		<Card>
			<CardHeader>
				<CardTitle>Weekly totals</CardTitle>
				<CardDescription>
					{view === "hits" ? "Each exercise counts once, whatever its sets" : "Each exercise counted by its sets"}
				</CardDescription>
				<ToggleGroup
					value={[view]}
					onValueChange={(next) => {
						const [first] = next;
						if (first) onView(first as View);
					}}
					variant="outline"
					size="sm"
					className="mt-2 w-fit"
				>
					<ToggleGroupItem value="hits">Hits</ToggleGroupItem>
					<ToggleGroupItem value="sets">Sets</ToggleGroupItem>
				</ToggleGroup>
			</CardHeader>
			<CardContent>
				<Table>
					<TableHeader>
						<TableRow>
							<TableHead>Muscle</TableHead>
							{dayNumbers.map((day) => (
								<TableHead key={day} className="text-right">
									Day {day}
								</TableHead>
							))}
							<TableHead className="text-right">Week</TableHead>
						</TableRow>
					</TableHeader>
					<TableBody>
						{rows.map((row) => (
							<TableRow key={row.group}>
								<TableCell className="font-medium">{row.group}</TableCell>
								{dayNumbers.map((day) => (
									<TableCell key={day} className="text-right tabular-nums">
										<NumberFlow value={row.days[day - 1] ?? 0} format={format} />
									</TableCell>
								))}
								<TableCell className="text-right font-semibold tabular-nums text-highlight">
									<NumberFlow value={row.total} format={format} />
								</TableCell>
							</TableRow>
						))}
					</TableBody>
					<TableFooter>
						<TableRow>
							<TableCell className="font-semibold">Total</TableCell>
							{dayNumbers.map((day) => (
								<TableCell key={day} className="text-right font-semibold tabular-nums">
									<NumberFlow value={dayTotals[day - 1] ?? 0} format={format} />
								</TableCell>
							))}
							<TableCell className="text-right font-semibold tabular-nums text-highlight">
								<NumberFlow value={weekTotal} format={format} />
							</TableCell>
						</TableRow>
					</TableFooter>
				</Table>
			</CardContent>
		</Card>
	);
}
