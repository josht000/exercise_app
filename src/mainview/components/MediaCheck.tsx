import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { useFirstFrame, useMediaSample } from "../hooks/media";

const mediaMax = "max-h-[270px] w-[270px] rounded-md bg-white object-contain";

function Tile({
	title,
	pass,
	detail,
	children,
}: {
	title: string;
	pass: boolean | null;
	detail: string;
	children?: React.ReactNode;
}) {
	return (
		<Card>
			<CardHeader>
				<CardTitle className="flex items-center justify-between gap-2 text-base">
					{title}
					<Badge variant={pass ? "default" : pass === false ? "destructive" : "outline"}>
						{pass === null ? "waiting" : pass ? "pass" : "fail"}
					</Badge>
				</CardTitle>
				<CardDescription>{detail}</CardDescription>
			</CardHeader>
			<CardContent className="flex flex-col items-center gap-2">{children}</CardContent>
		</Card>
	);
}

export function MediaCheck() {
	const { sample, ms, error } = useMediaSample();
	const v1 = sample?.v1;
	const v2 = sample?.v2;
	const { still, error: stillError } = useFirstFrame(v1?.ok ? v1.gifDataUrl : undefined);
	const passFor = (result: { ok: boolean } | undefined, loaded: boolean | undefined) =>
		result ? (result.ok ? (loaded ? true : null) : false) : error ? false : null;
	const describe = (result: { ok: boolean; error?: string } | undefined, ok: string) =>
		result ? (result.ok ? ok : (result.error ?? "")) : error ? "no data, RPC failed" : "waiting for main process";

	return (
		<section className="space-y-4">
			<p className={`text-sm ${error || stillError ? "text-destructive" : "text-muted-foreground"}`}>
				{error
					? `RPC failed: ${error}`
					: ms === undefined
						? "Calling the main process…"
						: `One RPC call to the main process took ${ms} ms. The key stays in the main process.`}
				{stillError && ` Still: ${stillError}`}
			</p>
			<div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
				<Tile title="V1 GIF" pass={passFor(v1, true)} detail={describe(v1, `${v1?.ok ? v1.name : ""} · free server`)}>
					{v1?.ok && <img src={v1.gifDataUrl} alt={v1.name} className={mediaMax} />}
				</Tile>
				<Tile
					title="Still from canvas"
					pass={still ? true : stillError || (v1 && !v1.ok) ? false : passFor(v1, false)}
					detail={
						still
							? `first frame, ${still.width} × ${still.height} px, canvas not tainted`
							: (stillError ?? "drawn from the GIF")
					}
				>
					{still && <img src={still.url} alt="First frame" className={mediaMax} />}
				</Tile>
				<Tile
					title="V2 still"
					pass={passFor(v2, true)}
					detail={describe(v2, `${v2?.ok ? v2.name : ""} · key from .env`)}
				>
					{v2?.ok && <img src={v2.imageUrl} alt={v2.name} className={mediaMax} />}
				</Tile>
				<Tile title="V2 video" pass={passFor(v2, true)} detail={describe(v2, "muted, looping MP4")}>
					{v2?.ok && v2.videoUrl && <video src={v2.videoUrl} muted loop autoPlay playsInline className={mediaMax} />}
				</Tile>
			</div>
		</section>
	);
}
