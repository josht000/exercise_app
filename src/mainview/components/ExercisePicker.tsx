import { useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Command, CommandGroup, CommandInput, CommandItem, CommandList } from "@/components/ui/command";
import { Skeleton } from "@/components/ui/skeleton";
import { useFirstFrame, useMediaSample } from "../hooks/media";

const tile = "aspect-square w-full object-contain";

export function ExercisePicker() {
	const [query, setQuery] = useState("row");
	const { sample, error } = useMediaSample();
	const v1 = sample?.v1.ok ? sample.v1 : undefined;
	const v2 = sample?.v2.ok ? sample.v2 : undefined;
	const { still } = useFirstFrame(v1?.gifDataUrl);
	const notice = error
		? error
		: sample && !v1
			? [!sample.v1.ok && `V1: ${sample.v1.error}`, !sample.v2.ok && `V2: ${sample.v2.error}`]
					.filter(Boolean)
					.join(" · ")
			: !sample
				? "Loading previews…"
				: "";
	return (
		<Card>
			<CardHeader>
				<CardTitle>Add an exercise</CardTitle>
				<CardDescription>Search, check the still and the moving version, then add</CardDescription>
			</CardHeader>
			<CardContent className="space-y-4">
				<Command className="h-[230px] rounded-lg border border-border bg-background/70">
					<CommandInput placeholder="Search exercises" value={query} onValueChange={setQuery} />
					<CommandList>
						<CommandGroup heading="ExerciseDB V1 · free">
							<CommandItem value="barbell bent over row">Barbell bent over row</CommandItem>
							<CommandItem value="dumbbell bent over row">Dumbbell bent over row</CommandItem>
							<CommandItem value="cable seated row">Cable seated row</CommandItem>
						</CommandGroup>
						<CommandGroup heading="ExerciseDB V2 · your key">
							<CommandItem value="bench press">Bench Press</CommandItem>
						</CommandGroup>
					</CommandList>
				</Command>
				<figure className="relative mx-auto w-[88%] rotate-[-1.5deg] rounded-sm bg-white p-3 pb-5 text-zinc-900 shadow-2xl shadow-black/60">
					<span aria-hidden="true" className="absolute -top-2.5 left-8 h-6 w-16 -rotate-6 bg-zinc-300/80" />
					<span aria-hidden="true" className="absolute -top-2.5 right-8 h-6 w-16 rotate-6 bg-zinc-300/80" />
					<div className="grid grid-cols-2 gap-2">
						{still ? (
							<img src={still.url} alt="Still frame" className={tile} />
						) : v2 ? (
							<img src={v2.imageUrl} alt="Still frame" className={tile} />
						) : (
							<Skeleton className="aspect-square w-full bg-zinc-200" />
						)}
						{v1 ? (
							<img src={v1.gifDataUrl} alt="Moving GIF" className={tile} />
						) : v2?.videoUrl ? (
							<video src={v2.videoUrl} muted loop autoPlay playsInline className={tile} />
						) : (
							<Skeleton className="aspect-square w-full bg-zinc-200" />
						)}
					</div>
					<figcaption className="mt-3">
						<p className="font-marker text-2xl leading-tight">{v1 || !v2 ? "Barbell bent over row" : "Bench Press"}</p>
						<p className="text-xs text-zinc-600">
							{v1 ? "Still and GIF · ExerciseDB V1" : v2 ? "Still and video · ExerciseDB V2" : "Waiting for previews"}
						</p>
					</figcaption>
				</figure>
				{notice && <p className="text-sm text-muted-foreground">{notice}</p>}
				<div className="flex flex-wrap gap-1.5">
					<Badge variant="outline">Barbell</Badge>
					<Badge variant="outline" className="border-primary/50 text-primary">
						Back · 1
					</Badge>
					<Badge variant="outline" className="border-highlight/50 text-highlight">
						Biceps · ½
					</Badge>
					<Badge variant="outline" className="border-highlight/50 text-highlight">
						Forearms · ½
					</Badge>
				</div>
				<Button className="w-full">Add to Day 1</Button>
			</CardContent>
		</Card>
	);
}
