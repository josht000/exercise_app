import { useState } from "react";
import { Toaster } from "sonner";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import { TooltipProvider } from "@/components/ui/tooltip";
import { type Background, Graffiti } from "./components/Graffiti";
import { MediaCheck } from "./components/MediaCheck";
import { StyleSample } from "./components/StyleSample";

export function App() {
	const [background, setBackground] = useState<Background>("full");
	return (
		<TooltipProvider>
			<Graffiti level={background} />
			<main className="mx-auto max-w-[1320px] px-5 py-5">
				<header className="flex flex-wrap items-end justify-between gap-4">
					<div>
						<h1 className="font-tag text-5xl leading-none text-primary">Superset Planner</h1>
						<p className="mt-2 text-sm text-muted-foreground">
							Style sample built from your spreadsheet: Days 1–4 and weekly totals
						</p>
					</div>
					<ToggleGroup
						value={[background]}
						onValueChange={(next) => {
							const [first] = next;
							if (first) setBackground(first as Background);
						}}
						variant="outline"
						size="sm"
						aria-label="Background graffiti"
					>
						<ToggleGroupItem value="full">Graffiti full</ToggleGroupItem>
						<ToggleGroupItem value="subtle">Subtle</ToggleGroupItem>
						<ToggleGroupItem value="off">Off</ToggleGroupItem>
					</ToggleGroup>
				</header>
				<Tabs defaultValue="sample" className="mt-6">
					<TabsList>
						<TabsTrigger value="sample">Style sample</TabsTrigger>
						<TabsTrigger value="media">Media check</TabsTrigger>
					</TabsList>
					<TabsContent value="sample" className="mt-5">
						<StyleSample />
					</TabsContent>
					<TabsContent value="media" className="mt-5">
						<MediaCheck />
					</TabsContent>
				</Tabs>
			</main>
			<Toaster theme="dark" position="bottom-right" />
		</TooltipProvider>
	);
}
