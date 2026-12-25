import { CoalescedRunner } from "src/utils/coalesced_runner";
import { describe, expect, test } from "vitest";

/** A job whose runs finish only when told to. */
function manual_job() {
	const runs: { finish: () => void; fail: (e: Error) => void }[] = [];
	const job = () =>
		new Promise<void>((resolve, reject) => {
			runs.push({ finish: resolve, fail: reject });
		});
	return { runs, runner: new CoalescedRunner(job) };
}

const settle = () => new Promise((resolve) => setTimeout(resolve, 0));

describe("CoalescedRunner", () => {
	test("requests during a run share one follow-up run", async () => {
		const { runs, runner } = manual_job();

		void runner.request();
		let late_done = false;
		const late = runner.request().then(() => (late_done = true));
		void runner.request();
		expect(runs.length).toBe(1);

		runs[0].finish();
		await settle();
		expect(runs.length).toBe(2);
		expect(late_done).toBe(false);

		runs[1].finish();
		await late;
		expect(runs.length).toBe(2);
	});

	test("invalidate redoes a run in progress, but does nothing when idle", async () => {
		const { runs, runner } = manual_job();

		runner.invalidate();
		expect(runs.length).toBe(0);

		const done = runner.request();
		runner.invalidate();
		runs[0].finish();
		await settle();
		expect(runs.length).toBe(2);

		runs[1].finish();
		await done;
	});

	test("a failed run rejects and doesn't block later requests", async () => {
		const { runs, runner } = manual_job();

		const first = runner.request();
		runs[0].fail(new Error("boom"));
		await expect(first).rejects.toThrow("boom");

		const second = runner.request();
		expect(runs.length).toBe(2);
		runs[1].finish();
		await second;
	});

	test("a failed run still reruns when one is needed", async () => {
		const { runs, runner } = manual_job();

		const done = runner.request();
		runner.invalidate();
		runs[0].fail(new Error("boom"));
		await settle();
		expect(runs.length).toBe(2);

		runs[1].finish();
		await done;
	});
});
